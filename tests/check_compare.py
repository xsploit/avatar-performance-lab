"""Exercise the exact geometry used by the offline pose comparison page with Node.js."""
import re
import subprocess
from pathlib import Path

PAGE = (Path(__file__).resolve().parents[1] / "skills" / "anime-avatar-transfer"
        / "references" / "compare.html")
CHECKS = r"""
const assert = require("node:assert/strict");
const near = (value,expected) => assert.ok(Math.abs(value-expected)<1e-8,
                                          value+" != "+expected);
const point = (x,y) => ({x,y});
const same = (a,b) => { near(a.x,b.x); near(a.y,b.y); };

// A and B form a diagonal 100 px apart. Construct a second camera view
// independently, with zoom, rotation and translation.
const ref = [point(50,65),point(110,145)];
const landmark = point(72,91);
const moved = point(69,95);
for (const [angle,zoom,tx,ty] of [[0,1,0,0],[Math.PI/2,2,300,50],[-0.37,.4,75,40]]) {
  function camera({x,y}) {
    return point(tx + zoom*(x*Math.cos(angle)-y*Math.sin(angle)),
                 ty + zoom*(y*Math.cos(angle)+x*Math.sin(angle)));
  }
  const candidate = ref.map(camera);
  const t = alignment([...ref,landmark],[...candidate,camera(moved)]);
  near(t.span,100);
  candidate.forEach((p,i)=>same(project(t.matrix,p),ref[i]));
  near(offsets(t,landmark,camera(landmark)).gap,0);
  const d = offsets(t,landmark,camera(moved));
  near(d.dx,-3); near(d.dy,4); near(d.gap,5); near(d.percent,5);
}
const wide = [point(1,1),point(251,1)];
near(offsets(alignment(wide,ref),point(1,11),ref[0]).percent,4);
assert.equal(alignment([],ref),null);
assert.equal(alignment(ref,ref.slice(0,1)),null);
assert.throws(()=>alignment([ref[0],ref[0]],ref),RangeError);
assert.throws(()=>alignment(ref,[ref[0],ref[0]]),RangeError);

// Letterbox, pillarbox and fractional CSS dimensions after resizing.
const image = {width:600,height:300};
same(unfit(image,300,300,30,80),point(60,10));
assert.equal(unfit(image,300,300,10,70),null);
assert.equal(unfit(image,900,300,20,10),null);
for (const [w,h] of [[300,300],[900,300],[248.75,172.5]]) {
  const screen = project(fit(image,w,h),landmark);
  same(unfit(image,w,h,screen.x,screen.y),landmark);
}
console.log("PASS: pose alignment, residuals, anchor errors, aspect fit and resize");
"""


def main():
    page = PAGE.read_text(encoding="utf-8")
    geometry = re.search(r'<script id="geometry">(.*?)</script>', page, re.S)
    if geometry is None:
        raise ValueError("Missing comparison geometry")
    subprocess.run(["node", "-"], input=geometry[1] + CHECKS, text=True, check=True)


if __name__ == "__main__":
    main()
