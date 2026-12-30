(function(){
  var zh = location.pathname.indexOf('/zh/') === 0;
  var q = new URLSearchParams(location.search).get('q') || '';
  var inp = document.getElementById('sq');
  var out = document.getElementById('sres');
  var cnt = document.getElementById('scount');
  if (inp) inp.value = q;
  var idx = [];
  fetch('/assets/search-index.json').then(function(r){return r.json();}).then(function(data){
    idx = data;
    if (q.trim()) render(q.trim()); else cnt.textContent = zh ? '输入关键词开始搜索' : 'Enter a keyword to search';
  }).catch(function(){
    cnt.textContent = zh ? '搜索索引加载失败，请稍后重试。' : 'Unable to load search index. Please try again.';
  });
  if (inp) inp.addEventListener('input', function(){ render(inp.value.trim()); });
  function render(query){
    var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    var hits = idx.filter(function(x){
      var s = (x.t + ' ' + x.k + ' ' + x.u).toLowerCase();
      return terms.every(function(t){ return s.indexOf(t) !== -1; });
    });
    cnt.textContent = zh ? ('找到 ' + hits.length + ' 个结果') : (hits.length + ' result' + (hits.length === 1 ? '' : 's') + ' found');
    if (!hits.length){
      out.innerHTML = '<p class="s-empty">' + (zh ? '没有找到匹配的产品或页面，试试更短的关键词，或直接联系我们定制。' : 'No matching products or pages. Try a shorter keyword, or contact us for custom items.') + '</p>';
      return;
    }
    out.innerHTML = hits.slice(0, 60).map(function(x){
      return '<a class="s-item" href="' + x.u + '"><b>' + esc(x.t) + '</b><span>' + esc(x.u) + '</span></a>';
    }).join('');
  }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
})();