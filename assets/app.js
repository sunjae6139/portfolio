// 공통 기능: Supabase 연결, 헤더/푸터, 광고 자리, 도우미 함수
(function () {
  const S = window.SITE;
  const sb = window.supabase.createClient(S.supabaseUrl, S.supabaseKey);
  window.sb = sb;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const fmtDate = (d) => {
    const t = new Date(d);
    return `${t.getFullYear()}. ${t.getMonth() + 1}. ${t.getDate()}.`;
  };

  const md = (text) => {
    const html = window.marked ? window.marked.parse(text || "") : esc(text);
    return window.DOMPurify ? window.DOMPurify.sanitize(html, { ADD_ATTR: ["target", "rel"] }) : html;
  };

  const param = (k) => new URLSearchParams(location.search).get(k);

  function renderHeader(active) {
    const el = document.getElementById("header");
    if (!el) return;
    const links = [`<a href="index.html" class="${active === "home" ? "active" : ""}">홈</a>`];
    for (const [key, c] of Object.entries(S.categories)) {
      links.push(`<a href="blog.html?c=${key}" class="${active === key ? "active" : ""}">${esc(c.name)}</a>`);
    }
    links.push(`<a href="login.html" id="auth-link" class="${active === "admin" ? "active" : ""}">로그인</a>`);
    el.innerHTML = `
      <header class="site-header">
        <div class="wrap">
          <a class="logo" href="index.html"><img src="favicon.svg" alt="" width="28" height="28">${esc(S.name)} <span>공식사이트</span></a>
          <button class="menu-btn" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="site-nav">
            <span></span><span></span><span></span>
          </button>
          <nav class="nav" id="site-nav">${links.join("")}</nav>
        </div>
      </header>`;
    const btn = el.querySelector(".menu-btn");
    const nav = el.querySelector(".nav");
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) { nav.classList.remove("open"); btn.classList.remove("open"); } });
    sb.auth.getSession().then(({ data }) => {
      const a = document.getElementById("auth-link");
      if (a && data.session) { a.textContent = "글 관리"; a.href = "admin.html"; }
    });
  }

  function renderFooter() {
    const el = document.getElementById("footer");
    if (!el) return;
    el.innerHTML = `
      <footer class="site-footer">
        <div class="wrap">
          <div>© ${new Date().getFullYear()} ${esc(S.name)}. All rights reserved.</div>
          <div class="footer-links">
            <a href="privacy.html">개인정보처리방침</a>
            <a href="login.html">관리자</a>
          </div>
        </div>
      </footer>`;
  }

  // 광고 자리: 애드센스 ID가 있으면 실제 광고, 없으면 자리 표시
  function ensureAdScript() {
    if (document.querySelector('script[src*="adsbygoogle.js"]')) return;
    const s = document.createElement("script");
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${S.adsenseClient}`;
    document.head.appendChild(s);
  }
  function renderAds() {
    if (S.adsenseClient) ensureAdScript();
    document.querySelectorAll(".ad-slot").forEach((slot) => {
      if (slot.dataset.done) return;
      slot.dataset.done = "1";
      if (!S.adsenseClient) {
        slot.classList.add("placeholder");
        slot.textContent = "ADVERTISEMENT";
        return;
      }
      if (!S.adsenseSlot) { slot.remove(); return; } // 자동 광고만 사용
      slot.innerHTML = `<ins class="adsbygoogle" style="display:block" data-ad-client="${esc(S.adsenseClient)}"
        data-ad-slot="${esc(S.adsenseSlot)}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    });
  }

  function postItem(p, showTag) {
    const c = S.categories[p.category];
    return `
      <a class="post-item" href="post.html?id=${encodeURIComponent(p.id)}">
        ${showTag && c ? `<div class="tag">${c.icon} ${esc(c.name)}</div>` : ""}
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary || "")}</p>
        <div class="date">${fmtDate(p.created_at)}</div>
      </a>`;
  }

  window.App = { sb, esc, fmtDate, md, param, renderHeader, renderFooter, renderAds, postItem };
})();
