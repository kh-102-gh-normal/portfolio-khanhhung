// ============================================================================
// APPLICATION CONTROLLER — PORTFOLIO VĂN MAI KHÁNH HƯNG (25002713)
// ============================================================================

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function buildProjectCardHtml(proj) {
    const tagsHtml = proj.tags.map(t => `<span class="skill-tag">${t}</span>`).join("");
    const coverHtml = proj.coverImage
      ? `<div class="project-card-cover"><img src="${proj.coverImage}" alt="${proj.shortTitle}" /></div>`
      : "";
    return `
      <article class="project-card" onclick="navigateTo('${proj.id}')" tabindex="0" role="button" aria-label="Xem chi tiết ${proj.title}">
        ${coverHtml}
        <div class="project-card-top ${proj.themeClass || ""}">
          <div class="project-badge-row">
            <span class="project-num-badge">${proj.num}</span>
            <span class="topic-badge">${proj.categoryLabel}</span>
          </div>
          <h3>${proj.shortTitle}</h3>
        </div>
        <div class="project-card-body">
          <div>
            <p class="project-summary">${proj.summary}</p>
            <div class="skill-tags">${tagsHtml}</div>
          </div>
          <div class="project-card-footer">
            <span>Xem nội dung chi tiết</span>
            <span>→</span>
          </div>
        </div>
      </article>
    `;
  }

  function initGridsAndViews() {
    const cardsHtml = data.projects.map(buildProjectCardHtml).join("");
    const homeGrid = document.getElementById("home-projects-grid");
    const hubGrid = document.getElementById("hub-projects-grid");
    if (homeGrid) homeGrid.innerHTML = cardsHtml;
    if (hubGrid) hubGrid.innerHTML = cardsHtml;

    const dropdown = document.getElementById("nav-projects-dropdown");
    if (dropdown) {
      dropdown.innerHTML = `
        <button class="dropdown-item" onclick="navigateTo('projects')">
          <span class="dropdown-num" style="background:var(--sky-600)">ALL</span>
          <span class="dropdown-label">Xem tất cả 6 bài tập</span>
        </button>
      ` + data.projects.map((p, idx) => `
        <button class="dropdown-item" onclick="navigateTo('${p.id}')">
          <span class="dropdown-num">0${idx + 1}</span>
          <span class="dropdown-label">${p.shortTitle}</span>
        </button>
      `).join("");
    }

    const refContainer = document.getElementById("reflection-content");
    if (refContainer) {
      refContainer.innerHTML = data.reflectionHtml;
    }
  }

  window.scrollToPart = function (partId) {
    const el = document.getElementById(partId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 92;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  window.toggleInlinePdf = function (frameId, btn) {
    const frame = document.getElementById(frameId);
    if (!frame) return;
    const isHidden = frame.style.display === "none";
    frame.style.display = isHidden ? "block" : "none";
    if (btn) {
      btn.textContent = isHidden ? "🔼 Thu gọn khung PDF" : "🔽 Mở khung xem PDF tại chỗ";
    }
  };

  function renderProjectDetail(projectId) {
    const idx = data.projects.findIndex(p => p.id === projectId);
    if (idx === -1) return;
    const proj = data.projects[idx];
    const prevProj = idx > 0 ? data.projects[idx - 1] : null;
    const nextProj = idx < data.projects.length - 1 ? data.projects[idx + 1] : null;

    const prevBtnHtml = prevProj
      ? `<button class="pager-btn prev" onclick="navigateTo('${prevProj.id}')">
           <span class="pager-dir">← Bài trước (${prevProj.num})</span>
           <span class="pager-title">${prevProj.shortTitle}</span>
         </button>`
      : `<button class="pager-btn prev" onclick="navigateTo('projects')">
           <span class="pager-dir">← Quay lại</span>
           <span class="pager-title">Danh sách 6 bài tập</span>
         </button>`;

    const nextBtnHtml = nextProj
      ? `<button class="pager-btn next" onclick="navigateTo('${nextProj.id}')">
           <span class="pager-dir">Bài tiếp theo (${nextProj.num}) →</span>
           <span class="pager-title">${nextProj.shortTitle}</span>
         </button>`
      : `<button class="pager-btn next" onclick="navigateTo('reflection')">
           <span class="pager-dir">Tiếp theo →</span>
           <span class="pager-title">Trang Tổng kết &amp; Đánh giá bản thân</span>
         </button>`;

    const detailContainer = document.getElementById("project-detail-container");
    if (!detailContainer) return;

    detailContainer.innerHTML = `
      <header class="detail-hero ${proj.themeClass || ""}">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <button onclick="navigateTo('home')">Giới thiệu</button>
            <span>/</span>
            <button onclick="navigateTo('projects')">Bài tập dự án</button>
            <span>/</span>
            <span style="color:#fff;font-weight:700">${proj.num}</span>
          </nav>
          <div class="detail-header-grid">
            <div>
              <div style="display:inline-flex;gap:8px;align-items:center;margin-bottom:12px">
                <span class="project-num-badge" style="background:var(--sky-600);border:none">${proj.num} / 06</span>
                <span class="topic-badge" style="font-size:12.5px">${proj.categoryLabel}</span>
              </div>
              <h1 class="detail-title">${proj.title}</h1>
              <p class="detail-subtitle">${proj.subtitle}</p>
            </div>
            <div class="detail-actions">
              <button class="btn-outline-light" onclick="openPdfModal('${proj.pdfFile}', '${proj.num} – ${proj.shortTitle}')">📄 Xem rộng file PDF</button>
              <a class="btn-primary" href="${proj.pdfFile}" download style="text-decoration:none">⬇️ Tải file bài làm</a>
            </div>
          </div>
        </div>
      </header>

      <div class="detail-body">
        <div class="container">
          <div class="form-structure-bar" aria-label="Bố cục 3 phần của bài tập">
            <a href="javascript:void(0)" class="form-step-pill" onclick="scrollToPart('part-1')">
              <span class="form-step-num">I</span>
              <div class="form-step-text">
                <strong>Phần I. Mục tiêu bài tập</strong>
                <span>Yêu cầu &amp; định hướng thực hiện</span>
              </div>
            </a>
            <a href="javascript:void(0)" class="form-step-pill" onclick="scrollToPart('part-2')">
              <span class="form-step-num">II</span>
              <div class="form-step-text">
                <strong>Phần II. Quá trình &amp; Phân tích</strong>
                <span>Các bước thực hiện &amp; nhận xét rút ra</span>
              </div>
            </a>
            <a href="javascript:void(0)" class="form-step-pill" onclick="scrollToPart('part-3')">
              <span class="form-step-num">III</span>
              <div class="form-step-text">
                <strong>Phần III. Sản phẩm &amp; Minh chứng</strong>
                <span>Kết quả hoàn thiện, ảnh chụp &amp; file PDF</span>
              </div>
            </a>
          </div>

          <div id="part-1" class="content-card">
            <span class="part-kicker">PHẦN I • MỤC TIÊU BÀI TẬP</span>
            ${proj.part1ObjectiveHtml}
          </div>

          <div id="part-2" class="content-card allow-break">
            <span class="part-kicker part-2">PHẦN II • TÓM TẮT QUÁ TRÌNH &amp; PHÂN TÍCH CHUYÊN SÂU</span>
            ${proj.part2ProcessAnalysisHtml}
          </div>

          <div id="part-3" class="content-card allow-break">
            <span class="part-kicker part-3">PHẦN III • SẢN PHẨM CUỐI CÙNG &amp; MINH CHỨNG ĐÍNH KÈM</span>
            ${proj.part3ProductEvidenceHtml}

            <div class="inline-pdf-wrapper">
              <div class="pdf-attachment-box" style="margin-top:0;border:none;border-radius:0">
                <div class="pdf-attachment-info">
                  <div class="pdf-icon-badge">PDF</div>
                  <div>
                    <strong style="color:var(--navy-900);display:block">File bài làm gốc: ${proj.pdfName}</strong>
                    <span style="font-size:13px;color:var(--text-muted)">Bản báo cáo PDF chi tiết mình đã thực hiện cho bài tập này</span>
                  </div>
                </div>
                <div class="pdf-btn-group">
                  <button class="btn-ghost" onclick="toggleInlinePdf('inline-pdf-${proj.id}', this)">🔼 Thu gọn khung PDF</button>
                  <button class="btn-secondary" onclick="openPdfModal('${proj.pdfFile}', '${proj.num} – ${proj.shortTitle}')">🔍 Mở toàn màn hình</button>
                  <a class="btn-primary" href="${proj.pdfFile}" download style="padding:10px 16px;font-size:13.5px;text-decoration:none">⬇️ Tải PDF</a>
                </div>
              </div>
              <iframe id="inline-pdf-${proj.id}" class="inline-pdf-frame" src="${proj.pdfFile}" title="Khung xem trước ${proj.pdfName}"></iframe>
            </div>
          </div>

          <nav class="bottom-pager" aria-label="Điều hướng bài tập">
            ${prevBtnHtml}
            <button class="btn-ghost" onclick="navigateTo('projects')" style="justify-content:center">⊞ Tất cả 6 bài</button>
            ${nextBtnHtml}
          </nav>
        </div>
      </div>
    `;
  }

  window.navigateTo = function (route) {
    const navLinks = document.getElementById("main-nav-links");
    if (navLinks) navLinks.classList.remove("mobile-open");

    if (window.location.hash !== "#" + route) {
      history.pushState(null, "", "#" + route);
    }
    applyRoute(route);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  function applyRoute(rawRoute) {
    const route = (rawRoute || "home").replace(/^#/, "") || "home";
    const views = {
      home: document.getElementById("view-home"),
      projects: document.getElementById("view-projects"),
      detail: document.getElementById("view-project-detail"),
      reflection: document.getElementById("view-reflection")
    };

    Object.values(views).forEach(v => v && v.classList.remove("active"));
    document.querySelectorAll(".nav-btn[data-nav]").forEach(btn => btn.classList.remove("active"));

    const isProjectDetail = data.projects.some(p => p.id === route);
    if (isProjectDetail) {
      renderProjectDetail(route);
      if (views.detail) views.detail.classList.add("active");
      const projNav = document.querySelector('.nav-btn[data-nav="projects"]');
      if (projNav) projNav.classList.add("active");
    } else if (route === "projects") {
      if (views.projects) views.projects.classList.add("active");
      const projNav = document.querySelector('.nav-btn[data-nav="projects"]');
      if (projNav) projNav.classList.add("active");
    } else if (route === "reflection") {
      if (views.reflection) views.reflection.classList.add("active");
      const refNav = document.querySelector('.nav-btn[data-nav="reflection"]');
      if (refNav) refNav.classList.add("active");
    } else {
      if (views.home) views.home.classList.add("active");
      const homeNav = document.querySelector('.nav-btn[data-nav="home"]');
      if (homeNav) homeNav.classList.add("active");
    }
  }

  window.switchTaskTab = function (evt, panelId) {
    const container = evt.currentTarget.closest(".content-card");
    if (!container) return;
    container.querySelectorAll(".task-tab-btn").forEach(b => b.classList.remove("active"));
    container.querySelectorAll(".task-tab-panel").forEach(p => p.classList.remove("active"));
    evt.currentTarget.classList.add("active");
    const target = container.querySelector("#" + panelId);
    if (target) target.classList.add("active");
  };

  window.openLightbox = function (imgSrc, caption) {
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const title = document.getElementById("lightbox-title");
    if (!modal || !img) return;
    img.src = imgSrc;
    if (title) title.textContent = caption || "Hình ảnh minh họa";
    modal.classList.add("open");
  };

  window.closeLightbox = function () {
    const modal = document.getElementById("lightbox-modal");
    if (modal) modal.classList.remove("open");
  };

  window.openPdfModal = function (pdfSrc, titleText) {
    const modal = document.getElementById("pdf-modal");
    const frame = document.getElementById("pdf-modal-frame");
    const title = document.getElementById("pdf-modal-title");
    const dlLink = document.getElementById("pdf-modal-download");
    if (!modal || !frame) return;
    frame.src = pdfSrc;
    if (title) title.textContent = titleText || "Xem báo cáo PDF";
    if (dlLink) dlLink.href = pdfSrc;
    modal.classList.add("open");
  };

  window.closePdfModal = function () {
    const modal = document.getElementById("pdf-modal");
    const frame = document.getElementById("pdf-modal-frame");
    if (modal) modal.classList.remove("open");
    if (frame) frame.src = "";
  };

  window.toggleMobileMenu = function () {
    const navLinks = document.getElementById("main-nav-links");
    if (navLinks) navLinks.classList.toggle("mobile-open");
  };

  // ==================== REFLECTION VIDEO & PHOTO SLOTS ====================
  window.handleIntroVideoSelect = function (evt) {
    const file = evt.target.files && evt.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const frame = document.querySelector("#view-reflection #intro-video-frame");
    const video = document.querySelector("#view-reflection #intro-video-player");
    const changeBar = document.querySelector("#view-reflection #intro-video-change-bar");
    if (frame && video) {
      video.src = url;
      frame.classList.add("has-video");
      if (changeBar) changeBar.classList.add("visible");
    }
  };

  window.triggerPhotoSlot = function (slotKey) {
    const input = document.querySelector("#view-reflection #ref-input-" + slotKey);
    if (input) input.click();
  };

  window.handlePhotoSlotSelect = function (evt, slotKey) {
    const file = evt.target.files && evt.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const dataUrl = e.target.result;
      // Apply to both interactive Reflection view and Print container
      document.querySelectorAll("#ref-slot-" + slotKey).forEach(card => {
        card.classList.add("has-photo");
        const img = card.querySelector("img");
        if (img) img.src = dataUrl;
      });
    };
    reader.readAsDataURL(file);
  };

  // ==================== LOOPING BACKGROUND MUSIC CONTROLLER ====================
  let bgmUserPaused = false;

  function syncBgmUi(isPlaying) {
    const btn = document.getElementById("bgm-toggle-btn");
    const status = document.getElementById("bgm-status-text");
    if (btn) btn.textContent = isPlaying ? "⏸" : "▶";
    if (status) status.textContent = isPlaying ? "🔁 Đang phát lặp lại" : "🔁 Nhấn ▶ để phát nhạc";
  }

  function tryStartBgm() {
    const audio = document.getElementById("bgm-audio");
    if (!audio || bgmUserPaused) return;
    audio.loop = true;
    audio.volume = 0.45;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        syncBgmUi(true);
      }).catch(() => {
        syncBgmUi(false);
      });
    }
  }

  window.toggleBgmAudio = function () {
    const audio = document.getElementById("bgm-audio");
    if (!audio) return;
    audio.loop = true;
    if (audio.paused) {
      bgmUserPaused = false;
      audio.volume = 0.45;
      audio.play().then(() => syncBgmUi(true)).catch(() => syncBgmUi(false));
    } else {
      bgmUserPaused = true;
      audio.pause();
      syncBgmUi(false);
    }
  };

  window.handleCustomBgmSelect = function (evt) {
    const file = evt.target.files && evt.target.files[0];
    if (!file) return;
    const audio = document.getElementById("bgm-audio");
    const title = document.getElementById("bgm-track-title");
    if (!audio) return;
    audio.src = URL.createObjectURL(file);
    audio.loop = true;
    bgmUserPaused = false;
    if (title) {
      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      title.textContent = "🎵 " + (cleanName.length > 22 ? cleanName.slice(0, 22) + "…" : cleanName);
    }
    audio.play().then(() => syncBgmUi(true)).catch(() => syncBgmUi(false));
  };

  // Auto-unlock looping music on first interaction if browser blocks initial autoplay
  ["click", "keydown", "touchstart"].forEach(evtName => {
    document.addEventListener(evtName, function unlockOnce(e) {
      if (e.target && e.target.closest && e.target.closest("#bgm-player-pill")) return;
      const audio = document.getElementById("bgm-audio");
      if (audio && audio.paused && !bgmUserPaused) {
        tryStartBgm();
      }
      document.removeEventListener(evtName, unlockOnce);
    }, { once: false });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      window.closeLightbox();
      window.closePdfModal();
    }
  });

  window.addEventListener("hashchange", function () {
    applyRoute(window.location.hash);
  });

  document.addEventListener("DOMContentLoaded", function () {
    initGridsAndViews();
    applyRoute(window.location.hash);
    tryStartBgm();
  });
})();
