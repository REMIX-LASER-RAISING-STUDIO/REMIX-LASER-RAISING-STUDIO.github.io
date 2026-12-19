/*
 * RLRS Studio · 产品页下载区渲染
 * 数据源（统一维护）：
 *   Chert   -> /RLRS-update/latest.json（wpf 节点，同时是客户端更新源）
 *   Basalt  -> /RLRS-update/basalt.json
 *   Breccia -> /RLRS-update/breccia.json
 *   Stratic -> /RLRS-update/stratic.json
 *   Agate   -> /RLRS-update/agate.json
 * 读取失败时保留页面里的静态兜底内容。
 */
(function () {
  'use strict';

  var body = document.body;
  var product = body.getAttribute('data-product') || '';
  var feed = body.getAttribute('data-feed') || '';
  if (!feed) return;

  var state = null; // 最近一次拉取到的数据
  var lang = function () {
    return window.SI18N && window.SI18N.lang === 'en' ? 'en' : 'zh';
  };
  var T = function (k) {
    return window.SI18N ? window.SI18N.t(k) : k;
  };
  var esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  var pick = function (v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang()] || v.zh || v.en || '';
  };
  var fmtSize = function (n) {
    if (!n && n !== 0) return '';
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1024 / 1024).toFixed(2) + ' MB';
  };
  var setText = function (sel, text) {
    document.querySelectorAll(sel).forEach(function (el) { el.textContent = text; });
  };
  var setHref = function (sel, href) {
    if (!href) return;
    document.querySelectorAll(sel).forEach(function (el) { el.href = href; });
  };

  function assetCard(a) {
    var tag = pick(a.tag);
    var meta = [];
    if (a.name) meta.push('<span>' + esc(a.name) + '</span>');
    if (a.size) meta.push('<span>' + esc(fmtSize(a.size)) + '</span>');
    if (a.sha256) {
      meta.push('<span>SHA256 <code>' + esc(a.sha256) + '</code> ' +
        '<button type="button" class="copy-btn" data-copy="' + esc(a.sha256) + '">' + esc(T('dl.copy')) + '</button></span>');
    }
    return '<div class="asset">' +
      '<div class="ainfo">' +
        '<h3>' + esc(pick(a.title) || a.name) + (tag ? '<span class="atag">' + esc(tag) + '</span>' : '') + '</h3>' +
        (a.note ? '<p>' + esc(pick(a.note)) + '</p>' : '') +
        (meta.length ? '<div class="ameta">' + meta.join('') + '</div>' : '') +
      '</div>' +
      '<div class="abtn">' +
        (a.primary === 'github' && a.githubUrl
          ? '<a class="btn btn-primary" href="' + esc(a.githubUrl) + '" target="_blank" rel="noopener">' + esc(T('dl.github')) + '</a>' +
            (a.cnbPage ? '<a class="amirror" href="' + esc(a.cnbPage) + '" target="_blank" rel="noopener">' + esc(T('pg.release.cnb')) + ' ↗</a>'
              : (a.cnbUrl ? '<a class="amirror" href="' + esc(a.cnbUrl) + '" target="_blank" rel="noopener">' + esc(T('dl.cnb')) + ' ↗</a>' : ''))
          : '<a class="btn btn-primary" href="' + esc(a.cnbUrl) + '" target="_blank" rel="noopener">' + esc(T('dl.cnb')) + '</a>' +
            (a.githubUrl ? '<a class="amirror" href="' + esc(a.githubUrl) + '" target="_blank" rel="noopener">' + esc(T('dl.github')) + ' ↗</a>' : '')
        ) +
      '</div>' +
    '</div>';
  }

  function renderAssets() {
    var box = document.querySelector('[data-p-assets]');
    if (!box || !state) return;
    var html = '';
    if (product === 'chert') {
      var w = state.wpf || {};
      var v = w.version || '2.5.6';
      var base = 'https://cnb.cool/RLRS-Studio/Chert-WPF/-/releases/download/v' + v + '/';
      var gh = 'https://github.com/BingJian-REMIX/Chert-WPF/releases/download/v' + v + '/';
      var list = [
        { key: 'a1', field: 'downloadUrl', name: 'Chert-Launcher-' + v + '-win-x64.zip' },
        { key: 'a2', field: 'lightDownloadUrl', name: 'Chert-Light-' + v + '-win-x64.zip' },
        { key: 'a3', field: 'guiDownloadUrl', name: 'Chert-Launcher-' + v + '-win-x64-gui.zip' },
        { key: 'a4', field: 'guiLightDownloadUrl', name: 'Chert-Light-' + v + '-win-x64-gui.zip' },
        { key: 'a5', field: 'cliDownloadUrl', name: 'chert-cli-' + v + '-win-x64.zip' },
        { key: 'a6', field: 'cliLightDownloadUrl', name: 'chert-cli-light-' + v + '-win-x64.zip' }
      ];
      var ghFirst = w.assetPrimary === 'github';
      var cnbBase = 'https://cnb.cool/RLRS-Studio/Chert-WPF/-/releases/download/v' + v + '/';
      if (ghFirst) html += '<p class="dl-note-warn">' + esc(T('dl.cnbmiss')) + '</p>';
      list.forEach(function (it) {
        var fieldUrl = w[it.field];
        if (!fieldUrl) return;
        var cnbUrl = fieldUrl.indexOf('https://cnb.cool/') === 0 ? fieldUrl : cnbBase + it.name;
        var ghUrl = fieldUrl.indexOf('https://github.com/') === 0 ? fieldUrl : gh + it.name;
        html += assetCard({
          name: it.name,
          title: T('chert.dl.' + it.key + '.t'),
          note: T('chert.dl.' + it.key + '.d'),
          tag: it.key === 'a1' ? T('chert.dl.rec') : '',
          cnbUrl: cnbUrl,
          githubUrl: ghUrl,
          cnbPage: 'https://cnb.cool/RLRS-Studio/Chert-WPF/-/releases',
          primary: ghFirst ? 'github' : 'cnb'
        });
      });
      if (w.changelog) {
        var log = document.querySelector('[data-p-changelog]');
        if (log) {
          if (window.MD && window.MD.render) log.innerHTML = window.MD.render(w.changelog);
          else log.textContent = w.changelog;
        }
      }
    } else if (state.assets && state.assets.length) {
      html = state.assets.map(assetCard).join('');
    }
    if (html) box.innerHTML = html;
  }

  function apply(data) {
    state = data;
    if (product === 'chert') {
      var w = data.wpf || {};
      if (w.version) {
        setText('[data-p-version]', w.version);
        setText('[data-p-tag]', 'v' + w.version);
      }
      if (w.releaseDate) setText('[data-p-date]', w.releaseDate);
      if (data && data.wpf) {
        var base = 'https://github.com/BingJian-REMIX/Chert-WPF/releases/tag/v' + (w.version || '2.5.6');
        setHref('[data-p-release-gh]', base);
      }
      setHref('[data-p-release-cnb]', 'https://cnb.cool/RLRS-Studio/Chert-WPF/-/releases');
    } else {
      if (data.version) {
        setText('[data-p-version]', data.version);
        setText('[data-p-tag]', data.tag || ('v' + data.version));
      }
      if (data.releaseDate) setText('[data-p-date]', data.releaseDate);
      if (data.releasePage) {
        setHref('[data-p-release-cnb]', data.releasePage.cnb);
        setHref('[data-p-release-gh]', data.releasePage.github);
      }
      if (data.issues) {
        setHref('[data-p-issues-gh]', data.issues.github);
        setHref('[data-p-issues-cnb]', data.issues.cnb);
      }
    }
    renderAssets();
  }

  function load() {
    if (!window.fetch) return;
    fetch(feed, { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j) apply(j); })
      .catch(function () { /* 静态兜底保留 */ });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.copy-btn');
    if (!btn) return;
    var text = btn.getAttribute('data-copy') || '';
    var done = function () {
      var old = btn.textContent;
      btn.textContent = T('dl.copied');
      setTimeout(function () { btn.textContent = old; }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {});
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) {}
      document.body.removeChild(ta);
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.closest && e.target.closest('.lang-select')) {
      setTimeout(renderAssets, 0);
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
  else load();
})();
