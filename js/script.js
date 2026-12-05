/**
 * SEASONS Floral Atelier - Core Functionality & GSAP Animations
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 0. Shared scroll lock
  // ==========================================================================
  const scrollLockOwners = new Set();

  function updateScrollLock() {
    document.body.classList.toggle('is-locked', scrollLockOwners.size > 0);
  }

  function lockScroll(owner) {
    scrollLockOwners.add(owner);
    updateScrollLock();
  }

  function unlockScroll(owner) {
    scrollLockOwners.delete(owner);
    updateScrollLock();
  }

  // ==========================================================================
  // 1. Toast Notification
  // ==========================================================================
  const toast = document.querySelector('.js-toast');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('toast--active');
    setTimeout(() => {
      toast.classList.remove('toast--active');
    }, 2800);
  }

  // ==========================================================================
  // 2. Order Choice Modal (Telegram / Form Lead)
  // ==========================================================================
  const orderChoiceModal = document.querySelector('.js-order-choice');
  const closeOrderChoiceBtns = document.querySelectorAll('.js-close-order-choice');
  const openOrderChoiceBtns = document.querySelectorAll('.js-open-order-choice');
  const orderScrollBtn = document.querySelector('.js-order-choice-scroll');

  function openOrderChoice() {
    closeMobileNav();
    closeModal();
    if (orderChoiceModal) {
      orderChoiceModal.classList.add('order-choice--active');
      orderChoiceModal.setAttribute('aria-hidden', 'false');
      lockScroll('order-choice');
    }
  }

  function closeOrderChoice() {
    if (orderChoiceModal) {
      orderChoiceModal.classList.remove('order-choice--active');
      orderChoiceModal.setAttribute('aria-hidden', 'true');
      unlockScroll('order-choice');
    }
  }

  openOrderChoiceBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openOrderChoice();
    });
  });

  closeOrderChoiceBtns.forEach(btn => {
    btn.addEventListener('click', closeOrderChoice);
  });

  if (orderScrollBtn) {
    orderScrollBtn.addEventListener('click', () => {
      closeOrderChoice();
      const feedbackSection = document.getElementById('order');
      if (feedbackSection) {
        feedbackSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const nameInput = feedbackSection.querySelector('#order-name') || feedbackSection.querySelector('input');
        if (nameInput) {
          setTimeout(() => nameInput.focus(), 650);
        }
      }
    });
  }

  // ==========================================================================
  // 3. Mobile Navigation Drawer
  // ==========================================================================
  const mobileNav = document.querySelector('.js-mobile-nav');
  const burgerBtn = document.querySelector('.js-burger');
  const closeNavBtns = document.querySelectorAll('.js-close-mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.js-mobile-nav-link');

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.add('mobile-nav--active');
    mobileNav.setAttribute('aria-hidden', 'false');
    if (burgerBtn) {
      burgerBtn.classList.add('header__burger--active');
      burgerBtn.setAttribute('aria-expanded', 'true');
      burgerBtn.setAttribute('aria-label', 'Закрыть меню');
    }
    lockScroll('mobile-nav');
  }

  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('mobile-nav--active');
    mobileNav.setAttribute('aria-hidden', 'true');
    if (burgerBtn) {
      burgerBtn.classList.remove('header__burger--active');
      burgerBtn.setAttribute('aria-expanded', 'false');
      burgerBtn.setAttribute('aria-label', 'Открыть меню');
    }
    unlockScroll('mobile-nav');
  }

  if (burgerBtn) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = mobileNav && mobileNav.classList.contains('mobile-nav--active');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  closeNavBtns.forEach(b => b.addEventListener('click', closeMobileNav));

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => closeMobileNav());
  });

  const desktopQuery = window.matchMedia('(min-width: 901px)');
  const handleDesktopChange = (e) => {
    if (e.matches) closeMobileNav();
  };

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', handleDesktopChange);
  } else if (typeof desktopQuery.addListener === 'function') {
    desktopQuery.addListener(handleDesktopChange);
  }

  // ==========================================================================
  // 4. Consultation Callback Modal
  // ==========================================================================
  const modal = document.querySelector('.js-modal');
  const openModalBtns = document.querySelectorAll('.js-open-callback');
  const closeModalBtns = document.querySelectorAll('.js-close-modal');
  const orderForms = document.querySelectorAll('.js-order-form');

  function openModal() {
    closeMobileNav();
    closeOrderChoice();
    if (modal) {
      modal.classList.add('modal--active');
      modal.setAttribute('aria-hidden', 'false');
      lockScroll('modal');
    }
  }

  function closeModal() {
    if (modal) {
      modal.classList.remove('modal--active');
      modal.setAttribute('aria-hidden', 'true');
      unlockScroll('modal');
    }
  }

  openModalBtns.forEach(b => b.addEventListener('click', openModal));
  closeModalBtns.forEach(b => b.addEventListener('click', closeModal));

  const phoneInputs = document.querySelectorAll('.js-order-form input[type="tel"]');
  const PHONE_TEMPLATE = '+7 (999) 123-45-67';

  function updatePhoneGhost(input) {
    const wrap = input.closest('.form-input-wrap');
    if (!wrap) return;
    const typedEl = wrap.querySelector('.form-input-ghost__typed');
    const hintEl = wrap.querySelector('.form-input-ghost__hint');
    if (!typedEl || !hintEl) return;

    const val = input.value;
    typedEl.textContent = val;
    hintEl.textContent = val.length < PHONE_TEMPLATE.length ? PHONE_TEMPLATE.slice(val.length) : '';
  }

  function formatRuPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, '');
    if (!digits) return '+7 ';

    if (digits[0] === '8' || digits[0] === '7') {
      digits = digits.slice(1);
    }

    digits = digits.slice(0, 10);

    let formatted = '+7 ';
    if (digits.length > 0) {
      formatted += '(' + digits.slice(0, 3);
    }
    if (digits.length >= 4) {
      formatted += ') ' + digits.slice(3, 6);
    }
    if (digits.length >= 7) {
      formatted += '-' + digits.slice(6, 8);
    }
    if (digits.length >= 9) {
      formatted += '-' + digits.slice(8, 10);
    }
    return formatted;
  }

  phoneInputs.forEach(input => {
    if (!input.value.startsWith('+7 ')) {
      input.value = '+7 ';
    }
    updatePhoneGhost(input);

    input.addEventListener('focus', () => {
      if (!input.value.startsWith('+7 ')) {
        input.value = '+7 ';
      }
      updatePhoneGhost(input);
      requestAnimationFrame(() => {
        if (input.selectionStart < 3) {
          input.setSelectionRange(input.value.length, input.value.length);
        }
      });
    });

    input.addEventListener('keydown', (e) => {
      if ((e.key === 'Backspace' && input.selectionStart <= 3 && input.selectionEnd <= 3) ||
          (e.key === 'Delete' && input.selectionStart < 3)) {
        e.preventDefault();
      }
    });

    input.addEventListener('input', () => {
      input.setCustomValidity('');
      input.value = formatRuPhone(input.value);
      updatePhoneGhost(input);
    });
  });

  orderForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const phoneInput = form.querySelector('input[type="tel"]');
      if (phoneInput) {
        const digits = phoneInput.value.replace(/\D/g, '');
        if (digits.length < 11) {
          phoneInput.setCustomValidity('Введите полный номер телефона');
          phoneInput.reportValidity();
          return;
        }
      }
      closeModal();
      showToast('Заявка принята! Флорист SEASONS свяжется с вами');
      form.reset();
      if (phoneInput) updatePhoneGhost(phoneInput);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeOrderChoice();
      closeModal();
      closeMobileNav();
    }
  });

  // ==========================================================================
  // 5. Catalog Filter Tabs, Triggers & Pagination
  // ==========================================================================
  const tabs = document.querySelectorAll('.js-tab');
  const products = Array.from(document.querySelectorAll('.js-product-item'));
  const moreBtn = document.querySelector('.js-catalog-more');

  const filterBar = document.querySelector('.js-filterbar');
  const filterToggle = document.querySelector('.js-filter-toggle');
  const filterList = document.querySelector('.js-filter-list');
  const filterCurrent = document.querySelector('.js-filter-current');
  const filterOptions = document.querySelectorAll('.js-filter-option');

  const STEP = 6;
  let currentLimit = STEP;
  let currentCategory = 'all';

  function setFilterListOpen(open) {
    if (!filterToggle || !filterList) return;
    filterList.hidden = !open;
    filterToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function updateCatalogDisplay() {
    const matchingProducts = products.filter(item => {
      return currentCategory === 'all' || item.dataset.category === currentCategory;
    });

    matchingProducts.forEach((item, index) => {
      if (index < currentLimit) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });

    products.forEach(item => {
      if (currentCategory !== 'all' && item.dataset.category !== currentCategory) {
        item.style.display = 'none';
      }
    });

    if (moreBtn) {
      if (currentLimit >= matchingProducts.length) {
        moreBtn.style.display = 'none';
      } else {
        moreBtn.style.display = 'inline-flex';
      }
    }

    if (window.ScrollTrigger) {
      const htmlEl = document.documentElement;
      const prevBehavior = htmlEl.style.scrollBehavior;
      htmlEl.style.scrollBehavior = 'auto';
      ScrollTrigger.refresh();
      htmlEl.style.scrollBehavior = prevBehavior;
    }
  }

  function filterCatalog(category) {
    currentCategory = category;
    currentLimit = STEP;

    tabs.forEach(tab => {
      if (tab.dataset.category === category) {
        tab.classList.add('catalog__tab--active');
      } else {
        tab.classList.remove('catalog__tab--active');
      }
    });

    filterOptions.forEach(opt => {
      const selected = opt.dataset.category === category;
      opt.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected && filterCurrent) filterCurrent.textContent = opt.textContent.trim();
    });

    updateCatalogDisplay();
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      currentLimit += STEP;
      updateCatalogDisplay();
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterCatalog(tab.dataset.category);
    });
  });

  if (filterToggle) {
    filterToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setFilterListOpen(filterList.hidden);
    });
  }

  filterOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      filterCatalog(opt.dataset.category);
      setFilterListOpen(false);

      if (filterBar) {
        const header = document.getElementById('header');
        const offset = (header ? header.offsetHeight : 0) + filterBar.offsetHeight;
        const grid = document.querySelector('.js-catalog-grid');
        if (grid) {
          const y = grid.getBoundingClientRect().top + window.scrollY - offset - 8;
          if (window.scrollY > y) window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (filterBar && !filterBar.contains(e.target)) setFilterListOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setFilterListOpen(false);
  });

  const headerEl = document.getElementById('header');
  function syncHeaderHeight() {
    if (headerEl) {
      document.documentElement.style.setProperty('--header-h', headerEl.offsetHeight + 'px');
    }
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);

  document.querySelectorAll('.js-filter-trigger').forEach(card => {
    card.addEventListener('click', () => {
      const targetCat = card.dataset.targetCategory;
      const catalogSection = document.getElementById('catalog');
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          filterCatalog(targetCat);
        }, 400);
      }
    });
  });

  // ==========================================================================
  // 6. Preloader
  // ==========================================================================
  let playHeroIntro = () => {};

  function initPreloader(done) {
    const el = document.getElementById('preloader');
    if (!el) { done(); return; }

    document.body.classList.add('is-preloading');

    let finished = false;
    const hide = () => {
      if (finished) return;
      finished = true;
      el.classList.add('preloader--hidden');
      document.body.classList.remove('is-preloading');
      done();
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 900);
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = reduced ? 100 : 1500;

    if (document.readyState === 'complete') {
      setTimeout(hide, delay);
    } else {
      window.addEventListener('load', () => { setTimeout(hide, delay); });
      setTimeout(hide, delay + 2200);
    }
  }

  // ==========================================================================
  // 7. GSAP Smooth Animations
  // ==========================================================================
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      // Prevent CSS `scroll-behavior: smooth` from breaking ScrollTrigger pin measurements on refresh
      let savedScrollBehavior = '';
      ScrollTrigger.addEventListener('refreshInit', () => {
        savedScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
      });
      ScrollTrigger.addEventListener('refresh', () => {
        document.documentElement.style.scrollBehavior = savedScrollBehavior;
      });
    }

    const heroTl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out', duration: 1 } });
    playHeroIntro = () => heroTl.play();

    heroTl.from('.hero__media-wrapper', { opacity: 0, duration: 0.9, ease: 'power2.out' })
          .from('.hero__image-frame', { scale: 1.06, duration: 1.4, ease: 'power3.out' }, '<');

    const tagOnTop = !window.matchMedia('(max-width: 900px)').matches;
    if (tagOnTop) {
      ['.hero__title', '.hero__description', '.hero__actions'].forEach((sel, i) => {
        heroTl.from(
          sel,
          { opacity: 0, y: i === 0 ? 24 : 18, duration: 0.75 },
          i === 0 ? 0.32 : '-=0.55'
        );
      });
    } else {
      ['.hero__title', '.hero__description', '.hero__actions', '.hero__tag'].forEach((sel, i) => {
        heroTl.from(sel, { opacity: 0, y: i === 0 ? 30 : 20 }, i === 0 ? '-=0.5' : '-=0.75');
      });
    }

    if (typeof ScrollTrigger !== 'undefined') {
      // Hero Dive Parallax -> Collections (desktop only)
      const heroDiveMM = gsap.matchMedia();

      heroDiveMM.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        const heroStage = document.getElementById('hero-stage');
        const mediaWrap = document.querySelector('.hero__media-wrapper');
        const imageFrame = document.querySelector('.hero__image-frame');
        const heroImg = document.querySelector('.hero__image');
        const heroContent = document.querySelector('.hero__content');
        const heroCaption = document.querySelector('.hero__caption');
        const tickerEl = document.querySelector('.ticker');
        const scriptWrap = document.querySelector('.hero-stage__script');
        const scriptBrand = document.querySelector('.hero-stage__script-brand');
        const scriptPath = document.querySelector('.hero-stage__script-path');
        const scriptSub = document.querySelector('.hero-stage__script-sub');
        const aboutEl = document.getElementById('about');
        const collectionsEl = document.getElementById('collections');

        if (!heroStage || !mediaWrap || !imageFrame) return;

        function getDiveMetrics() {
          const stageRect = heroStage.getBoundingClientRect();
          const rect = mediaWrap.getBoundingClientRect();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const headerH = headerEl ? headerEl.offsetHeight : 0;
          const relCenterX = (rect.left - stageRect.left) + rect.width / 2;
          const relCenterY = (rect.top - stageRect.top) + rect.height / 2;
          const centerX = vw / 2 - relCenterX;
          const centerY = (vh - headerH) / 2 - relCenterY;
          const targetScale = Math.max(vw / rect.width, vh / rect.height) * 1.06;
          return { centerX, centerY, targetScale };
        }

        const diveTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroStage,
            start: () => `top ${headerEl ? headerEl.offsetHeight : 0}px`,
            end: '+=110%',
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });

        diveTl
          .to(heroContent, {
            x: -60,
            opacity: 0,
            duration: 0.32,
            ease: 'power2.inOut',
            immediateRender: false
          }, 0)
          .to(heroCaption, {
            opacity: 0,
            y: 16,
            duration: 0.22,
            ease: 'power2.out',
            immediateRender: false
          }, 0)
          .to(mediaWrap, {
            x: () => getDiveMetrics().centerX,
            y: () => getDiveMetrics().centerY,
            scale: () => getDiveMetrics().targetScale,
            duration: 0.68,
            ease: 'power2.inOut',
            immediateRender: false
          }, 0.04)
          .to(imageFrame, {
            borderRadius: '0px',
            boxShadow: 'none',
            duration: 0.58,
            ease: 'power2.inOut',
            immediateRender: false
          }, 0.06)
          .to(heroImg, {
            scale: 1.08,
            duration: 0.96,
            ease: 'none',
            immediateRender: false
          }, 0.04)
          .to(mediaWrap, {
            opacity: 0,
            duration: 0.28,
            ease: 'power1.inOut',
            immediateRender: false
          }, 0.72);

        if (tickerEl) {
          diveTl.to(tickerEl, {
            opacity: 0,
            y: 24,
            duration: 0.25,
            ease: 'power2.out',
            immediateRender: false
          }, 0);
        }

        if (scriptWrap && scriptBrand && scriptSub) {
          diveTl
            .to(scriptWrap, {
              opacity: 1,
              duration: 0.16,
              ease: 'power1.out',
              immediateRender: false
            }, 0.18)
            .to(scriptBrand, {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.34,
              ease: 'power2.inOut',
              immediateRender: false
            }, 0.22);

          if (scriptPath) {
            diveTl.to(scriptPath, {
              strokeDashoffset: 0,
              duration: 0.28,
              ease: 'power2.inOut',
              immediateRender: false
            }, 0.34);
          }

          diveTl
            .to(scriptSub, {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.32,
              ease: 'power2.inOut',
              immediateRender: false
            }, 0.42)
            .to(scriptWrap, {
              opacity: 0,
              y: -20,
              duration: 0.24,
              ease: 'power1.in',
              immediateRender: false
            }, 0.76);
        }

        if (aboutEl) {
          const aboutEyebrowLine = aboutEl.querySelector('.about__eyebrow-line');
          const aboutEyebrowText = aboutEl.querySelector('.about__eyebrow-text');
          const aboutTitleLines = aboutEl.querySelectorAll('.about__title-line');
          const aboutTexts = aboutEl.querySelectorAll('.about__text');
          const aboutList = aboutEl.querySelector('.about__list');
          const aboutImg = aboutEl.querySelector('.about__img');
          const mainEl = document.querySelector('.page__main');
          const flowSvg = document.querySelector('.page-flow-line');
          const flowPath = document.querySelector('.page-flow-line__path');
          const orderEl = document.getElementById('order');
          const careEl = document.getElementById('care');
          const catalogEl = document.getElementById('catalog');
          const deliveryEl = document.getElementById('delivery');

          if (aboutEyebrowLine) {
            gsap.from(aboutEyebrowLine, {
              scaleX: 0,
              ease: 'power2.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: aboutEl,
                start: 'top 92%',
                end: 'top 62%',
                scrub: 0.7
              }
            });
          }

          if (aboutEyebrowText) {
            gsap.from(aboutEyebrowText, {
              clipPath: 'inset(0 100% 0 0)',
              opacity: 0,
              ease: 'power2.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: aboutEl,
                start: 'top 90%',
                end: 'top 58%',
                scrub: 0.7
              }
            });
          }

          aboutTitleLines.forEach((line, idx) => {
            gsap.fromTo(line,
              { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 },
              {
                clipPath: 'inset(0 0% 0 0)',
                opacity: 1,
                ease: 'power2.out',
                immediateRender: false,
                scrollTrigger: {
                  trigger: aboutEl,
                  start: () => `top ${88 - idx * 8}%`,
                  end: () => `top ${52 - idx * 8}%`,
                  scrub: 0.8
                }
              }
            );
          });

          if (aboutTexts.length) {
            const allChars = [];
            aboutTexts.forEach(p => {
              if (p.dataset.splitDone) return;
              p.dataset.splitDone = 'true';
              const raw = p.textContent.trim().replace(/\s+/g, ' ');
              p.textContent = '';
              raw.split(' ').forEach((word, wIdx, wordsArr) => {
                const wordSpan = document.createElement('span');
                wordSpan.style.display = 'inline-block';
                wordSpan.style.whiteSpace = 'nowrap';
                for (const ch of word) {
                  const charSpan = document.createElement('span');
                  charSpan.className = 'about__char';
                  charSpan.textContent = ch;
                  wordSpan.appendChild(charSpan);
                  allChars.push(charSpan);
                }
                p.appendChild(wordSpan);
                if (wIdx < wordsArr.length - 1) {
                  p.appendChild(document.createTextNode(' '));
                }
              });
            });

            if (allChars.length) {
              gsap.fromTo(allChars,
                { opacity: 0.08 },
                {
                  opacity: 1,
                  stagger: 0.015,
                  ease: 'none',
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: aboutEl,
                    start: 'top 78%',
                    end: 'top 25%',
                    scrub: 0.7
                  }
                }
              );
            }
          }

          if (aboutList) {
            gsap.from(aboutList, {
              y: 32,
              opacity: 0,
              ease: 'power2.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: aboutList,
                start: 'top 90%',
                end: 'top 58%',
                scrub: 0.7
              }
            });
          }

          if (aboutImg) {
            gsap.fromTo(aboutImg,
              { scale: 1.12, y: -24 },
              {
                scale: 1,
                y: 24,
                ease: 'none',
                immediateRender: false,
                scrollTrigger: {
                  trigger: aboutEl,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true
                }
              }
            );
          }

          const collectionsGrid = collectionsEl ? collectionsEl.querySelector('.collections__grid') : null;
          const collectionCards = collectionsGrid ? gsap.utils.toArray(collectionsGrid.querySelectorAll('.collection-card')) : [];

          if (mainEl && flowSvg && flowPath && orderEl) {
            let flowLen = 0;
            let enterLens = [];
            let anchorLens = [];
            let exitLens = [];
            let stitchMeta = [];
            let gridOrigin = { x: 0, y: 0 };
            const flowProxy = { p: 0 };

            function smoothstep(v) {
              const c = Math.max(0, Math.min(1, v));
              return c * c * (3 - 2 * c);
            }

            function syncFlowAndCards() {
              if (!flowLen) return;
              const drawnLen = flowLen * flowProxy.p;
              flowPath.style.strokeDasharray = flowLen;
              flowPath.style.strokeDashoffset = flowLen - drawnLen;

              collectionCards.forEach((card, idx) => {
                const enterS = enterLens[idx];
                const anchorS = anchorLens[idx];
                const exitS = exitLens[idx];
                if (enterS == null || anchorS == null || exitS == null) return;

                // Card rises slowly and smoothly along the curve, settling right as the thread enters hole 1
                const riseStart = Math.max(0, enterS - 620);
                const riseSpan = Math.max(1, enterS - riseStart);
                const t = smoothstep((drawnLen - riseStart) / riseSpan);

                const startS = Math.min(flowLen, anchorS + 380);
                const curS = startS + (anchorS - startS) * t;
                const pt = flowPath.getPointAtLength(curS);
                gsap.set(card, {
                  x: pt.x - gridOrigin.x,
                  y: pt.y - gridOrigin.y,
                  opacity: Math.min(1, t * 1.1)
                });

                // Front 3-hole stitch stays locked pixel-for-pixel to the thread tip between hole 1 and hole 3
                const meta = stitchMeta[idx];
                if (meta && meta.el) {
                  const stitchT = Math.max(0, Math.min(1, (drawnLen - enterS) / Math.max(1, exitS - enterS)));
                  meta.el.style.strokeDasharray = meta.len;
                  meta.el.style.strokeDashoffset = meta.len * (1 - stitchT);
                }
              });
            }

            function getStaircaseLayout() {
              const xPattern = [0.18, 0.50, 0.82, 0.50];
              const yOffsets = [];
              let curY = 130;
              collectionCards.forEach((_, idx) => {
                if (idx > 0) {
                  const prevX = xPattern[(idx - 1) % 4];
                  const curX = xPattern[idx % 4];
                  if (curX === 0.50 && idx >= 3) curY += 410;
                  else if (prevX === 0.50 && curX === 0.18) curY += 330;
                  else curY += 310;
                }
                yOffsets.push(curY);
              });
              return {
                xPattern,
                yOffsets,
                gridHeight: yOffsets.length ? yOffsets[yOffsets.length - 1] + 660 : 0
              };
            }

            function buildFlowPath() {
              const layout = getStaircaseLayout();
              if (collectionsGrid && layout.gridHeight > 0) {
                collectionsGrid.style.height = layout.gridHeight + 'px';
              }

              flowSvg.style.height = '0px';
              const mainRect = mainEl.getBoundingClientRect();
              const w = mainEl.scrollWidth;
              const h = mainEl.scrollHeight;
              flowSvg.style.width = w + 'px';
              flowSvg.style.height = h + 'px';
              flowSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);

              const relRect = (el) => {
                const r = el.getBoundingClientRect();
                return {
                  left: r.left - mainRect.left,
                  top: r.top - mainRect.top,
                  width: r.width,
                  height: r.height
                };
              };

              const aboutR = relRect(aboutEl);
              const colR = collectionsEl ? relRect(collectionsEl) : null;
              const gridR = collectionsGrid ? relRect(collectionsGrid) : null;
              const catR = catalogEl ? relRect(catalogEl) : null;
              const careR = careEl ? relRect(careEl) : null;
              const delR = deliveryEl ? relRect(deliveryEl) : null;
              const ordR = relRect(orderEl);

              if (gridR) {
                gridOrigin = { x: gridR.left, y: gridR.top };
              }

              stitchMeta = collectionCards.map((card) => {
                const el = card.querySelector('.collection-card__stitch-path');
                const len = el && el.getTotalLength ? el.getTotalLength() : 64;
                return { el, len };
              });

              const pts = [
                { x: w * 0.04, y: aboutR.top + 40 },
                { x: w * 0.92, y: aboutR.top + aboutR.height * 0.36 }
              ];

              const enterIndices = [];
              const anchorIndices = [];
              const exitIndices = [];

              if (gridR && collectionCards.length > 0) {
                pts.push({ x: w * 0.06, y: colR.top + 30 });

                const gw = gridR.width;
                const gl = gridR.left;
                const gt = gridR.top;

                const anchors = collectionCards.map((_, idx) => ({
                  x: gl + gw * layout.xPattern[idx % 4],
                  y: gt + layout.yOffsets[idx]
                }));

                anchors.forEach((pt) => {
                  enterIndices.push(pts.length);
                  pts.push({ x: pt.x - 24, y: pt.y });
                  anchorIndices.push(pts.length);
                  pts.push(pt);
                  exitIndices.push(pts.length);
                  pts.push({ x: pt.x + 24, y: pt.y });
                });

                pts.push({ x: w * 0.84, y: gt + gridR.height - 20 });
              } else if (colR) {
                pts.push({ x: w * 0.08, y: colR.top + 40 });
                pts.push({ x: w * 0.92, y: colR.top + colR.height * 0.55 });
              }

              if (catR) {
                pts.push({ x: w * 0.06, y: catR.top + 90 });
                pts.push({ x: w * 0.94, y: catR.top + catR.height * 0.5 });
              }
              if (careR) {
                pts.push({ x: w * 0.06, y: careR.top + 40 });
                pts.push({ x: w * 0.94, y: careR.top + careR.height * 0.65 });
              }
              if (delR) {
                pts.push({ x: w * 0.08, y: delR.top + 60 });
              }

              pts.push({ x: ordR.left + ordR.width * 0.5, y: ordR.top + ordR.height * 0.5 });

              // Catmull-Rom spline converted to smooth cubic Beziers passing through every point
              enterLens = [];
              anchorLens = [];
              exitLens = [];
              let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
              const tension = 0.5;

              for (let i = 0; i < pts.length - 1; i++) {
                const p0 = pts[Math.max(0, i - 1)];
                const p1 = pts[i];
                const p2 = pts[i + 1];
                const p3 = pts[Math.min(pts.length - 1, i + 2)];

                const cp1x = p1.x + ((p2.x - p0.x) / 6) * (tension * 2);
                const cp1y = p1.y + ((p2.y - p0.y) / 6) * (tension * 2);
                const cp2x = p2.x - ((p3.x - p1.x) / 6) * (tension * 2);
                const cp2y = p2.y - ((p3.y - p1.y) / 6) * (tension * 2);

                d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;

                const eIdx = enterIndices.indexOf(i + 1);
                if (eIdx !== -1) {
                  flowPath.setAttribute('d', d);
                  enterLens[eIdx] = flowPath.getTotalLength();
                }

                const aIdx = anchorIndices.indexOf(i + 1);
                if (aIdx !== -1) {
                  flowPath.setAttribute('d', d);
                  anchorLens[aIdx] = flowPath.getTotalLength();
                }

                const xIdx = exitIndices.indexOf(i + 1);
                if (xIdx !== -1) {
                  flowPath.setAttribute('d', d);
                  exitLens[xIdx] = flowPath.getTotalLength();
                }
              }

              flowPath.setAttribute('d', d);
              flowLen = flowPath.getTotalLength();
              syncFlowAndCards();
              return flowLen;
            }

            buildFlowPath();
            ScrollTrigger.addEventListener('refresh', buildFlowPath);

            gsap.to(flowProxy, {
              p: 1,
              ease: 'none',
              onUpdate: syncFlowAndCards,
              scrollTrigger: {
                trigger: aboutEl,
                start: 'top 85%',
                endTrigger: orderEl,
                end: 'center center',
                scrub: 1.6,
                invalidateOnRefresh: true
              }
            });
          }
        }

        if (collectionsEl) {
          const collectionsHead = collectionsEl.querySelector('.section-head');

          if (collectionsHead) {
            gsap.from(collectionsHead, {
              y: 36,
              opacity: 0,
              ease: 'power2.out',
              immediateRender: false,
              scrollTrigger: {
                trigger: collectionsEl,
                start: 'top 90%',
                end: 'top 58%',
                scrub: 0.8
              }
            });
          }
        }

        return () => {
          if (collectionsGrid) collectionsGrid.style.height = '';
        };
      });

      heroDiveMM.add('(max-width: 900px)', () => {
        gsap.utils.toArray('.collection-card').forEach((card, i) => {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 88%'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            delay: (i % 3) * 0.1
          });
        });
      });

      gsap.utils.toArray('.product-card').forEach((prod, i) => {
        gsap.from(prod, {
          scrollTrigger: {
            trigger: prod,
            start: 'top 90%'
          },
          opacity: 0,
          y: 30,
          duration: 0.7,
          delay: (i % 3) * 0.08
        });
      });

      const careMM = gsap.matchMedia();

      careMM.add('(min-width: 641px)', () => {
        gsap.utils.toArray('.care-step').forEach((step, i) => {
          gsap.from(step, {
            scrollTrigger: {
              trigger: step,
              start: 'top 90%'
            },
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: i * 0.08
          });
        });
      });

      careMM.add('(max-width: 640px) and (prefers-reduced-motion: no-preference)', () => {
        const steps = gsap.utils.toArray('.care-step');
        const grid = document.querySelector('.care__grid');
        const headerEl = document.getElementById('header');
        const STACK_TOP = 18;
        const STACK_STEP = 12;

        const naturalTops = [];
        function measure() {
          steps.forEach(s => { s.style.position = 'relative'; });
          const gridTop = grid.getBoundingClientRect().top + window.scrollY;
          steps.forEach((s, i) => {
            naturalTops[i] = s.getBoundingClientRect().top + window.scrollY - gridTop;
          });
          steps.forEach(s => { s.style.position = ''; });
        }
        measure();
        ScrollTrigger.addEventListener('refreshInit', measure);

        steps.forEach((step, i) => {
          if (i === steps.length - 1) return;

          gsap.fromTo(step,
            { scale: 1 },
            {
              scale: 0.95,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: grid,
                start: () => {
                  const headerH = headerEl ? headerEl.offsetHeight : 0;
                  const slotTop = headerH + STACK_TOP + i * STACK_STEP;
                  return `top+=${naturalTops[i + 1]} ${slotTop + step.offsetHeight}px`;
                },
                end: () => {
                  const headerH = headerEl ? headerEl.offsetHeight : 0;
                  return `top+=${naturalTops[i + 1]} ${headerH + STACK_TOP + (i + 1) * STACK_STEP}px`;
                },
                scrub: 0.3,
                invalidateOnRefresh: true
              }
            }
          );
        });

        return () => ScrollTrigger.removeEventListener('refreshInit', measure);
      });
    }
  }

  // Initial catalog display
  updateCatalogDisplay();

  initPreloader(() => {
    playHeroIntro();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
});