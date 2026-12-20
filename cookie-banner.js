(function () {
  var KEY = 'cookie_consent';
  var css = '' +
    '#cb{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;' +
    'background:#0b0b0c;color:#f5f3ee;border:1px solid #ffc700;border-radius:14px;padding:18px;' +
    'box-shadow:0 8px 30px rgba(0,0,0,.5);font:13px/1.5 "JetBrains Mono",monospace;max-height:85vh;overflow:auto}' +
    '#cb h3{margin:0 0 8px;font:600 14px "JetBrains Mono",monospace;color:#ffc700;padding-right:32px}' +
    '#cb p{margin:0 0 14px}' +
    '#cb .cb-x{position:absolute;top:10px;right:10px;width:32px;height:32px;padding:0;border:0;background:none;' +
    'color:#f5f3ee;font-size:22px;line-height:1;cursor:pointer}' +
    '#cb .cb-btns{display:flex;gap:8px;flex-wrap:wrap}' +
    '#cb .cb-btns button{flex:1 1 120px;font:600 13px "JetBrains Mono",monospace;padding:11px 14px;border-radius:999px;' +
    'cursor:pointer;border:1px solid #ffc700;background:transparent;color:#ffc700}' +
    '#cb .cb-btns button.cb-fill{background:#ffc700;color:#0b0b0c}' +
    '#cb .cb-link{display:block;margin:12px auto 0;background:none;border:0;color:#ffc700;font:600 13px "JetBrains Mono",monospace;text-decoration:underline;cursor:pointer;padding:6px}' +
    '#cb .cb-back{position:absolute;top:10px;left:10px;width:32px;height:32px;padding:0;border:0;background:none;color:#f5f3ee;font-size:20px;cursor:pointer}' +
    '#cb .cb-row{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;padding:12px 0;border-top:1px solid #2a2a2c}' +
    '#cb .cb-row b{display:block;margin-bottom:2px}' +
    '#cb .cb-row span{color:#948f88}' +
    '#cb .cb-tg{flex:0 0 auto;position:relative;width:44px;height:24px;margin-top:2px}' +
    '#cb .cb-tg input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}' +
    '#cb .cb-tg i{position:absolute;inset:0;border-radius:999px;background:#3a3a3c;transition:background .15s}' +
    '#cb .cb-tg i:after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#f5f3ee;transition:transform .15s}' +
    '#cb .cb-tg input:checked+i{background:#ffc700}' +
    '#cb .cb-tg input:checked+i:after{transform:translateX(20px);background:#0b0b0c}' +
    '#cb .cb-tg.cb-lock{opacity:.5}' +
    '.cb-reopen{background:none;border:0;padding:0;margin:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;opacity:.8}';

  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function choose(v) {
    save(v);
    if (typeof gtag === 'function') {
      gtag('consent', 'update', { analytics_storage: v === 'granted' ? 'granted' : 'denied' });
    }
    hide();
  }

  function hide() { var b = document.getElementById('cb'); if (b) b.remove(); }

  function layer1(b) {
    b.innerHTML =
      '<button type="button" class="cb-x" aria-label="Close and use only necessary cookies">&times;</button>' +
      '<h3>This website uses cookies</h3>' +
      '<p>I use Google Analytics cookies to understand how the site is used. ' +
      'Closing this banner with the X keeps only the necessary cookies. <a href="/privacy/" style="color:#ffc700">Privacy policy</a></p>' +
      '<div class="cb-btns"><button type="button" class="cb-yes cb-fill">Accept</button>' +
      '<button type="button" class="cb-no cb-fill">Reject</button></div>' +
      '<button type="button" class="cb-link cb-manage">Manage options</button>';
    b.querySelector('.cb-x').onclick = function () { choose('denied'); };
    b.querySelector('.cb-yes').onclick = function () { choose('granted'); };
    b.querySelector('.cb-no').onclick = function () { choose('denied'); };
    b.querySelector('.cb-manage').onclick = function () { layer2(b); };
  }

  function layer2(b) {
    b.innerHTML =
      '<button type="button" class="cb-back" aria-label="Back">&larr;</button>' +
      '<button type="button" class="cb-x" aria-label="Close and use only necessary cookies">&times;</button>' +
      '<h3 style="text-align:center">Manage your choices</h3>' +
      '<div class="cb-row"><div><b>Necessary</b><span>Needed for the site to work. They do not track you. Always on.</span></div>' +
      '<label class="cb-tg cb-lock"><input type="checkbox" checked disabled><i></i></label></div>' +
      '<div class="cb-row"><div><b>Analytics</b><span>Google Analytics. Counts visits, pages and devices so I can see what works. Off unless you turn it on.</span></div>' +
      '<label class="cb-tg"><input type="checkbox" class="cb-an" aria-label="Analytics"><i></i></label></div>' +
      '<div class="cb-btns" style="margin-top:6px"><button type="button" class="cb-save cb-fill">Confirm choices</button>' +
      '<button type="button" class="cb-yes cb-fill">Accept all</button></div>';
    b.querySelector('.cb-back').onclick = function () { layer1(b); };
    b.querySelector('.cb-x').onclick = function () { choose('denied'); };
    b.querySelector('.cb-yes').onclick = function () { choose('granted'); };
    b.querySelector('.cb-save').onclick = function () {
      choose(b.querySelector('.cb-an').checked ? 'granted' : 'denied');
    };
  }

  function show() {
    if (document.getElementById('cb')) return;
    var b = document.createElement('div');
    b.id = 'cb';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie preferences');
    layer1(b);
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
      var pl = document.createElement('a');
      pl.href = '/privacy/';
      pl.textContent = 'Privacy policy';
      pl.style.cssText = 'color:inherit;opacity:.8';
      f.appendChild(pl);
      f.appendChild(r);
    }
    if (!read()) show();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
