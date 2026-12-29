/* 이용 후기 리뷰게시판 로더. reviews.json 을 읽어요. 목록 순서는 reviews.json 순서 그대로(맨 앞이 최신, 가장 큰 번호). */
(function(){
  var sec = document.getElementById('review-board');
  if (!sec) return;
  var src = sec.getAttribute('data-reviews-src') || 'reviews.json';
  var PER = 5;        // 한 페이지 5행
  var PAGE_LINKS = 5; // 페이지 번호 1 2 3 4 5
  var DOC = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>';
  var FLAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/></svg>';
  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function fmtDate(d){ return /^\d{4}-\d{2}-\d{2}$/.test(d||'') ? d : ''; }
  function lines(t){ var a = Array.isArray(t) ? t : String(t||'').split(/\n/); return a.map(function(x){return String(x).trim();}).filter(Boolean); }
  function stars(r){ r = parseInt(r,10); if (!(r>=1 && r<=5)) return ''; var s=''; for (var i=0;i<r;i++) s+='★'; return '<span class="rb-stars" role="img" aria-label="별점 '+r+'점">'+s+'</span>'; }

  fetch(src, {cache:'no-cache'}).then(function(r){ return r.json(); }).then(function(data){
    var all = (data && Array.isArray(data.reviews) ? data.reviews : []).filter(function(r){ return r && r.published !== false && !r.example && lines(r.text).length; });
    var realCount = all.filter(function(r){ return !r.example; }).length;
    if (!realCount) return;
    all.forEach(function(r, i){ r._no = all.length - i; }); // 최신이 큰 번호

    var state = {page:1, open:null};
    var listEl = sec.querySelector('.rb-list');
    var pagerEl = sec.querySelector('.rb-pager');
    sec.querySelector('.rb-count b').textContent = realCount;

    function noticeRow(){
      return '<li class="rb-item rb-notice-row"><span class="rb-no" title="공지">' + FLAG + '</span>' +
        '<span class="rb-subject"><span class="t">대작 이용 후기 게시판입니다</span></span>' +
        '<span class="rb-who">대작</span><span class="rb-date"></span></li>';
    }
    function renderList(){
      var pages = Math.max(1, Math.ceil(all.length / PER));
      if (state.page > pages) state.page = pages;
      var slice = all.slice((state.page - 1) * PER, state.page * PER);
      var h = noticeRow();
      slice.forEach(function(r){
        var ls = lines(r.text);
        var title = String(r.title || ls[0]).replace(/[.]$/, '');
        var ex = !!r.example;
        var open = state.open === r.id;
        var who = ex ? '예시 손님' : esc(r.name) + ' 님';
        var pre = r.type ? '<span class="pre">[' + esc(r.type) + ']</span>' : '';
        h += '<li class="rb-item' + (open ? ' open' : '') + (ex ? ' is-example' : '') + '">';
        h += '<button type="button" class="rb-row" data-id="' + esc(r.id) + '" aria-expanded="' + open + '">';
        h += '<span class="rb-no">' + r._no + '</span>';
        h += '<span class="rb-subject">' + DOC + pre + '<span class="t">' + esc(title) + '</span>' + stars(r.rating) + (ex ? '<span class="rb-ex">예시</span>' : '') + '</span>';
        h += '<span class="rb-who">' + who + '</span>';
        h += '<span class="rb-date">' + fmtDate(r.date) + '</span>';
        h += '<span class="rb-meta-m"><span>' + who + '</span>' + (r.date ? '<span>·</span><span>' + fmtDate(r.date) + '</span>' : '') + '</span>';
        h += '</button>';
        h += '<div class="rb-detail"' + (open ? '' : ' hidden') + '><blockquote>' + ls.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join('') + '</blockquote>';
        h += '<p class="rb-from">' + who + (r.type ? ' · ' + esc(r.type) : '') + (r.date ? ' · ' + fmtDate(r.date) : '') + (ex ? ' · 디자인 확인용 예시' : '') + '</p></div>';
        h += '</li>';
      });
      listEl.innerHTML = h;

      // 페이지 번호: 현재 묶음 기준 최대 5개. 실제 페이지가 그보다 적으면 나머지는 흐리게 비활성.
      var group = Math.floor((state.page - 1) / PAGE_LINKS);
      var first = group * PAGE_LINKS + 1;
      var p = '<button type="button" data-page="prev" aria-label="이전 페이지"' + (state.page<=1 ? ' disabled' : '') + '>‹</button>';
      for (var i=0;i<PAGE_LINKS;i++){
        var n = first + i;
        if (n <= pages) p += '<button type="button" data-page="' + n + '"' + (n===state.page ? ' aria-current="page"' : '') + '>' + n + '</button>';
        else p += '<button type="button" disabled aria-hidden="true">' + n + '</button>';
      }
      p += '<button type="button" data-page="next" aria-label="다음 페이지"' + (state.page>=pages ? ' disabled' : '') + '>›</button>';
      pagerEl.innerHTML = p;
    }
    listEl.addEventListener('click', function(e){
      var b = e.target.closest('.rb-row'); if (!b) return;
      var id = b.getAttribute('data-id');
      state.open = state.open === id ? null : id; renderList();
    });
    pagerEl.addEventListener('click', function(e){
      var b = e.target.closest('button'); if (!b || b.disabled || b.getAttribute('aria-current')) return;
      var v = b.getAttribute('data-page'); if (!v) return;
      if (v === 'prev') state.page--; else if (v === 'next') state.page++; else state.page = parseInt(v,10);
      state.open = null; renderList();
    });
    renderList();
    sec.hidden = false;
  }).catch(function(){});
})();
