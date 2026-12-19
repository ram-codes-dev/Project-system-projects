/* Helpers shared by the portal pages (pages/*.html). */
(function (w) {
  'use strict';
  var PS = w.PS;

  function dropZone(drop, input, onText) {
    function read(f) {
      if (!f) return;
      var r = new FileReader();
      r.onload = function () { onText(f.name, String(r.result || '')); };
      r.readAsText(f);
    }
    input.addEventListener('change', function () { read(input.files[0]); input.value = ''; });
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); });
    });
    drop.addEventListener('drop', function (e) { read(e.dataTransfer.files[0]); });
  }

  function stat(label, val) {
    return '<div class="stat"><small>' + PS.esc(label) + '</small><b>' + val + '</b></div>';
  }

  /* rows: arrays of cells; a cell may be {n:value} for right-aligned numbers.
     rowCls(row, i) may return 'err' / 'wrn'. */
  function table(head, rows, rowCls, max) {
    max = max || 500;
    var h = '<div class="tbl-wrap"><table class="t"><thead><tr>' +
      head.map(function (x) { return '<th>' + PS.esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.slice(0, max).forEach(function (r, i) {
      var c = rowCls ? rowCls(r, i) : '';
      h += '<tr' + (c ? ' class="' + c + '"' : '') + '>' + r.map(function (x) {
        if (x && typeof x === 'object' && 'html' in x) return '<td>' + x.html + '</td>';
        if (x && typeof x === 'object' && 'n' in x) return '<td class="n">' + PS.esc(x.n) + '</td>';
        return '<td>' + PS.esc(x) + '</td>';
      }).join('') + '</tr>';
    });
    h += '</tbody></table></div>';
    if (rows.length > max) h += '<p class="muted">Showing the first ' + max + ' of ' + rows.length + ' rows.</p>';
    return h;
  }

  /* Indian grouping 99,99,99,999.99 (as LCL_INR in ZPS_BUDGET) */
  function inr(v) {
    var neg = v < 0, s = Math.abs(v).toFixed(2), p = s.split('.'), i = p[0];
    var last3 = i.slice(-3), rest = i.slice(0, -3);
    if (rest) last3 = ',' + last3;
    rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    return (neg ? '-' : '') + '₹ ' + rest + last3 + '.' + p[1];
  }

  var ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve',
    'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  var TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  function two(n) { return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : ''); }
  function three(n) { var h = Math.floor(n / 100), r = n % 100; return (h ? ONES[h] + ' Hundred' + (r ? ' ' : '') : '') + (r ? two(r) : ''); }
  function intWords(n) {
    if (n === 0) return 'Zero';
    var parts = [], cr = Math.floor(n / 10000000); n %= 10000000;
    var lk = Math.floor(n / 100000); n %= 100000;
    var th = Math.floor(n / 1000); n %= 1000;
    if (cr) parts.push(intWords(cr) + ' Crore');
    if (lk) parts.push(two(lk) + ' Lakh');
    if (th) parts.push(two(th) + ' Thousand');
    if (n) parts.push(three(n));
    return parts.join(' ');
  }
  /* "Rupees .. Crore .. Lakh .. Paise Only" */
  function rupeesInWords(v) {
    var a = Math.abs(v), r = Math.floor(a), p = Math.round((a - r) * 100);
    if (p === 100) { r++; p = 0; }
    var s = 'Rupees ' + intWords(r) + (p ? ' and ' + two(p) + ' Paise' : '') + ' Only';
    return (v < 0 ? 'Minus ' : '') + s;
  }

  /* Simple delimited text parser (TAB, ; , or |), honours "quoted" cells. */
  function parseDelimited(text) {
    var first = text.split(/\r?\n/)[0] || '', delim = '\t';
    if (first.indexOf('\t') < 0) delim = first.indexOf(';') > -1 ? ';' : (first.indexOf('|') > -1 ? '|' : ',');
    var rows = [], row = [], cell = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) {
        if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += ch;
      } else if (ch === '"' && cell === '') q = true;
      else if (ch === delim) { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); cell = '';
        if (row.some(function (c) { return c.trim() !== ''; })) rows.push(row);
        row = [];
      } else cell += ch;
    }
    row.push(cell);
    if (row.some(function (c) { return c.trim() !== ''; })) rows.push(row);
    return { delim: delim, rows: rows };
  }

  function download(name, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  // click-to-zoom on SAP screenshots
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.classList && t.classList.contains('shot')) {
      var lb = document.createElement('div');
      lb.className = 'lightbox';
      lb.innerHTML = '<img src="' + t.getAttribute('src') + '" alt="">';
      lb.addEventListener('click', function () { lb.remove(); });
      document.body.appendChild(lb);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var lb = document.querySelector('.lightbox'); if (lb) lb.remove(); }
  });

  w.PG = { dropZone: dropZone, stat: stat, table: table, inr: inr, rupeesInWords: rupeesInWords,
           parseDelimited: parseDelimited, download: download };
})(window);
