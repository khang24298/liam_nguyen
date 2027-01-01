(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Signature Motion Setpiece: Interactive Live Studio Stage
     ------------------------------------------------------------------------ */
  const stageData = [
    {
      tag: '01 · LOCAL-FIRST AI',
      title: 'Local MCP',
      desc: 'Nối thẳng Gemini, ChatGPT, Claude vào đúng thư mục bạn cho phép để đọc file, dọn máy và chụp màn hình từ xa — 100% Local-first, tiết kiệm token.',
      status: '● ĐANG CHẠY · local-mcp.vietclans.org',
      href: 'https://local-mcp.vietclans.org/',
      cta: 'Khám phá Local MCP',
      logs: [
        'mount /Users/you/Projects (read-write)',
        'gemini-cli -> patch_file(atomic=true) [18ms]',
        'status: 0 cloud upload · token saved 64%'
      ]
    },
    {
      tag: '02 · CSKH & CHỐT ĐƠN 24/7',
      title: 'Support Agent',
      desc: 'Trả lời khách trên Website & Zalo Bot theo đúng tài liệu của shop — hiểu tiếng Việt gõ tắt, khéo xử lý khi khách chê đắt và gọi chủ shop ngay khi cần.',
      status: '● ZALO & WEB · chatbot-agent.vietclans.org',
      href: 'https://chatbot-agent.vietclans.org/',
      cta: 'Xem bot chạy thật',
      logs: [
        'zalo.in: "shop oi giao q7 bn phut?"',
        'rag.kb -> match(shipping_hcm) · fallback ready',
        'handoff: chủ shop tiếp quản trong 1 chạm'
      ]
    },
    {
      tag: '03 · NỀN TẢNG GIA PHẢ SỐ',
      title: 'Viet Clans',
      desc: 'Không gian riêng tư cho từng dòng họ: cây gia phả mượt tới 10.000 người, tự động nhắc giỗ chuẩn Âm lịch, ông bà mở ngay trên điện thoại không cần cài app.',
      status: '● VIETCLANS.ORG · 10.000 THÀNH VIÊN',
      href: 'https://vietclans.org/',
      cta: 'Mở Viet Clans',
      logs: [
        'tree.render(nodes=10000) -> 60fps canvas',
        'lunar.sync -> nhắc giỗ Âm lịch tự động',
        'access: trình duyệt di động, không cần app'
      ]
    }
  ];

  const tabs = Array.from(document.querySelectorAll('.stage-tab'));
  const slides = Array.from(document.querySelectorAll('.stage-slide'));
  const statusEl = document.getElementById('stage-status');
  const tagEl = document.getElementById('stage-tag');
  const titleEl = document.getElementById('stage-title');
  const descEl = document.getElementById('stage-desc');
  const logEl = document.getElementById('stage-log');
  const linkEl = document.getElementById('stage-link');
  const progressEl = document.getElementById('stage-progress-bar');
  const stageEl = document.getElementById('studio-stage');

  let activeIndex = 0;
  let autoTimer = null;
  let isPaused = false;

  const restartProgress = () => {
    if (!progressEl || prefersReducedMotion) return;
    progressEl.classList.remove('is-running');
    void progressEl.offsetWidth;
    if (!isPaused) {
      progressEl.classList.add('is-running');
    }
  };

  const setActiveSlide = (idx) => {
    activeIndex = (idx + stageData.length) % stageData.length;
    const item = stageData[activeIndex];

    tabs.forEach((tab, i) => {
      const active = i === activeIndex;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === activeIndex);
    });

    if (statusEl) statusEl.textContent = item.status;
    if (tagEl) tagEl.textContent = item.tag;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (linkEl) {
      linkEl.href = item.href;
      linkEl.textContent = item.cta + ' ↗';
    }
    if (logEl) {
      logEl.innerHTML = item.logs
        .map((line) => `<span class="stage-log__line"><span class="stage-log__prompt">$</span>${line}</span>`)
        .join('');
    }
    restartProgress();
  };

  const scheduleNext = () => {
    if (prefersReducedMotion || isPaused) return;
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => {
      setActiveSlide(activeIndex + 1);
      scheduleNext();
    }, 6500);
  };

  if (tabs.length) {
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        setActiveSlide(idx);
        scheduleNext();
      });
    });

    if (stageEl && !prefersReducedMotion) {
      stageEl.addEventListener('mouseenter', () => {
        isPaused = true;
        clearTimeout(autoTimer);
        if (progressEl) progressEl.classList.remove('is-running');
      });
      stageEl.addEventListener('mouseleave', () => {
        isPaused = false;
        restartProgress();
        scheduleNext();
      });
    }

    setActiveSlide(0);
    scheduleNext();
  }

  /* ------------------------------------------------------------------------
     2. Calm Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (revealNodes.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealNodes.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      revealNodes.forEach((el) => observer.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     3. Mobile Menu Drawer & Contact Popup Modal
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.classList.toggle('is-open', !expanded);
    });
  }

  const openPopupBtn = document.getElementById('open-contact-popup');
  const closePopupBtn = document.getElementById('close-contact-popup');
  const contactPopup = document.getElementById('contact-popup');

  if (openPopupBtn && closePopupBtn && contactPopup) {
    const openModal = (e) => {
      if (e) e.preventDefault();
      contactPopup.classList.add('active');
    };
    const closeModal = (e) => {
      if (e) e.preventDefault();
      contactPopup.classList.remove('active');
    };

    openPopupBtn.addEventListener('click', openModal);
    closePopupBtn.addEventListener('click', closeModal);
    contactPopup.addEventListener('click', (e) => {
      if (e.target === contactPopup) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
          mobileDrawer.classList.remove('is-open');
          if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }
})();
