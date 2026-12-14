<div id="iris-study" hidden>
  <style>
    #iris-study{margin:1.6rem 0 2.3rem;padding:clamp(16px,3vw,28px);border:1px solid #47425d;border-radius:16px;background:linear-gradient(110deg,#222039,#1b1c2b);max-width:820px;font-variant-numeric:tabular-nums;break-inside:avoid}
    #iris-study .pick{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:22px}
    #iris-study .pick strong{font-size:1.12rem;line-height:1.25}
    #iris-study label{display:block;font-size:.78rem;color:var(--soft);margin-bottom:4px}
    #iris-study select{width:100%;padding:8px 12px;border:1px solid #69657e;background:#181925;border-radius:8px;font:inherit;font-size:1rem;color:var(--text);cursor:pointer}
    #iris-study .row{display:grid;grid-template-columns:4em minmax(30px,1fr) 4.5em;gap:10px;align-items:center;margin:10px 0}
    #iris-study .bar{background:#41425a;height:14px;border-radius:4px;overflow:hidden}
    #iris-study .bar i{display:block;height:100%;background:var(--hot)}
    #iris-study .bar i#iris-new{background:var(--mint)}
    #iris-study b{text-align:right}
    #iris-study .result{border-top:1px solid #4c4a63;margin-top:20px;padding-top:16px;line-height:1.35}
    #iris-study output{font:inherit;font-size:1.12rem;font-weight:700;text-transform:none;letter-spacing:normal}
    #iris-study small{display:block;color:var(--soft);margin-top:7px;font-size:.88rem}
    @media(max-width:520px){#iris-study .pick>div{width:100%}#iris-study .row{font-size:.88rem;gap:6px}}
  </style>
  <div class="pick"><strong>Visible iris · heart side</strong>
    <div><label for="iris-pose">Yaw / pitch / roll</label><select id="iris-pose"></select></div>
  </div>
  <div class="row">Prior<div class="bar"><i id="iris-old"></i></div><b id="iris-prior"></b></div>
  <div class="row">Revised<div class="bar"><i id="iris-new"></i></div><b id="iris-revised"></b></div>
  <div class="result"><output id="iris-delta" for="iris-pose" aria-live="polite"></output>
  <small>Each bar compares the iris with hair visible against the same pose with hair hidden. Gaze fixed, eyes open, springs off.</small></div>
  <script>
    (() => {
      const data = %%MEASUREMENTS%%;
      const get = id => document.getElementById('iris-' + id);
      const pick = get('pose');
      const ratio = ([a,b]) => 100*a/b;
      const angle = a => (a < 0 ? '−' : a > 0 ? '+' : '') + Math.abs(a) + '°';
      data.forEach(({pose},i) => {
        const option = document.createElement('option');
        option.textContent = pose.map(angle).join(' / ');
        option.value = pose.join(',');
        pick.appendChild(option);
      });
      function show(){
        const row = data[pick.selectedIndex];
        const before = ratio(row.prior), after = ratio(row.revised), delta = after - before;
        get('old').style.width = before + '%';
        get('new').style.width = after + '%';
        get('prior').textContent = before.toFixed(2) + '%';
        get('revised').textContent = after.toFixed(2) + '%';
        get('delta').value = Math.abs(delta) < .005 ? 'No change' :
          (delta < 0 ? '−' : '+') + Math.abs(delta).toFixed(2) + ' percentage points';
      }
      pick.value = '26,10,-14';
      pick.addEventListener('change', show);
      show();
      get('study').hidden = false;
    })();
  </script>
</div>
