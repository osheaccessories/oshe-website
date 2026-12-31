/* Oshe mobile menu — clones the page's own nav links, language switch and
   header CTA so every page keeps its exact links, names and order. */
(function(){
  var toggle = document.querySelector('.menu-toggle');
  if (!toggle) return;
  var navLinks = document.querySelector('.nav-links');
  var lang = document.querySelector('.lang-switch');
  var cta = document.querySelector('.nav-actions > .btn');
  if (!navLinks) return;

  var menu = document.createElement('div');
  menu.id = 'osheMobileMenu';
  menu.hidden = true;
  menu.setAttribute('role','navigation');

  var style = document.createElement('style');
  style.textContent = [
    '#osheMobileMenu{position:absolute;left:0;right:0;top:100%;z-index:150;',
    'background:#fffdfa;border-bottom:1px solid #e4ddd4;box-shadow:0 18px 40px rgba(0,0,0,.10);',
    'padding:18px 20px 24px;display:flex;flex-direction:column;gap:6px;}',
    '#osheMobileMenu[hidden]{display:none!important;}',
    '#osheMobileMenu .omm-links{display:flex;flex-direction:column;gap:2px;}',
    '#osheMobileMenu .omm-links a{display:block;padding:11px 2px;font-size:15px;color:#4a463f;',
    'border-bottom:1px solid #efe9e1;text-decoration:none;}',
    '#osheMobileMenu .omm-links a:hover{color:#7a1f2b;}',
    '#osheMobileMenu .omm-bottom{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:14px;}',
    '#osheMobileMenu .lang-switch{display:flex;gap:8px;}',
    '#osheMobileMenu .omm-cta{display:inline-flex!important;padding:11px 18px!important;font-size:12px!important;white-space:nowrap;}',
    '.site-header{position:relative;}'
  ].join('');
  document.head.appendChild(style);

  var links = document.createElement('div');
  links.className = 'omm-links';
  Array.prototype.forEach.call(navLinks.querySelectorAll('a'), function(a){
    var c = a.cloneNode(true);
    c.removeAttribute('aria-current');
    links.appendChild(c);
  });
  menu.appendChild(links);

  var bottom = document.createElement('div');
  bottom.className = 'omm-bottom';
  if (lang) {
    var lc = lang.cloneNode(true);
    bottom.appendChild(lc);
  }
  if (cta) {
    var cc = cta.cloneNode(true);
    cc.className = 'btn omm-cta';
    cc.style.display = 'inline-flex';
    bottom.appendChild(cc);
  }
  menu.appendChild(bottom);

  var header = document.querySelector('.site-header');
  (header || document.body).appendChild(menu);

  function close(){ menu.hidden = true; toggle.setAttribute('aria-expanded','false'); }
  toggle.setAttribute('aria-expanded','false');
  toggle.addEventListener('click', function(){
    var open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  menu.addEventListener('click', function(e){ if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
  document.addEventListener('click', function(e){
    if (!menu.hidden && !menu.contains(e.target) && !toggle.contains(e.target)) close();
  });
})();
