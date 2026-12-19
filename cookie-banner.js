(function () {
  var KEY = 'cookie_consent';
  var css = '' +
    '#cb{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:720px;margin:0 auto;' +
    'background:#0b0b0c;color:#f5f3ee;border:1px solid #ffc700;border-radius:14px;padding:16px 18px;' +
    'display:flex;gap:14px;align-items:center;flex-wrap:wrap;box-shadow:0 8px 30px rgba(0,0,0,.5);' +
    'font:13px/1.5 "JetBrains Mono",monospace}' +
    '#cb p{margin:0;flex:1 1 280px}' +
    '#cb .cb-btns{display:flex;gap:8px;flex:0 0 auto}' +
    '#cb button{font:600 13px "JetBrains Mono",monospace;padding:10px 16px;border-radius:999px;cursor:pointer;' +
    'border:1px solid #ffc700;background:transparent;color:#ffc700}' +
    '#cb button.cb-yes{background:#ffc700;color:#0b0b0c}' +
    '.cb-reopen{background:none;border:0;padding:0;margin:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;opacity:.8}';

  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function apply(v) {
    if (typeof gtag === 'function') {
      gtag('consent', 'update', { analytics_storage: v === 'granted' ? 'granted' : 'denied' });
    }
  }

  function hide() { var b = document.getElementById('cb'); if (b) b.remove(); }

  function show() {
    if (document.getElementById('cb')) return;
    var b = document.createElement('div');
    b.id = 'cb';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie preferences');
    b.innerHTML = '<p>I use Google Analytics cookies to understand how the site is used. Only if you accept.</p>' +
      '<div class="cb-btns"><button type="button" class="cb-no">Reject</button>' +
      '<button type="button" class="cb-yes">Accept</button></div>';
    b.querySelector('.cb-yes').onclick = function () { save('granted'); apply('granted'); hide(); };
    b.querySelector('.cb-no').onclick = function () { save('denied'); apply('denied'); hide(); };
    document.body.appendChild(b);
  }

  function init() {
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);

    var f = document.querySelector('footer .footer-row') || document.querySelector('footer');
    if (f) {
      var r = document.createElement('button');
      r.type = 'button';
      r.className = 'cb-reopen';
      r.textContent = 'Cookie preferences';
      r.onclick = show;
      f.appendChild(r);
    }
    if (!read()) show();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
