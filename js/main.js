/* =============================================================
   main.js
   - 実績カード / スキルの生成
   - スクロール出現アニメーション（IntersectionObserver）
   - ライトボックス（画像拡大モーダル）
   - スマホナビ開閉・現在地ハイライト・ヘッダー影
   ============================================================= */

/* ---- 実績データ（画像が主役。アクセントは技術タグのみ） ---- */
const works = [
  {
    img: "assets/img/puyo.png",
    category: "GAME",
    title: "ぷよぷよ風パズルゲーム",
    desc: "ブラウザで動く落ち物パズルゲームをAIと共同開発。スコア・レベル・連鎖判定のロジックを実装しました。",
    tags: ["JavaScript", "Canvas", "ゲームロジック"],
  },
  {
    img: "assets/img/notion-crm.png",
    category: "DATA VIZ",
    title: "Notion CRM 売上ダッシュボード",
    desc: "Notionで売上データを集計・可視化するCRMダッシュボード。ドーナツチャートで商品別の売上構成比を一目で把握できます。",
    tags: ["Notion", "データ可視化", "CRM"],
  },
  {
    img: "assets/img/nextjs-readme.png",
    category: "WEB APP",
    title: "Next.js アプリ開発",
    desc: "create-next-app をベースにしたWebアプリ開発。READMEやドキュメントを整備し、誰でも立ち上げられる状態に整えました。",
    tags: ["Next.js", "TypeScript", "ドキュメント"],
  },
  {
    img: "assets/img/github-repo.png",
    category: "DEVOPS",
    title: "GitHub リポジトリ運用",
    desc: "Next.jsプロジェクトをGitHub上で構築・運用。ブランチ管理やコミット運用、ソース管理のワークフローを整備しました。",
    tags: ["GitHub", "Git", "バージョン管理"],
  },
];

/* ---- スキルデータ ---- */
const skills = [
  { name: "HTML / CSS / JS", meta: "Webフロントエンド", level: 90 },
  { name: "Next.js", meta: "Reactフレームワーク", level: 78 },
  { name: "AI活用開発", meta: "生成AIとの協働", level: 92 },
  { name: "Notion / データ可視化", meta: "業務ツール構築", level: 80 },
];

/* ---- 実績カードの描画 ---- */
function renderWorks() {
  const grid = document.getElementById("worksGrid");
  if (!grid) return;

  works.forEach((w, i) => {
    const card = document.createElement("button");
    card.className = "work-card reveal";
    card.style.transitionDelay = `${i * 0.08}s`;
    card.setAttribute("type", "button");
    card.setAttribute("aria-label", `${w.title} を拡大表示`);
    card.dataset.img = w.img;
    card.dataset.title = w.title;
    card.dataset.desc = w.desc;

    card.innerHTML = `
      <div class="work-card__media">
        <img src="${w.img}" alt="${w.title}のスクリーンショット" loading="lazy" />
        <span class="work-card__zoom">🔍 拡大</span>
      </div>
      <div class="work-card__body">
        <span class="work-card__category">${w.category}</span>
        <h3 class="work-card__title">${w.title}</h3>
        <p class="work-card__desc">${w.desc}</p>
        <div class="tags">
          ${w.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
    `;

    card.addEventListener("click", () => openLightbox(w));
    grid.appendChild(card);
  });
}

/* ---- スキルの描画 ---- */
function renderSkills() {
  const wrap = document.getElementById("skills");
  if (!wrap) return;

  skills.forEach((s) => {
    const el = document.createElement("div");
    el.className = "skill";
    el.innerHTML = `
      <p class="skill__name">${s.name}</p>
      <p class="skill__meta">${s.meta}</p>
      <div class="skill__bar"><div class="skill__fill" data-level="${s.level}"></div></div>
    `;
    wrap.appendChild(el);
  });
}

/* ---- スクロール出現アニメーション ---- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");

        // スキルバーはアニメで伸ばす
        entry.target.querySelectorAll?.(".skill__fill").forEach((fill) => {
          fill.style.width = fill.dataset.level + "%";
        });

        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => io.observe(el));

  // skillsコンテナ自身が出現したらバーも伸ばす（保険）
  const skillsWrap = document.getElementById("skills");
  if (skillsWrap) io.observe(skillsWrap);
}

/* ---- ライトボックス ---- */
const lightbox = document.getElementById("lightbox");
const lbImage = document.getElementById("lbImage");
const lbTitle = document.getElementById("lbTitle");
const lbDesc = document.getElementById("lbDesc");
let lastFocused = null;

function openLightbox(w) {
  lastFocused = document.activeElement;
  lbImage.src = w.img;
  lbImage.alt = `${w.title}の拡大画像`;
  lbTitle.textContent = w.title;
  lbDesc.textContent = w.desc;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("lbClose").focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

function setupLightbox() {
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox(); // 背景クリックで閉じる
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

/* ---- ヘッダー：スクロールで影＋現在地ハイライト ---- */
function setupHeader() {
  const header = document.getElementById("header");
  const links = document.querySelectorAll(".nav__link");
  const sections = ["works", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);

    // 現在地判定
    let currentId = "";
    const offset = window.scrollY + 120;
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) currentId = sec.id;
    });
    links.forEach((link) => {
      const href = link.getAttribute("href").replace("#", "");
      link.classList.toggle("is-active", href === currentId);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---- スマホナビ開閉 ---- */
function setupNavToggle() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}

/* ---- 起動 ---- */
document.addEventListener("DOMContentLoaded", () => {
  renderWorks();
  renderSkills();
  setupReveal();
  setupLightbox();
  setupHeader();
  setupNavToggle();
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
