(function(){
  // 注入背景层 + 导航 + 页脚
  const bg = `<div class="bg-aurora" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="bg-grid" aria-hidden="true"></div>
              <canvas id="embers-canvas" data-color="79,140,255" data-count="42"></canvas>`;
  
  const nav = `<div class="season-banner" data-t="season.mid_autumn" hidden></div>
  <header class="nav"><div class="container nav-inner">
    <a href="/" class="brand" aria-label="RLRS Studio">
      <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><path d="M15 49 L33 16 L42 16 L24 49 Z"/><path d="M30 49 L40 18 L49 18 L39 49 Z" opacity="0.6"/></svg>
      <span>RLRS Studio</span></a>
    <nav class="nav-links">
      <a href="/" data-nav="home" data-t="nav.home">首页</a>
      <a href="/#projects" data-nav="projects" data-t="nav.projects">产品矩阵</a>
      <a href="/sr/" data-nav="sr" data-t="nav.sr">崩铁工具</a>
      <a href="/docs/" data-nav="docs" data-t="nav.docs">开发者文档</a>
      <a href="/join/" data-nav="join" data-t="nav.join">加入我们</a>
    </nav>
    <div class="nav-right">
      <select class="lang-select" aria-label="语言切换">
        <option value="zh">简体中文</option>
        <option value="zh-TW">繁體中文</option>
        <option value="en">English</option>
        <option value="lzh">文言文</option>
      </select>
      <a href="/chert/" class="btn btn-primary nav-get">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10"/><path d="M8 10.5 12 14.5l4-4"/><path d="M4.5 19.5h15"/></svg>
        <span data-t="nav.get">获取燧石</span></a>
    </div>
  </div></header>`;

  const foot = `<footer><div class="container">
    <div class="foot-grid">
      <div class="foot-brand">
        <a href="/" class="brand"><svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" style="width:20px;height:20px"><path d="M15 49 L33 16 L42 16 L24 49 Z"/><path d="M30 49 L40 18 L49 18 L39 49 Z" opacity="0.6"/></svg><span>RLRS Studio</span></a>
        <p data-t="foot.tag">把想法，做成真正好用的工具。</p>
      </div>
      <nav><b data-t="foot.p">产品</b>
        <a href="/chert/" data-t="foot.p1">燧石启动器</a>
        <a href="/basalt/" data-t="foot.p5">Basalt 虚拟磁盘</a>
        <a href="/breccia/" data-t="foot.p6">Breccia 安全透视</a>
        <a href="/stratic/" data-t="foot.p7">Stratic 地层</a>
        <a href="/agate/" data-t="foot.p8">Agate 移动端</a>
        <a href="/geode/" data-t="foot.p9">Geode 浏览器</a>
        <a href="/sr/" data-t="foot.p2">崩铁工具集</a>
        <a href="/hub/" data-t="foot.p4">极客专栏</a>
        <a href="/join/" data-t="foot.p3">极客基地</a>
      </nav>
      <nav><b data-t="foot.r">资源</b>
        <a href="/docs/" data-t="foot.r1">开发者文档</a>
        <a href="https://github.com/REMIX-LASER-RAISING-STUDIO" target="_blank" rel="noopener">GitHub</a>
        <a href="https://cnb.cool/RLRS-Studio" target="_blank" rel="noopener">CNB 仓库</a>
      </nav>
      <nav><b data-t="foot.c">支持</b>
        <a href="/sponsor/" data-t="foot.c1">赞赏支持</a>
        <a href="https://afdian.com/a/BingJianREMIX" target="_blank" rel="noopener">爱发电</a>
        <a href="https://space.bilibili.com/2090624670" target="_blank" rel="noopener">Bilibili</a>
        <a href="mailto:bingjianremix@outlook.com" data-t="foot.c4">邮件联系</a>
      </nav>
    </div>
    <div class="foot-bottom">
      <span data-t="foot.rights">© 2026 RLRS Studio. 保留所有权利。</span>
      <span class="mono">Local-First / Serverless</span>
    </div>
  </div></footer>`;
  
  function mount(){
    document.body.insertAdjacentHTML("afterbegin", bg + nav);
    document.body.insertAdjacentHTML("beforeend", foot);
    const cur=document.body.dataset.nav;
    if(cur) document.querySelectorAll(`[data-nav="${cur}"]`).forEach(a=>a.classList.add("active"));
    
    window.addEventListener("seasonchange",e=>{
      const key=e.detail; const el=document.querySelector(".season-banner");
      if(!key||!el){ if(el) el.hidden=true; return; }
      el.dataset.t="season."+key; el.hidden=false;
      if(window.SI18N) el.textContent=SI18N.t("season."+key);
    });
    if(window.SI18N) SI18N.apply();
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
})();