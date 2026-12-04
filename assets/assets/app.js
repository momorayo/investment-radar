(function () {
  var state = { market: 'ALL', q: '', reports: [] };
  var listEl = document.getElementById('list');
  var countEl = document.getElementById('count');
  var MARKETS = [['US', '미국장', 'b-us'], ['KR', '한국장', 'b-kr']];
  var WD = ['일', '월', '화', '수', '목', '금', '토'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(d) {
    var p = d.split('-');
    var dt = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    return p[0] + '년 ' + (+p[1]) + '월 ' + (+p[2]) + '일 (' + WD[dt.getUTCDay()] + ')';
  }
  function haystack(r) {
    return [r.title, r.summary, (r.tags || []).join(' '), (r.tickers || []).join(' '), r.date].join(' ').toLowerCase();
  }
  function render() {
    var q = state.q.trim().toLowerCase();
    var byDate = {};
    state.reports.forEach(function (r) {
      if (state.market !== 'ALL' && r.market !== state.market) return;
      if (q && haystack(r).indexOf(q) === -1) return;
      (byDate[r.date] = byDate[r.date] || {})[r.market] = r;
    });
    var dates = Object.keys(byDate).sort().reverse();
    var n = 0;
    var html = dates.map(function (d) {
      var slots = MARKETS.filter(function (m) { return state.market === 'ALL' || state.market === m[0]; }).map(function (m) {
        var r = byDate[d][m[0]];
        if (r) {
          n++;
          return '<a class="slot" href="' + esc(r.url) + '"><span class="badge ' + m[2] + '">' + m[1] + '</span><span class="t">' + esc(r.title) + '</span>' +
            '<div class="s">' + esc(r.summary) + '</div>' +
            '<div class="s">자료 기준 ' + esc(r.dataCutoff || '') + '</div></a>';
        }
        if (q) return '';
        return '<div class="slot empty"><span class="badge ' + m[2] + '">' + m[1] + '</span>이 날짜의 보고서가 아직 없습니다.</div>';
      }).join('');
      return '<div class="day"><h2>' + fmtDate(d) + '</h2>' + slots + '</div>';
    }).join('');
    listEl.innerHTML = html || '<p class="note">조건에 맞는 보고서가 없습니다.</p>';
    countEl.textContent = '보고서 ' + n + '건';
  }
  document.getElementById('q').addEventListener('input', function (e) { state.q = e.target.value; render(); });
  [].forEach.call(document.querySelectorAll('.tab'), function (b) {
    b.addEventListener('click', function () {
      state.market = b.getAttribute('data-market');
      [].forEach.call(document.querySelectorAll('.tab'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      render();
    });
  });
  fetch('data/reports.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (j) { state.reports = j.reports || []; render(); })
    .catch(function () { listEl.innerHTML = '<p class="note">보고서 목록(data/reports.json)을 불러오지 못했습니다.</p>'; });
})();
