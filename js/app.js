// ==================================================================
// ROBOBUILDS.IN: Main Application Controller
// Comprehensive Step-by-Step Instructions & Progress Tracker
// ==================================================================

class RoboForgeApp {
  constructor() {
    this.guides = [];
    this.activeFilterCategory = 'all';
    this.activeFilterLevel = 'all';
    this.activeFilterBoard = 'all';
    this.activeFilterDriver = 'all';
    this.searchQuery = '';
    this.currentGuide = null;
    this.activeStepIndex = 0; // For Step-by-Step Wizard Focus Mode
    this.wizardMode = false;   // false = full list, true = 1-step focus
    this.readingSize = localStorage.getItem('robobuilds_reading_size') || 'large'; // 'normal', 'large', 'xl'
    this.currency = localStorage.getItem('robobuilds_currency') || 'INR';
    
    // Persistent user progress
    this.checkedComponents = JSON.parse(localStorage.getItem('robobuilds_checked_bom') || '{}');
    this.completedSteps = JSON.parse(localStorage.getItem('robobuilds_completed_steps') || '{}');
    this.checkedTasks = JSON.parse(localStorage.getItem('robobuilds_checked_tasks') || '{}');
    
    this.init();
  }

  async init() {
    window.roboApp = this;
    window.app = this;
    this.loadTheme();
    this.initCurrency();
    await this.loadGuides();
    this.initSubmodules();
    this.bindEvents();
    this.renderGuides();
    this.updateStats();

    // Handle initial deep routing (guide, tool, section, or hash)
    this.handleInitialRouting();
  }

  initCurrency() {
    document.querySelectorAll('.currency-pill-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.currency === this.currency);
    });
    this.updateStaticPriceBadges();
  }

  formatPrice(inrValue) {
    if (typeof inrValue === 'string') {
      const match = inrValue.replace(/,/g, '').match(/\d+/);
      inrValue = match ? parseInt(match[0], 10) : 0;
    }
    if (this.currency === 'USD') {
      const usd = Math.round(inrValue / 83);
      return `$${usd}`;
    }
    return `₹${inrValue.toLocaleString('en-IN')}`;
  }

  setCurrency(curr) {
    this.currency = curr;
    localStorage.setItem('robobuilds_currency', curr);
    document.querySelectorAll('.currency-pill-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.currency === curr);
    });
    this.updateStaticPriceBadges();
    this.renderGuides();

    if (window.buildPlanner) {
      window.buildPlanner.setCurrency(curr);
    }

    if (this.currentGuide) {
      const modalBudgetEl = document.getElementById('modal-guide-budget');
      if (modalBudgetEl) {
        modalBudgetEl.textContent = this.formatPrice(this.currentGuide.budget);
      }
    }
  }

  updateStaticPriceBadges() {
    document.querySelectorAll('.card-price-tag').forEach(tag => {
      const inr = parseInt(tag.dataset.inr, 10);
      if (!isNaN(inr)) {
        tag.textContent = this.formatPrice(inr);
      }
    });
    document.querySelectorAll('.config-card-cost').forEach(tag => {
      const inr = parseInt(tag.dataset.inr, 10);
      if (!isNaN(inr)) {
        tag.textContent = this.formatPrice(inr);
      }
    });
  }

  handleInitialRouting() {
    try {
      const url = new URL(window.location.href);
      const guideParam = url.searchParams.get('guide');
      const toolParam = url.searchParams.get('tool');
      const sectionParam = url.searchParams.get('section');

      if (guideParam) {
        this.openGuideModal(guideParam, false);
        return;
      }

      if (toolParam) {
        const toolMap = {
          'planner': 'planner',
          'circuits': 'circuits',
          'learn': 'learn',
          'troubleshooter': 'troubleshoot',
          'troubleshoot': 'troubleshoot'
        };
        if (toolMap[toolParam]) {
          this.switchTab(toolMap[toolParam]);
          return;
        }
      }

      if (sectionParam === 'faq') {
        this.switchTab('learn');
        setTimeout(() => {
          const faqEl = document.getElementById('faq-section');
          if (faqEl) faqEl.scrollIntoView({ behavior: 'smooth' });
        }, 300);
        return;
      }

      // Route to hash tab if present
      const initialTab = window.location.hash.replace('#', '');
      if (['guides', 'planner', 'circuits', 'learn', 'troubleshoot'].includes(initialTab)) {
        this.switchTab(initialTab);
      }
    } catch (e) {
      console.warn('Initial routing error:', e);
    }
  }

  loadTheme() {
    const saved = localStorage.getItem('robobuilds_theme') || 'dark';
    if (saved === 'light') {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }
    this.updateThemeIcon();
  }

  toggleTheme() {
    const isLight = document.documentElement.classList.toggle('light-mode');
    localStorage.setItem('robobuilds_theme', isLight ? 'light' : 'dark');
    this.updateThemeIcon();
  }

  updateThemeIcon() {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    const isLight = document.documentElement.classList.contains('light-mode');
    if (isLight) {
      btn.innerHTML = `
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
      btn.title = "Switch to Dark Theme";
    } else {
      btn.innerHTML = `
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
      btn.title = "Switch to Light Theme";
    }
  }

  async loadGuides() {
    // 1. Bundled guides fallback
    let all = [...(window.DEFAULT_ROBOTICS_GUIDES || [])];

    // 2. Fetch from local backend API if available
    try {
      const res = await fetch('/api/guides');
      if (res.ok) {
        const serverGuides = await res.json();
        if (Array.isArray(serverGuides) && serverGuides.length > 0) {
          all = serverGuides;
        }
      }
    } catch (e) {
      console.log('Using local fallback guide data');
    }

    // 3. Merge with custom guides in localStorage
    try {
      const localCustom = JSON.parse(localStorage.getItem('robobuilds_custom_guides') || '[]');
      localCustom.forEach(customG => {
        const existingIdx = all.findIndex(g => g.id === customG.id);
        if (existingIdx >= 0) {
          all[existingIdx] = customG;
        } else {
          all.unshift(customG);
        }
      });
    } catch (e) {
      console.error(e);
    }

    this.guides = all;
  }

  saveGuide(newGuide) {
    const existingIdx = this.guides.findIndex(g => g.id === newGuide.id);
    if (existingIdx >= 0) {
      this.guides[existingIdx] = newGuide;
    } else {
      this.guides.unshift(newGuide);
    }

    const localCustom = JSON.parse(localStorage.getItem('robobuilds_custom_guides') || '[]');
    const customIdx = localCustom.findIndex(g => g.id === newGuide.id);
    if (customIdx >= 0) {
      localCustom[customIdx] = newGuide;
    } else {
      localCustom.unshift(newGuide);
    }
    localStorage.setItem('robobuilds_custom_guides', JSON.stringify(localCustom));

    this.renderGuides();
    this.updateStats();
  }

  deleteGuide(guideId) {
    if (!confirm('Are you sure you want to delete this guide?')) return;
    this.guides = this.guides.filter(g => g.id !== guideId);
    const localCustom = JSON.parse(localStorage.getItem('robobuilds_custom_guides') || '[]');
    const filtered = localCustom.filter(g => g.id !== guideId);
    localStorage.setItem('robobuilds_custom_guides', JSON.stringify(filtered));

    this.closeGuideModal();
    this.renderGuides();
    this.updateStats();
  }

  initSubmodules() {
    if (window.RobotBuildPlanner) {
      window.buildPlanner = new window.RobotBuildPlanner();
    }
    if (window.CircuitViewer) {
      window.circuitViewer = new window.CircuitViewer();
    }
    if (window.TroubleshooterWizard) {
      window.troubleshooter = new window.TroubleshooterWizard();
    }
    if (window.GuideStudio) {
      this.studio = new window.GuideStudio(this);
    }
  }

  bindEvents() {
    // Aesthetic Navbar Scroll Elevation
    const navCard = document.querySelector('.aesthetic-nav-card');
    if (navCard) {
      const handleScroll = () => {
        if (window.scrollY > 15) {
          navCard.classList.add('scrolled');
        } else {
          navCard.classList.remove('scrolled');
        }
      };
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }

    // Navigation Tabs
    document.querySelectorAll('.nav-tab-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = link.dataset.tab;
        this.switchTab(tab);
      });
    });

    // ₹ INR / $ USD Currency Toggle
    document.querySelectorAll('.currency-pill-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const curr = e.currentTarget.dataset.currency;
        this.setCurrency(curr);
      });
    });

    // Hero Universal Search Bar
    const heroSearchInput = document.getElementById('hero-search-input');
    const heroSearchClearBtn = document.getElementById('hero-search-clear-btn');
    if (heroSearchInput) {
      heroSearchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        if (heroSearchClearBtn) {
          heroSearchClearBtn.classList.toggle('hidden', !this.searchQuery);
        }
        const secondarySearch = document.getElementById('search-guides-input');
        if (secondarySearch && secondarySearch.value !== e.target.value) {
          secondarySearch.value = e.target.value;
        }
        this.renderGuides();
        this.updateFilterResetVisibility();
      });

      heroSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          heroSearchInput.value = '';
          this.searchQuery = '';
          if (heroSearchClearBtn) heroSearchClearBtn.classList.add('hidden');
          this.renderGuides();
          this.updateFilterResetVisibility();
          heroSearchInput.blur();
        }
      });
    }

    if (heroSearchClearBtn && heroSearchInput) {
      heroSearchClearBtn.addEventListener('click', () => {
        heroSearchInput.value = '';
        this.searchQuery = '';
        heroSearchClearBtn.classList.add('hidden');
        this.renderGuides();
        this.updateFilterResetVisibility();
        heroSearchInput.focus();
      });
    }

    // Quick Search Trigger in Navbar & Keyboard Shortcut (⌘K / Ctrl+K)
    const navSearchTrigger = document.getElementById('nav-search-trigger');
    if (navSearchTrigger && heroSearchInput) {
      navSearchTrigger.addEventListener('click', () => {
        heroSearchInput.focus();
        heroSearchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (heroSearchInput) {
          heroSearchInput.focus();
          heroSearchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });

    // Quick Filter Chips (Hero: Arduino, ESP32, Robotic Arm, Autonomous)
    document.querySelectorAll('.quick-filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const type = chip.dataset.chip; // 'arduino', 'esp32', 'robotic-arm', 'autonomous', 'all'
        
        if (type === 'all') {
          this.resetAllFilters();
          document.querySelectorAll('.quick-filter-chip').forEach(c => c.classList.remove('active'));
          return;
        }

        const isCurrentlyActive = chip.classList.contains('active');
        document.querySelectorAll('.quick-filter-chip').forEach(c => c.classList.remove('active'));

        if (isCurrentlyActive) {
          // Toggle off
          this.activeFilterBoard = 'all';
          this.activeFilterCategory = 'all';
          this.searchQuery = '';
          if (heroSearchInput) heroSearchInput.value = '';
        } else {
          chip.classList.add('active');
          if (type === 'arduino') {
            this.activeFilterBoard = 'arduino-uno';
            this.searchQuery = '';
          } else if (type === 'esp32') {
            this.activeFilterBoard = 'esp32';
            this.searchQuery = '';
          } else if (type === 'robotic-arm') {
            this.activeFilterCategory = 'robotic-arms';
            this.activeFilterBoard = 'all';
            this.searchQuery = '';
          } else if (type === 'autonomous') {
            this.activeFilterCategory = 'autonomous-rovers';
            this.activeFilterBoard = 'all';
            this.searchQuery = '';
          }
        }

        this.renderGuides();
        this.updateFilterResetVisibility();

        const dirEl = document.getElementById('project-directory-section');
        if (dirEl) {
          dirEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Difficulty-Driven Filter Tabs (All, Easy, Medium, Hard)
    document.querySelectorAll('.difficulty-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.difficulty-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const diff = btn.dataset.difficulty; // 'all', 'easy', 'medium', 'hard'
        
        if (diff === 'all') {
          this.activeFilterLevel = 'all';
        } else if (diff === 'easy') {
          this.activeFilterLevel = 'easy';
        } else if (diff === 'medium') {
          this.activeFilterLevel = 'medium';
        } else if (diff === 'hard') {
          this.activeFilterLevel = 'hard';
        }

        // Sync difficulty dropdown if present
        const levelSelect = document.getElementById('filter-level-select');
        if (levelSelect) {
          if (diff === 'easy') levelSelect.value = 'beginner';
          else if (diff === 'medium') levelSelect.value = 'intermediate';
          else if (diff === 'hard') levelSelect.value = 'advanced';
          else levelSelect.value = 'all';
        }

        this.renderGuides();
        this.updateFilterResetVisibility();
      });
    });

    // Quick Diagnostics Accordion Toggle (Section 5)
    document.querySelectorAll('.diag-accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.closest('.diag-accordion-item');
        if (!item) return;
        const body = item.querySelector('.diag-accordion-body');
        const chevron = header.querySelector('.diag-chevron');
        if (body) {
          const isHidden = body.classList.contains('hidden');
          body.classList.toggle('hidden');
          if (chevron) {
            chevron.textContent = isHidden ? '▴' : '▾';
          }
        }
      });
    });

    // Theme toggle
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Secondary Search input
    const searchInput = document.getElementById('search-guides-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        if (heroSearchInput && heroSearchInput.value !== e.target.value) {
          heroSearchInput.value = e.target.value;
        }
        this.renderGuides();
        this.updateFilterResetVisibility();
      });
    }

    // Category filter pills
    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.activeFilterCategory = pill.dataset.category;
        this.renderGuides();
        this.updateFilterResetVisibility();
      });
    });

    // Difficulty select filter
    const levelSelect = document.getElementById('filter-level-select');
    if (levelSelect) {
      levelSelect.addEventListener('change', (e) => {
        this.activeFilterLevel = e.target.value;
        this.renderGuides();
        this.updateFilterResetVisibility();
      });
    }

    // Microcontroller Board filter dropdown
    const boardSelect = document.getElementById('filter-board-select');
    if (boardSelect) {
      boardSelect.addEventListener('change', (e) => {
        this.activeFilterBoard = e.target.value;
        this.renderGuides();
        this.updateFilterResetVisibility();
      });
    }

    // Motor Driver filter dropdown
    const driverSelect = document.getElementById('filter-driver-select');
    if (driverSelect) {
      driverSelect.addEventListener('change', (e) => {
        this.activeFilterDriver = e.target.value;
        this.renderGuides();
        this.updateFilterResetVisibility();
      });
    }

    // Reset all filters button
    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.resetAllFilters();
      });
    }

    // Modal close button
    const modalCloseBtn = document.getElementById('close-guide-modal-btn');
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', () => this.closeGuideModal());
    }

    // Close on backdrop click
    const modal = document.getElementById('guide-detail-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.closeGuideModal();
      });
    }

    // Schematic Inspector Close button
    const inspectorCloseBtn = document.getElementById('close-inspector-btn');
    if (inspectorCloseBtn) {
      inspectorCloseBtn.addEventListener('click', () => this.closeSchematicInspector());
    }

    // Schematic Inspector Backdrop Click
    const inspectorModal = document.getElementById('schematic-inspector-modal');
    if (inspectorModal) {
      inspectorModal.addEventListener('click', (e) => {
        if (e.target === inspectorModal) this.closeSchematicInspector();
      });
    }

    // Schematic Inspector Zoom Controls
    const zoomInBtn = document.getElementById('inspector-zoom-in-btn');
    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => this.adjustInspectorZoom(0.25));
    }
    const zoomOutBtn = document.getElementById('inspector-zoom-out-btn');
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => this.adjustInspectorZoom(-0.25));
    }
    const zoomResetBtn = document.getElementById('inspector-zoom-reset-btn');
    if (zoomResetBtn) {
      zoomResetBtn.addEventListener('click', () => this.setInspectorZoom(1.0));
    }

    // ESC key closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const inspector = document.getElementById('schematic-inspector-modal');
        if (inspector && !inspector.classList.contains('hidden')) {
          this.closeSchematicInspector();
          return;
        }
        this.closeGuideModal();
        if (this.studio) this.studio.closeModal();
      }
    });

    window.addEventListener('hashchange', () => {
      const tab = window.location.hash.replace('#', '');
      if (['guides', 'planner', 'circuits', 'learn', 'troubleshoot'].includes(tab)) {
        this.switchTab(tab, false);
      }
    });

    window.addEventListener('popstate', () => {
      try {
        const url = new URL(window.location.href);
        const guideParam = url.searchParams.get('guide');
        if (guideParam) {
          this.openGuideModal(guideParam, false);
        } else if (this.currentGuide) {
          this.closeGuideModal(false);
        }
      } catch (e) {}
    });
  }

  switchTab(tabName, updateHash = true) {
    document.querySelectorAll('.nav-tab-link').forEach(link => {
      link.classList.toggle('active', link.dataset.tab === tabName);
    });

    document.querySelectorAll('.app-view-section').forEach(section => {
      section.classList.toggle('hidden', section.id !== `view-${tabName}`);
    });

    if (updateHash && window.location.hash !== `#${tabName}`) {
      history.pushState(null, '', `#${tabName}`);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetAllFilters() {
    this.activeFilterCategory = 'all';
    this.activeFilterLevel = 'all';
    this.activeFilterBoard = 'all';
    this.activeFilterDriver = 'all';
    this.searchQuery = '';

    const searchInput = document.getElementById('search-guides-input');
    if (searchInput) searchInput.value = '';

    const boardSelect = document.getElementById('filter-board-select');
    if (boardSelect) boardSelect.value = 'all';

    const driverSelect = document.getElementById('filter-driver-select');
    if (driverSelect) driverSelect.value = 'all';

    const levelSelect = document.getElementById('filter-level-select');
    if (levelSelect) levelSelect.value = 'all';

    document.querySelectorAll('.filter-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.category === 'all');
    });

    this.renderGuides();
    this.updateFilterResetVisibility();
  }

  updateFilterResetVisibility() {
    const resetBtn = document.getElementById('reset-filters-btn');
    if (!resetBtn) return;
    const isFiltered = (
      this.activeFilterCategory !== 'all' ||
      this.activeFilterLevel !== 'all' ||
      this.activeFilterBoard !== 'all' ||
      this.activeFilterDriver !== 'all' ||
      this.searchQuery !== ''
    );
    resetBtn.classList.toggle('hidden', !isFiltered);
  }

  getFilteredGuides() {
    return this.guides.filter(g => {
      // 1. Category Filter
      if (this.activeFilterCategory !== 'all') {
        const cleanCat = (g.category || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const cleanFilter = (this.activeFilterCategory || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        if (!cleanCat.includes(cleanFilter) && !cleanFilter.includes(cleanCat)) return false;
      }

      // 2. Difficulty Level Filter
      if (this.activeFilterLevel !== 'all') {
        const lvl = (g.level || '').toLowerCase();
        const target = this.activeFilterLevel.toLowerCase();
        let match = false;
        if (target === 'easy' || target === 'beginner') {
          match = lvl.includes('beginner') || lvl.includes('easy');
        } else if (target === 'medium' || target === 'intermediate') {
          match = lvl.includes('intermediate') || lvl.includes('medium');
        } else if (target === 'hard' || target === 'advanced') {
          match = lvl.includes('advanced') || lvl.includes('hard');
        } else {
          match = lvl.includes(target);
        }
        if (!match) return false;
      }

      // 3. Microcontroller Board Filter
      if (this.activeFilterBoard !== 'all') {
        const b = this.activeFilterBoard.toLowerCase();
        const compatBoards = Array.isArray(g.compatibleBoards) ? g.compatibleBoards.map(x => x.toLowerCase()) : [];
        const boardStr = (g.board || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const targetClean = b.replace(/[^a-z0-9]/g, '');
        const isRef = boardStr.includes('allboards');
        const matchBoard = compatBoards.includes(b) || boardStr.includes(targetClean) || isRef;
        if (!matchBoard) return false;
      }

      // 4. Motor Driver Filter
      if (this.activeFilterDriver !== 'all') {
        const d = this.activeFilterDriver.toLowerCase();
        const compatDrivers = Array.isArray(g.compatibleDrivers) ? g.compatibleDrivers.map(x => x.toLowerCase()) : [];
        const driverStr = (g.driver || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const targetClean = d.replace(/[^a-z0-9]/g, '');
        const isRef = driverStr.includes('alldrivers');
        const matchDriver = compatDrivers.includes(d) || driverStr.includes(targetClean) || isRef;
        if (!matchDriver) return false;
      }

      // 5. Free Text Search Query
      if (this.searchQuery) {
        const hay = `${g.title} ${g.shortDescription} ${g.category} ${g.board || ''} ${g.driver || ''} ${(g.tags || []).join(' ')} ${(g.components || []).map(c => c.name).join(' ')}`.toLowerCase();
        if (!hay.includes(this.searchQuery)) return false;
      }
      return true;
    });
  }

  renderGuides() {
    const container = document.getElementById('guides-grid-container');
    if (!container) return;

    const filtered = this.getFilteredGuides();

    // Update count indicator
    const countLabel = document.getElementById('guides-count-label');
    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${this.guides.length} guides`;
    }
    this.updateFilterResetVisibility();

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="col-span-full text-center py-16 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div class="text-4xl mb-3">🤖🔍</div>
          <h3 class="text-lg font-bold text-slate-900 mb-1">No matching robotics guides found</h3>
          <p class="text-sm text-slate-500 mb-4">Try clearing your filters or search keywords.</p>
          <div class="flex items-center justify-center gap-3">
            <button class="btn btn-secondary text-xs" onclick="window.roboApp ? window.roboApp.resetAllFilters() : location.reload()">Reset All Filters</button>
            <button class="btn btn-primary text-xs open-studio-btn">+ Create This Custom Guide</button>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(guide => {
      let levelBadgeClass = 'badge-cyan';
      if (guide.level.toLowerCase().includes('intermediate') || guide.level.toLowerCase().includes('medium')) levelBadgeClass = 'badge-warning';
      if (guide.level.toLowerCase().includes('advanced') || guide.level.toLowerCase().includes('hard')) levelBadgeClass = 'badge-danger';

      const stepsCount = (guide.steps || []).length;
      let completedInGuide = 0;
      for (let s = 1; s <= stepsCount; s++) {
        if (this.completedSteps[`${guide.id}-step-${s}`]) completedInGuide++;
      }
      const percentDone = stepsCount > 0 ? Math.round((completedInGuide / stepsCount) * 100) : 0;
      const formattedPrice = this.formatPrice(guide.budget);

      return `
        <article class="guide-card p-6 flex flex-col justify-between" data-id="${guide.id}">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="badge badge-outline text-xs">${guide.category}</span>
              <span class="badge ${levelBadgeClass} text-xs">${guide.level}</span>
            </div>

            <!-- Microcontroller & Motor Driver Badges -->
            <div class="flex flex-wrap items-center gap-1.5 mb-3 font-mono text-[11px]">
              <span class="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700">
                ${guide.board || 'Arduino Uno'}
              </span>
              <span class="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700">
                ${guide.driver || 'L298N'}
              </span>
            </div>
            
            <h3 class="guide-card-title">${guide.title}</h3>
            <p class="guide-card-desc">${guide.shortDescription}</p>
            
            <div class="flex flex-wrap gap-1.5 mb-4">
              ${(guide.tags || []).slice(0, 4).map(t => `<span class="text-[11px] px-1.5 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-600 font-mono">#${t}</span>`).join('')}
            </div>
          </div>

          <div>
            <!-- Progress indicator on card -->
            <div class="mb-3">
              <div class="flex items-center justify-between text-[11px] font-mono text-slate-500 mb-1.5">
                <span>${stepsCount} Phased Steps</span>
                <span class="${percentDone === 100 ? 'text-emerald-600 font-semibold' : 'text-slate-500'}">${percentDone}% Done</span>
              </div>
              <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div class="bg-blue-600 h-1.5 rounded-full transition-all duration-300" style="width: ${percentDone}%"></div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2 py-2.5 border-y border-slate-100 text-xs mb-4 font-mono">
              <div><span class="text-slate-400 block text-[10px]">EST. TIME</span> <span class="font-medium text-slate-800">${guide.time}</span></div>
              <div><span class="text-slate-400 block text-[10px]">EST. BUDGET</span> <span class="font-bold text-blue-600 text-sm">${formattedPrice}</span></div>
            </div>

            <div class="flex items-center gap-2">
              <button class="btn btn-secondary hover:border-blue-500 hover:text-blue-600 flex-1 text-xs font-semibold view-guide-btn" data-id="${guide.id}">
                Inspect Blueprint &rarr;
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Click handlers
    container.querySelectorAll('.view-guide-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openGuideModal(btn.dataset.id);
      });
    });

    container.querySelectorAll('.guide-card').forEach(card => {
      card.addEventListener('click', () => {
        this.openGuideModal(card.dataset.id);
      });
    });
  }

  openGuideModal(guideId, pushState = true) {
    const guide = this.guides.find(g => g.id === guideId);
    if (!guide) return;
    this.currentGuide = guide;
    this.activeStepIndex = 0;
    this.wizardMode = false;

    if (pushState) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('guide', guideId);
        window.history.pushState({ guideId }, '', url.toString());
        document.title = `${guide.title} — RoboBuilds (robobuilds.in)`;
      } catch (e) {}
    }

    const modal = document.getElementById('guide-detail-modal');
    const content = document.getElementById('guide-modal-content');
    if (!modal || !content) return;

    let levelBadgeClass = 'badge-cyan';
    if (guide.level.toLowerCase().includes('intermediate')) levelBadgeClass = 'badge-warning';
    if (guide.level.toLowerCase().includes('advanced')) levelBadgeClass = 'badge-danger';

    const steps = guide.steps || [];

    content.innerHTML = `
      <!-- Modal Header -->
      <div class="modal-detail-header pb-6 border-b border-zinc-800">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div class="flex items-center gap-2">
            <span class="badge badge-outline">${guide.category}</span>
            <span class="badge ${levelBadgeClass}">${guide.level}</span>
            <span class="text-xs text-zinc-400 font-mono font-medium">${guide.rating || '4.95'} Rating</span>
          </div>
          <div class="flex items-center gap-2">
            <button class="btn btn-secondary text-xs edit-this-guide-btn" data-id="${guide.id}">
              Edit in Studio
            </button>
            <button class="btn btn-secondary text-xs print-guide-btn">
              Print / PDF
            </button>
          </div>
        </div>

        <h1 class="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">${guide.title}</h1>
        <p class="text-zinc-400 text-sm leading-relaxed mb-4">${guide.summary || guide.shortDescription}</p>

        <!-- Quick Stats Banner -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 font-mono text-xs mb-4">
          <div>
            <span class="text-zinc-500 block text-[11px]">TIME</span>
            <span class="font-medium text-white">${guide.time}</span>
          </div>
          <div>
            <span class="text-zinc-500 block text-[11px]">BUDGET</span>
            <span id="modal-guide-budget" class="font-medium text-white">${this.formatPrice(guide.budget)}</span>
          </div>
          <div>
            <span class="text-zinc-500 block text-[11px]">BOARD</span>
            <span class="font-medium text-cyan-400 truncate block">${guide.board || 'Arduino Uno'}</span>
          </div>
          <div>
            <span class="text-zinc-500 block text-[11px]">DRIVER</span>
            <span class="font-medium text-zinc-300 truncate block">${guide.driver || 'L298N'}</span>
          </div>
          <div>
            <span class="text-zinc-500 block text-[11px]">COMPONENTS</span>
            <span class="font-medium text-white">${(guide.components || []).length} Items</span>
          </div>
          <div>
            <span class="text-zinc-500 block text-[11px]">ASSEMBLY STEPS</span>
            <span class="font-medium text-white">${steps.length} Steps</span>
          </div>
        </div>

        <!-- Overall Step-by-Step Progress Bar -->
        <div class="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-mono text-zinc-400 font-medium">
              ASSEMBLY PROGRESS
            </span>
            <span id="step-progress-label" class="text-xs font-mono text-zinc-400">0 of ${steps.length} Steps Completed (0%)</span>
          </div>
          <div class="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
            <div id="step-progress-bar" class="bg-cyan-500 h-1.5 rounded-full transition-all duration-300" style="width: 0%"></div>
          </div>
        </div>
      </div>

      <!-- Modal Body -->
      <div class="py-6 space-y-8">
        <!-- Prerequisites -->
        ${guide.prerequisites && guide.prerequisites.length > 0 ? `
          <section>
            <h3 class="text-sm font-semibold text-white mb-3">
              Prerequisites &amp; Specifications
            </h3>
            <ul class="space-y-1.5 text-xs text-zinc-400">
              ${guide.prerequisites.map(p => `<li class="flex items-start gap-2"><span class="text-cyan-400">&bull;</span><span>${p}</span></li>`).join('')}
            </ul>
          </section>
        ` : ''}

        <!-- Interactive Bill of Materials (BOM) Checklist -->
        <section>
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-sm font-semibold text-white">
              Hardware Bill of Materials (BOM)
            </h3>
            <span class="text-xs text-zinc-500 font-mono" id="modal-bom-progress">Ticked 0 of ${(guide.components || []).length} items</span>
          </div>
          <div class="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-800/80 text-slate-400 font-mono border-b border-slate-700/60">
                <tr>
                  <th class="p-3 w-10 text-center">Got?</th>
                  <th class="p-3">Component Name</th>
                  <th class="p-3">Qty</th>
                  <th class="p-3">System Role</th>
                  <th class="p-3">Specification Note</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800">
                ${(guide.components || []).map((c, idx) => {
                  const itemKey = `${guide.id}-${idx}`;
                  const isChecked = !!this.checkedComponents[itemKey];
                  return `
                    <tr class="hover:bg-slate-800/40 transition-colors ${isChecked ? 'bg-cyan-950/20 text-slate-400' : ''}">
                      <td class="p-3 text-center">
                        <input type="checkbox" class="bom-item-checkbox rounded cursor-pointer" data-key="${itemKey}" ${isChecked ? 'checked' : ''} />
                      </td>
                      <td class="p-3 font-semibold ${isChecked ? 'line-through text-slate-400' : 'text-white'}">${c.name}</td>
                      <td class="p-3 font-mono text-cyan-400 font-bold">${c.quantity}</td>
                      <td class="p-3 text-slate-300">${c.role}</td>
                      <td class="p-3 text-slate-400 font-mono">${c.specs}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <!-- Pinout Table if available -->
        ${guide.pinout && guide.pinout.length > 0 ? `
          <section>
            <h3 class="text-sm font-semibold text-white mb-3">
              Circuit Connection Directory
            </h3>
            <div class="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/40">
              <table class="w-full text-left text-xs font-mono">
                <thead class="bg-zinc-800/60 text-zinc-400 border-b border-zinc-700/60">
                  <tr>
                    <th class="p-3 text-cyan-400">Source Pin</th>
                    <th class="p-3 text-amber-400">Destination Terminal</th>
                    <th class="p-3 text-zinc-300">Electrical Purpose</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800">
                  ${guide.pinout.map(p => `
                    <tr class="hover:bg-zinc-800/30">
                      <td class="p-3 font-semibold text-cyan-300">${p.from}</td>
                      <td class="p-3 font-semibold text-amber-300">${p.to}</td>
                      <td class="p-3 text-zinc-300 font-sans text-xs">${p.purpose}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>
        ` : ''}

        <!-- STEP-BY-STEP INSTRUCTIONS SECTION (HIGH READABILITY WORKBENCH DESIGN) -->
        <section id="modal-steps-section" class="reading-size-${this.readingSize}">
          <!-- Reader Mode & Workbench Control Bar -->
          <div class="p-3.5 sm:p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div>
              <h3 class="text-sm font-semibold text-white flex items-center gap-2">
                <span>Assembly Instructions</span>
                <span class="badge badge-outline text-[10px]">Workbench Mode</span>
              </h3>
              <p class="text-xs text-zinc-400 mt-0.5">High-contrast text, numbered assembly phases, and interactive checklist.</p>
            </div>

            <!-- Reading Controls Toolbar -->
            <div class="flex flex-wrap items-center gap-2.5">
              <!-- Font Size Selector -->
              <div class="flex items-center gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800 text-xs font-mono">
                <span class="text-[10px] text-zinc-500 px-1 font-medium">TEXT:</span>
                <button type="button" class="reading-size-btn px-2 py-0.5 rounded text-xs transition-colors ${this.readingSize === 'normal' ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-400 hover:text-white'}" data-size="normal">A (15px)</button>
                <button type="button" class="reading-size-btn px-2 py-0.5 rounded text-xs transition-colors ${this.readingSize === 'large' ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-400 hover:text-white'}" data-size="large">A+ (17px)</button>
                <button type="button" class="reading-size-btn px-2 py-0.5 rounded text-xs transition-colors ${this.readingSize === 'xl' ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-400 hover:text-white'}" data-size="xl">A++ (20px)</button>
              </div>

              <!-- View Mode Switcher (Full List vs Focus Wizard) -->
              <div class="inline-flex rounded-lg bg-zinc-950 p-1 border border-zinc-800 text-xs font-mono">
                <button id="view-mode-all-btn" class="px-2.5 py-1 rounded-md bg-zinc-800 text-white font-medium transition-colors">
                  All Steps
                </button>
                <button id="view-mode-focus-btn" class="px-2.5 py-1 rounded-md text-zinc-400 hover:text-white transition-colors">
                  Focus Mode
                </button>
              </div>

              <!-- Toggle All Schematics Button -->
              <button id="toggle-all-schematics-btn" class="px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white hover:border-zinc-700 flex items-center gap-1.5 transition-colors">
                <span>Schematics: <strong class="text-white" id="schematics-toggle-state">Visible</strong></span>
              </button>
            </div>
          </div>

          <!-- Step Jump Navigation Pills -->
          <div class="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 text-xs font-mono" id="steps-nav-pills">
            ${steps.map((s, idx) => {
              const stepKey = `${guide.id}-step-${s.stepNumber}`;
              const isDone = !!this.completedSteps[stepKey];
              return `
                <button class="step-nav-pill px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all ${isDone ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'}" data-index="${idx}" data-step="${s.stepNumber}">
                  ${isDone ? '✓ ' : ''}Step ${s.stepNumber}
                </button>
              `;
            }).join('')}
          </div>

          <!-- Steps Container -->
          <div id="steps-cards-container" class="space-y-8">
            ${steps.map((s, idx) => {
              const stepKey = `${guide.id}-step-${s.stepNumber}`;
              const isStepDone = !!this.completedSteps[stepKey];
              const stepSchematic = window.StepSchematicsManager ? window.StepSchematicsManager.getSchematic(guide.id, s.stepNumber) : null;
              const schematicTitle = stepSchematic ? stepSchematic.title.replace(/^Step \d+:\s*/, '') : `Step ${s.stepNumber} Schematic Diagram`;
              const schematicDesc = stepSchematic ? stepSchematic.description : `Hardware wiring blueprint for Step ${s.stepNumber}.`;
              const defaultImagePath = `assets/schematics/${guide.id}-step-${s.stepNumber}.png`;
              const savedPreview = localStorage.getItem(`robobuilds_schematic_${guide.id}_${s.stepNumber}`);
              const imageSrc = savedPreview || (s.schematicImage || s.image || defaultImagePath);
              return `
                <div class="guide-step-card p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border ${isStepDone ? 'border-emerald-500/50' : 'border-zinc-800'} relative transition-all" id="step-card-${idx}" data-index="${idx}">
                  <!-- Step Card Header -->
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-zinc-800">
                    <div class="flex items-center gap-3.5">
                      <div class="w-9 h-9 rounded-lg ${isStepDone ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-800 text-zinc-200 border border-zinc-700'} font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        ${isStepDone ? '✓' : `0${s.stepNumber}`}
                      </div>
                      <div>
                        <h4 class="text-base sm:text-lg font-bold text-white mb-0.5 tracking-tight">${s.title}</h4>
                        <div class="flex items-center gap-2 text-xs font-mono text-zinc-500">
                          <span>Step ${s.stepNumber} of ${steps.length}</span>
                          <span>&bull;</span>
                          <span class="text-zinc-400">Phased Build Action</span>
                        </div>
                      </div>
                    </div>

                    <div class="flex items-center gap-2 shrink-0">
                      <button class="btn btn-secondary text-xs toggle-step-schematic-btn shrink-0" data-idx="${idx}">
                        Toggle Blueprint
                      </button>
                      <button class="btn ${isStepDone ? 'btn-secondary text-emerald-400 border-emerald-500/40 bg-emerald-950/30 font-medium' : 'btn-secondary text-zinc-300 hover:border-zinc-700'} text-xs toggle-step-btn shrink-0" data-guide="${guide.id}" data-step="${s.stepNumber}">
                        ${isStepDone ? '✓ Step Completed' : 'Mark Step as Done ✓'}
                      </button>
                    </div>
                  </div>
                  
                  <!-- Instruction Section with Numbered Sub-Phases -->
                  <div class="mb-6">
                    <div class="text-xs font-mono uppercase tracking-wider text-zinc-400 font-medium mb-3">
                      PROCEDURE:
                    </div>
                    <div class="instruction-body space-y-2">
                      ${this.formatInstructionParagraphs(s.description)}
                    </div>
                  </div>

                  <!-- Step Visual Schematic Image & Placeholder Card -->
                  <div class="step-schematic-wrapper rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden mb-6" id="step-schematic-${idx}">
                    <div class="bg-zinc-900/60 px-4 sm:px-5 py-3 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div class="flex items-center gap-2.5">
                        <div class="w-6 h-6 rounded bg-zinc-800 text-cyan-400 flex items-center justify-center font-mono text-[10px] font-bold border border-zinc-700">
                          0${s.stepNumber}
                        </div>
                        <div>
                          <h5 class="text-xs sm:text-sm font-mono font-medium text-zinc-200 flex items-center gap-2">
                            <span>STEP ${s.stepNumber} SCHEMATIC:</span>
                            <span class="text-white font-sans">${schematicTitle}</span>
                          </h5>
                          <p class="text-[11px] text-zinc-400 font-sans">${schematicDesc}</p>
                        </div>
                      </div>
                      <div class="flex items-center gap-2 shrink-0">
                        <button type="button" class="inspect-step-schematic-btn px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-[11px] font-mono text-zinc-200 hover:text-white border border-zinc-700 transition-colors flex items-center gap-1.5 font-medium shadow-sm" data-guide="${guide.id}" data-step="${s.stepNumber}" data-idx="${idx}" title="Open Fullscreen Hardware Inspector">
                          ⛶ Fullscreen / Zoom
                        </button>
                        <button type="button" class="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors toggle-schematic-collapse-btn" data-target="schematic-body-${idx}">
                          Collapse ▴
                        </button>
                      </div>
                    </div>

                    <div class="schematic-body p-4 sm:p-5 space-y-4" id="schematic-body-${idx}">
                      <!-- Image & Placeholder Container -->
                      <div class="schematic-image-container rounded-xl overflow-hidden border border-zinc-800/80 bg-[#09090b] relative transition-colors" data-guide="${guide.id}" data-step="${s.stepNumber}" data-step-idx="${idx}">
                        
                        <!-- Actual Image (displays when image file exists or is selected) -->
                        <img src="${imageSrc}"
                             alt="Step ${s.stepNumber} Schematic Diagram"
                             class="step-schematic-img w-full max-h-[520px] object-contain rounded-xl bg-zinc-950 p-2 ${savedPreview ? '' : 'hidden'} transition-all cursor-pointer hover:opacity-95"
                             data-guide="${guide.id}"
                             data-step="${s.stepNumber}"
                             data-idx="${idx}"
                             onload="window.app && window.app.onSchematicImageLoaded(this)"
                             onerror="window.app && window.app.onSchematicImageError(this)" />

                        <!-- High-Tech Blueprint Placeholder -->
                        <div class="schematic-placeholder-box p-8 sm:p-10 text-center rounded-xl border-2 border-dashed border-zinc-700/80 hover:border-cyan-500/80 bg-zinc-950/70 transition-all group/ph relative ${savedPreview ? 'hidden' : ''}">
                          <div class="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
                          
                          <div class="relative z-10 flex flex-col items-center justify-center max-w-lg mx-auto">
                            <div class="w-14 h-14 rounded-2xl bg-zinc-900/90 border border-zinc-700/80 flex items-center justify-center text-cyan-400 mb-3 shadow-inner group-hover/ph:border-cyan-400/60 group-hover/ph:scale-105 transition-all">
                              <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21 15 16 10 5 21"></polyline>
                              </svg>
                            </div>

                            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-[11px] uppercase tracking-wider mb-2 font-medium">
                              <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                              SCHEMATIC IMAGE PLACEHOLDER
                            </span>

                            <h4 class="text-base sm:text-lg font-bold text-white tracking-tight mb-1">
                              Step ${s.stepNumber} Wiring &amp; Circuit Diagram
                            </h4>
                            <p class="text-xs text-zinc-400 mb-3 leading-relaxed">
                              Add your schematic image here (PNG / JPG / WebP).
                            </p>

                            <div class="p-2 px-3.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300 mb-3.5 flex items-center gap-2 select-all max-w-full overflow-hidden text-ellipsis">
                              <span class="text-zinc-500 font-bold shrink-0">DROP AT:</span>
                              <code class="text-cyan-400 truncate">assets/schematics/${guide.id}-step-${s.stepNumber}.png</code>
                            </div>

                            <label class="btn btn-secondary text-xs cursor-pointer inline-flex items-center gap-2 hover:border-cyan-500/60 transition-colors shadow-sm">
                              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="17 8 12 3 7 8"></polyline>
                                <line x1="12" y1="3" x2="12" y2="15"></line>
                              </svg>
                              <span>Upload / Preview Image</span>
                              <input type="file" accept="image/*" class="schematic-file-input hidden" data-guide="${guide.id}" data-step="${s.stepNumber}" data-idx="${idx}" />
                            </label>
                          </div>
                        </div>

                      </div>

                      <!-- Connection Pinout Table (Reference) -->
                      ${stepSchematic && stepSchematic.connections && stepSchematic.connections.length > 0 ? `
                        <div class="rounded-xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
                          <div class="bg-zinc-950/70 px-4 py-2 border-b border-zinc-800 flex items-center justify-between text-xs font-mono">
                            <span class="text-zinc-300 font-medium">
                              STEP ${s.stepNumber} PINOUT &amp; WIRE CONNECTION REFERENCE
                            </span>
                            <span class="text-zinc-500 text-[11px]">${stepSchematic.connections.length} Wire Paths</span>
                          </div>
                          <div class="overflow-x-auto">
                            <table class="w-full text-xs font-mono text-left">
                              <thead>
                                <tr class="text-[11px] text-zinc-500 bg-zinc-950/40 border-b border-zinc-800 uppercase tracking-wider">
                                  <th class="py-2 px-3 w-8 text-center">Wire</th>
                                  <th class="py-2 px-3">Source / Origin</th>
                                  <th class="py-2 px-3">Destination / Pin</th>
                                  <th class="py-2 px-3">Signal Role / Note</th>
                                </tr>
                              </thead>
                              <tbody class="divide-y divide-zinc-800">
                                ${stepSchematic.connections.map(c => `
                                  <tr class="hover:bg-zinc-800/30 transition-colors">
                                    <td class="py-2 px-3 text-center">
                                      <span class="inline-block w-2.5 h-2.5 rounded-full border border-white/20 shadow-sm" style="background-color: ${c.color};"></span>
                                    </td>
                                    <td class="py-2 px-3 text-cyan-300 font-medium whitespace-nowrap">
                                      ${c.from}
                                    </td>
                                    <td class="py-2 px-3 text-emerald-300 font-medium whitespace-nowrap">
                                      <span class="text-zinc-500 font-normal mr-1">&rarr;</span>${c.to}
                                    </td>
                                    <td class="py-2 px-3 text-zinc-300 font-sans text-xs">
                                      ${c.note}
                                    </td>
                                  </tr>
                                `).join('')}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ` : ''}

                    </div>
                  </div>

                  <!-- Micro-Checklist Action Items -->
                  ${s.checklist && s.checklist.length > 0 ? `
                    <div class="p-4 sm:p-5 rounded-xl bg-zinc-950 border border-zinc-800 mb-5">
                      <div class="flex items-center justify-between mb-3.5">
                        <h5 class="text-xs font-mono text-zinc-300 font-medium uppercase tracking-wider">
                          ACTION CHECKLIST &bull; STEP ${s.stepNumber}
                        </h5>
                        <span class="text-[11px] font-mono text-zinc-500">Tick items as you build</span>
                      </div>
                      <div class="space-y-2.5">
                        ${s.checklist.map((taskText, cIdx) => {
                          const taskKey = `${guide.id}-s${s.stepNumber}-c${cIdx}`;
                          const isTaskChecked = !!this.checkedTasks[taskKey];
                          return `
                            <label class="checklist-item-row flex items-start gap-3.5 p-3 rounded-lg border ${isTaskChecked ? 'is-completed bg-zinc-900 border-zinc-700' : 'bg-zinc-900/40 border-zinc-800/80'} cursor-pointer">
                              <input type="checkbox" class="step-task-cb w-4 h-4 accent-cyan-400 rounded cursor-pointer mt-0.5 shrink-0" data-key="${taskKey}" data-guide="${guide.id}" data-step="${s.stepNumber}" ${isTaskChecked ? 'checked' : ''} />
                              <div class="step-checklist-label text-zinc-200 flex-1 leading-snug ${isTaskChecked ? 'line-through text-zinc-500' : ''}">
                                ${this.formatChecklistTask(taskText)}
                              </div>
                            </label>
                          `;
                        }).join('')}
                      </div>
                    </div>
                  ` : ''}

                  <!-- Pro Tip Box -->
                  ${s.tip ? `
                    <div class="p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-zinc-300 flex items-start gap-3 mb-3 text-xs leading-relaxed">
                      <div><strong class="font-medium text-emerald-400 block mb-0.5 font-mono text-[11px] uppercase tracking-wider">Engineering Note</strong> ${this.highlightKeyTerms(s.tip)}</div>
                    </div>
                  ` : ''}

                  <!-- Safety Warning Box -->
                  ${s.warning ? `
                    <div class="p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800 text-zinc-300 flex items-start gap-3 text-xs leading-relaxed">
                      <div><strong class="font-medium text-amber-400 block mb-0.5 font-mono text-[11px] uppercase tracking-wider">Caution</strong> ${this.highlightKeyTerms(s.warning)}</div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <!-- Wizard Focus Navigation Controls (Hidden by default until Focus Mode clicked) -->
          <div id="wizard-controls" class="hidden flex items-center justify-between mt-6 pt-4 border-t border-zinc-800">
            <button id="wizard-prev-btn" class="btn btn-secondary text-xs">
              &larr; Previous Step
            </button>
            <span id="wizard-step-indicator" class="text-xs font-mono text-zinc-400 font-medium">Step 1 of ${steps.length}</span>
            <button id="wizard-next-btn" class="btn btn-primary text-xs">
              Next Step &rarr;
            </button>
          </div>
        </section>

        <!-- Firmware Code Block -->
        ${guide.code ? `
          <section>
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-semibold text-white">
                Tested Firmware Code
              </h3>
              <div class="flex items-center gap-2">
                <button class="btn btn-secondary text-xs copy-modal-code-btn">
                  Copy Code
                </button>
                <button class="btn btn-primary text-xs download-sketch-btn">
                  Download .ino
                </button>
              </div>
            </div>
            <div class="code-block-wrapper rounded-xl overflow-hidden border border-zinc-800">
              <div class="bg-zinc-950 px-4 py-2 border-b border-zinc-800 flex items-center justify-between font-mono text-xs text-zinc-500">
                <span>C++ / Arduino IDE</span>
                <span>Ready to compile &amp; upload</span>
              </div>
              <pre class="p-4 text-xs font-mono overflow-x-auto text-zinc-200 bg-zinc-950 leading-relaxed select-all"><code>${this.escapeHtml(guide.code)}</code></pre>
            </div>
          </section>
        ` : ''}
      </div>
    `;

    // Bind all modal actions
    this.bindModalActions(guide, content);
    this.updateModalBomProgress(guide);
    this.updateStepProgress(guide);
    this.setReadingSize(this.readingSize);

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  bindModalActions(guide, container) {
    const steps = guide.steps || [];

    // BOM checkboxes
    container.querySelectorAll('.bom-item-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const key = e.target.dataset.key;
        this.checkedComponents[key] = e.target.checked;
        localStorage.setItem('robobuilds_checked_bom', JSON.stringify(this.checkedComponents));
        const row = e.target.closest('tr');
        if (row) {
          row.classList.toggle('bg-cyan-950/20', e.target.checked);
          row.classList.toggle('text-slate-400', e.target.checked);
          const nameTd = row.querySelector('td:nth-child(2)');
          if (nameTd) nameTd.classList.toggle('line-through', e.target.checked);
        }
        this.updateModalBomProgress(guide);
      });
    });

    // Step Micro-Checklist checkboxes
    container.querySelectorAll('.step-task-cb').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const key = e.target.dataset.key;
        this.checkedTasks[key] = e.target.checked;
        localStorage.setItem('robobuilds_checked_tasks', JSON.stringify(this.checkedTasks));
        const row = e.target.closest('.checklist-item-row');
        if (row) {
          row.classList.toggle('is-completed', e.target.checked);
          row.classList.toggle('bg-emerald-950/20', e.target.checked);
          row.classList.toggle('border-emerald-500/40', e.target.checked);
        }
        const textDiv = e.target.closest('label').querySelector('.step-checklist-label');
        if (textDiv) {
          textDiv.classList.toggle('line-through', e.target.checked);
          textDiv.classList.toggle('text-slate-400', e.target.checked);
        }
      });
    });

    // Reading Size Switcher buttons
    container.querySelectorAll('.reading-size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.setReadingSize(btn.dataset.size);
      });
    });

    // Step Complete Toggle Buttons
    container.querySelectorAll('.toggle-step-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const gId = btn.dataset.guide;
        const stepNum = btn.dataset.step;
        const stepKey = `${gId}-step-${stepNum}`;
        const isDone = !this.completedSteps[stepKey];
        this.completedSteps[stepKey] = isDone;
        localStorage.setItem('robobuilds_completed_steps', JSON.stringify(this.completedSteps));

        btn.innerHTML = isDone ? '✓ Step Completed' : 'Mark Step as Done ✓';
        btn.className = `btn ${isDone ? 'btn-secondary text-emerald-400 border-emerald-500/40 bg-emerald-950/30 font-bold' : 'btn-secondary text-slate-200 hover:border-emerald-500/50'} text-xs toggle-step-btn shrink-0`;
        const card = btn.closest('.guide-step-card');
        if (card) {
          card.classList.toggle('border-emerald-500/60', isDone);
          const badge = card.querySelector('.w-10');
          if (badge) {
            badge.textContent = isDone ? '✓' : `0${stepNum}`;
            badge.className = `w-10 h-10 rounded-xl ${isDone ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/20'} font-mono font-black text-sm flex items-center justify-center shrink-0`;
          }
        }

        // Update pill
        const pill = container.querySelector(`.step-nav-pill[data-step="${stepNum}"]`);
        if (pill) {
          pill.className = `step-nav-pill px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all ${isDone ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:border-cyan-500'}`;
          pill.textContent = (isDone ? '✓ ' : '') + `Step ${stepNum}`;
        }

        this.updateStepProgress(guide);
        this.renderGuides(); // update cards in background
      });
    });

    // Step Jump Navigation Pills with Highlight Pulse
    container.querySelectorAll('.step-nav-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const index = parseInt(pill.dataset.index, 10);
        if (this.wizardMode) {
          this.showWizardStep(index, steps);
        } else {
          const card = document.getElementById(`step-card-${index}`);
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.classList.remove('step-card-highlight');
            void card.offsetWidth; // trigger reflow for animation
            card.classList.add('step-card-highlight');
          }
        }
      });
    });

    // Wizard Focus Mode Switchers
    const allBtn = container.querySelector('#view-mode-all-btn');
    const focusBtn = container.querySelector('#view-mode-focus-btn');
    const wizardControls = container.querySelector('#wizard-controls');

    if (allBtn && focusBtn) {
      allBtn.addEventListener('click', () => {
        this.wizardMode = false;
        allBtn.className = 'px-2.5 py-1 rounded-md bg-cyan-500 text-slate-950 font-bold transition-colors';
        focusBtn.className = 'px-2.5 py-1 rounded-md text-slate-400 hover:text-white transition-colors';
        if (wizardControls) wizardControls.classList.add('hidden');
        container.querySelectorAll('.guide-step-card').forEach(c => c.classList.remove('hidden'));
      });

      focusBtn.addEventListener('click', () => {
        this.wizardMode = true;
        focusBtn.className = 'px-2.5 py-1 rounded-md bg-cyan-500 text-slate-950 font-bold transition-colors';
        allBtn.className = 'px-2.5 py-1 rounded-md text-slate-400 hover:text-white transition-colors';
        if (wizardControls) wizardControls.classList.remove('hidden');
        this.showWizardStep(this.activeStepIndex, steps);
      });
    }

    // Wizard Prev / Next buttons
    const prevBtn = container.querySelector('#wizard-prev-btn');
    const nextBtn = container.querySelector('#wizard-next-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.activeStepIndex > 0) {
          this.showWizardStep(this.activeStepIndex - 1, steps);
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.activeStepIndex < steps.length - 1) {
          this.showWizardStep(this.activeStepIndex + 1, steps);
        }
      });
    }

    // Copy Code button
    const copyBtn = container.querySelector('.copy-modal-code-btn');
    if (copyBtn && guide.code) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(guide.code).then(() => {
          const old = copyBtn.textContent;
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = old; }, 1800);
        });
      });
    }

    // Download sketch button
    const downloadBtn = container.querySelector('.download-sketch-btn');
    if (downloadBtn && guide.code) {
      downloadBtn.addEventListener('click', () => {
        const blob = new Blob([guide.code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${guide.id}.ino`;
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    // Edit in Studio button
    const editBtn = container.querySelector('.edit-this-guide-btn');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        this.closeGuideModal();
        if (this.studio) this.studio.openModal(guide);
      });
    }

    // Schematics: Collapse / Expand body buttons
    container.querySelectorAll('.toggle-schematic-collapse-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetId = btn.dataset.target;
        const body = container.querySelector(`#${targetId}`);
        if (body) {
          const isHidden = body.classList.toggle('hidden');
          btn.textContent = isHidden ? 'Expand ▾' : 'Collapse ▴';
        }
      });
    });

    // Schematics: Toggle individual step blueprint button on card header
    container.querySelectorAll('.toggle-step-schematic-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = btn.dataset.idx;
        const wrapper = container.querySelector(`#step-schematic-${idx}`);
        if (wrapper) {
          const isHidden = wrapper.classList.toggle('hidden');
          btn.textContent = isHidden ? '📐 View Blueprint' : '📐 Hide Blueprint';
          btn.classList.toggle('text-cyan-400', !isHidden);
          btn.classList.toggle('text-slate-400', isHidden);
        }
      });
    });

    // Schematics: Master Toggle All Schematics button in reader toolbar
    const toggleAllSchematicsBtn = container.querySelector('#toggle-all-schematics-btn');
    if (toggleAllSchematicsBtn) {
      let allSchematicsVisible = true;
      toggleAllSchematicsBtn.addEventListener('click', () => {
        allSchematicsVisible = !allSchematicsVisible;
        container.querySelectorAll('.step-schematic-wrapper').forEach(w => {
          w.classList.toggle('hidden', !allSchematicsVisible);
        });
        const stateLabel = toggleAllSchematicsBtn.querySelector('#schematics-toggle-state');
        if (stateLabel) stateLabel.textContent = allSchematicsVisible ? 'Visible' : 'Hidden';
        toggleAllSchematicsBtn.classList.toggle('border-cyan-500/50', allSchematicsVisible);
        toggleAllSchematicsBtn.classList.toggle('border-slate-800', !allSchematicsVisible);
      });
    }

    // Schematics: Inspect Step Schematics in Fullscreen Lightbox
    container.querySelectorAll('.inspect-step-schematic-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const gId = btn.dataset.guide;
        const stepNum = parseInt(btn.dataset.step, 10);
        this.openSchematicInspector(gId, stepNum);
      });
    });

    // Schematic Image File Input (instant local preview & persistence)
    container.querySelectorAll('.schematic-file-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const gId = input.dataset.guide;
        const stepNum = input.dataset.step;
        const reader = new FileReader();
        reader.onload = (re) => {
          const dataUrl = re.target.result;
          try {
            localStorage.setItem(`robobuilds_schematic_${gId}_${stepNum}`, dataUrl);
          } catch(err) {}
          const parent = input.closest('.schematic-image-container');
          if (parent) {
            const img = parent.querySelector('.step-schematic-img');
            const ph = parent.querySelector('.schematic-placeholder-box');
            if (img) {
              img.src = dataUrl;
              img.classList.remove('hidden');
            }
            if (ph) ph.classList.add('hidden');
          }
        };
        reader.readAsDataURL(file);
      });
    });

    // Clicking image opens the inspector lightbox
    container.querySelectorAll('.step-schematic-img').forEach(img => {
      img.addEventListener('click', () => {
        const gId = img.dataset.guide;
        const stepNum = parseInt(img.dataset.step, 10);
        this.openSchematicInspector(gId, stepNum);
      });
    });

    // Print
    const printBtn = container.querySelector('.print-guide-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
  }

  showWizardStep(index, steps) {
    this.activeStepIndex = index;
    const cards = document.querySelectorAll('.guide-step-card');
    cards.forEach((card, idx) => {
      card.classList.toggle('hidden', idx !== index);
    });

    const indicator = document.getElementById('wizard-step-indicator');
    if (indicator) {
      indicator.textContent = `Step ${index + 1} of ${steps.length}: ${steps[index].title}`;
    }

    const prevBtn = document.getElementById('wizard-prev-btn');
    const nextBtn = document.getElementById('wizard-next-btn');
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.textContent = index === steps.length - 1 ? 'Finish & Celebrate! 🎉' : 'Next Step →';

    // Highlight current pill
    document.querySelectorAll('.step-nav-pill').forEach((pill, idx) => {
      if (idx === index) {
        pill.classList.add('ring-2', 'ring-cyan-400');
      } else {
        pill.classList.remove('ring-2', 'ring-cyan-400');
      }
    });

    const card = document.getElementById(`step-card-${index}`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  updateStepProgress(guide) {
    const steps = guide.steps || [];
    let completedCount = 0;
    for (let s = 1; s <= steps.length; s++) {
      if (this.completedSteps[`${guide.id}-step-${s}`]) completedCount++;
    }

    const percent = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;
    const label = document.getElementById('step-progress-label');
    const bar = document.getElementById('step-progress-bar');

    if (label) {
      label.textContent = `${completedCount} of ${steps.length} Steps Completed (${percent}%)`;
      if (percent === 100) {
        label.innerHTML = `<span class="text-emerald-400 font-bold">🎉 Robot Assembly 100% Completed! Ready to Drive!</span>`;
      }
    }
    if (bar) {
      bar.style.width = `${percent}%`;
    }
  }

  updateModalBomProgress(guide) {
    const progressEl = document.getElementById('modal-bom-progress');
    if (!progressEl || !guide.components) return;
    let checkedCount = 0;
    guide.components.forEach((c, idx) => {
      if (this.checkedComponents[`${guide.id}-${idx}`]) checkedCount++;
    });
    progressEl.textContent = `Ticked ${checkedCount} of ${guide.components.length} components`;
  }

  updateStats() {
    const totalEl = document.getElementById('stat-total-guides');
    if (totalEl) totalEl.textContent = this.guides ? this.guides.length : 41;
    const diffAllEl = document.getElementById('diff-count-all');
    if (diffAllEl) diffAllEl.textContent = this.guides ? this.guides.length : 41;
  }

  closeGuideModal(pushState = true) {
    const modal = document.getElementById('guide-detail-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    this.currentGuide = null;

    if (pushState) {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has('guide')) {
          url.searchParams.delete('guide');
          const cleanSearch = url.searchParams.toString() ? `?${url.searchParams.toString()}` : '';
          const cleanUrl = url.pathname + cleanSearch + (url.hash || '');
          window.history.pushState({}, '', cleanUrl);
          document.title = 'RoboBuilds (robobuilds.in) — Step-by-Step Robotics Guides, Wiring & Code';
        }
      } catch (e) {}
    }
  }

  highlightKeyTerms(text) {
    if (!text) return '';
    // 1. Highlight backtick code tokens
    var out = text.replace(/`([^`]+)`/g, function(match, p1) {
      return '<code class="code-tag">' + p1 + '</code>';
    });
    // 2. Highlight voltages
    out = out.replace(/\b(\d+(?:\.\d+)?V)\b/g, function(match, p1) {
      return '<span class="volt-tag">' + p1 + '</span>';
    });
    // 3. Highlight common microcontroller pins and hardware terminals
    var pinRegex = /\b(Pin\s+D\d+|Pin\s+A\d+|Pin\s+\d+|D\d+|A\d+|GND|Vin|PWM|Trig|Echo|ENA|ENB|IN1|IN2|IN3|IN4|PWMA|PWMB|AIN1|AIN2|BIN1|BIN2|STBY|SDA|SCL|RX|TX)\b/g;
    out = out.replace(pinRegex, function(match, p1) {
      return '<span class="pin-tag">' + p1 + '</span>';
    });
    return out;
  }

  formatInstructionParagraphs(text) {
    if (!text) return '';
    // Divide multi-sentence procedural text into bite-sized, sequential numbered sub-phases
    // This completely eliminates dense walls of text and makes building effortless
    var rawSentences = text.match(/[^.!?]+[.!?]+(\s+|$)/g) || [text];
    var cleaned = rawSentences.map(function(s) { return s.trim(); }).filter(Boolean);
    
    if (cleaned.length <= 2) {
      return '<p class="step-instruction-text text-slate-100 mb-4">' + this.highlightKeyTerms(text) + '</p>';
    }

    var chunks = [];
    for (var i = 0; i < cleaned.length; i += 2) {
      chunks.push(cleaned.slice(i, i + 2).join(' '));
    }

    var self = this;
    return chunks.map(function(chunk, idx) {
      return '<div class="flex items-start gap-3.5 mb-3.5 p-3 rounded-xl bg-slate-950/40 border border-slate-800/60">' +
        '<span class="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 font-mono text-xs flex items-center justify-center shrink-0 mt-0.5 font-black shadow-sm">' +
          (idx + 1) +
        '</span>' +
        '<p class="step-instruction-text text-slate-100 flex-1 leading-relaxed">' + self.highlightKeyTerms(chunk) + '</p>' +
      '</div>';
    }).join('');
  }

  formatChecklistTask(taskText) {
    if (!taskText) return '';
    var trimmed = taskText.trim();
    var spaceIdx = trimmed.indexOf(' ');
    if (spaceIdx > 0) {
      var firstWord = trimmed.substring(0, spaceIdx);
      var rest = trimmed.substring(spaceIdx + 1);
      return '<strong class="text-cyan-300 font-bold uppercase tracking-wider text-xs mr-1">' + firstWord + '</strong> <span>' + this.highlightKeyTerms(rest) + '</span>';
    }
    return '<span>' + this.highlightKeyTerms(trimmed) + '</span>';
  }

  setReadingSize(size) {
    this.readingSize = size;
    localStorage.setItem('robobuilds_reading_size', size);
    var container = document.getElementById('modal-steps-section');
    if (container) {
      container.classList.remove('reading-size-normal', 'reading-size-large', 'reading-size-xl');
      container.classList.add('reading-size-' + size);
    }
    document.querySelectorAll('.reading-size-btn').forEach(function(btn) {
      var isActive = btn.dataset.size === size;
      btn.classList.toggle('bg-cyan-500', isActive);
      btn.classList.toggle('text-slate-950', isActive);
      btn.classList.toggle('font-bold', isActive);
      btn.classList.toggle('text-slate-300', !isActive);
    });
  }

  escapeHtml(str) {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  highlightInlineStepWire(guideId, stepNumber, stepIdx, wireIdx) {
    const schematicWrapper = document.getElementById(`step-schematic-${stepIdx}`);
    if (!schematicWrapper) return;

    const schematic = window.StepSchematicsManager ? window.StepSchematicsManager.getSchematic(guideId, stepNumber) : null;
    if (!schematic || !schematic.connections) return;

    if (!this.currentActiveWireByStep) this.currentActiveWireByStep = {};

    // Toggle off if clicking the already selected wire
    if (this.currentActiveWireByStep[stepIdx] === wireIdx) {
      this.clearInlineStepWireHighlight(stepIdx);
      return;
    }

    this.currentActiveWireByStep[stepIdx] = wireIdx;

    const conn = schematic.connections[wireIdx];
    if (!conn) return;

    const svgWires = schematicWrapper.querySelectorAll('.circuit-interactive-wire');
    const tableRows = schematicWrapper.querySelectorAll('.schematic-table-row');
    const banner = document.getElementById(`active-wire-banner-${stepIdx}`);

    svgWires.forEach((w, idx) => {
      const corePath = w.querySelector('.wire-core-path') || (w.querySelectorAll('path').length > 1 ? w.querySelectorAll('path')[w.querySelectorAll('path').length - 1] : w.querySelector('path'));
      const glowPath = w.querySelector('.wire-glow-path') || w.querySelector('path');
      const wireColor = conn.color || w.dataset.color || '#06b6d4';

      if (idx === wireIdx) {
        w.style.opacity = '1';
        w.style.setProperty('--wire-glow-color', wireColor);
        w.style.filter = `drop-shadow(0 0 10px ${wireColor}) drop-shadow(0 0 22px ${wireColor})`;
        w.classList.add('is-wire-active');
        w.classList.remove('is-wire-dimmed');
        if (corePath) corePath.style.strokeWidth = '4.6px';
        if (glowPath) {
          glowPath.style.strokeWidth = '14px';
          glowPath.style.strokeOpacity = '0.75';
        }
        if (w.parentNode) w.parentNode.appendChild(w); // bring to front
      } else {
        w.style.opacity = '0.15';
        w.style.filter = 'none';
        w.classList.remove('is-wire-active');
        w.classList.add('is-wire-dimmed');
        if (corePath) corePath.style.strokeWidth = '2.6px';
        if (glowPath) {
          glowPath.style.strokeWidth = '6.5px';
          glowPath.style.strokeOpacity = '0.22';
        }
      }
    });

    tableRows.forEach((row, idx) => {
      if (idx === wireIdx) {
        row.classList.add('active-wire-row');
        row.classList.remove('dimmed-wire-row');
        row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        row.classList.remove('active-wire-row');
        row.classList.add('dimmed-wire-row');
      }
    });

    if (banner) {
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <div class="flex items-center gap-2 overflow-hidden flex-1">
          <span class="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm ring-1 ring-white/40" style="background-color: ${conn.color};"></span>
          <div class="truncate">
            <span class="font-bold text-white text-xs">${this.escapeHtml(conn.from)}</span>
            <span class="text-zinc-500 mx-1">&rarr;</span>
            <span class="font-bold text-emerald-300 text-xs">${this.escapeHtml(conn.to)}</span>
            <span class="text-zinc-400 text-[11px] font-sans ml-2 hidden sm:inline">&bull; ${this.escapeHtml(conn.note)}</span>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" class="reset-active-wire-btn text-[11px] font-mono text-zinc-300 hover:text-white px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-500 transition-colors flex items-center gap-1 shadow-sm">
            <span>✕</span> Show All Wires
          </button>
        </div>
      `;
      const resetBtn = banner.querySelector('.reset-active-wire-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.clearInlineStepWireHighlight(stepIdx);
        });
      }
    }
  }

  clearInlineStepWireHighlight(stepIdx) {
    const schematicWrapper = document.getElementById(`step-schematic-${stepIdx}`);
    if (!schematicWrapper) return;

    if (this.currentActiveWireByStep) {
      delete this.currentActiveWireByStep[stepIdx];
    }

    const svgWires = schematicWrapper.querySelectorAll('.circuit-interactive-wire');
    const tableRows = schematicWrapper.querySelectorAll('.schematic-table-row');
    const banner = document.getElementById(`active-wire-banner-${stepIdx}`);

    svgWires.forEach((w) => {
      w.style.opacity = '1';
      w.style.filter = '';
      w.classList.remove('is-wire-active', 'is-wire-dimmed');
      const corePath = w.querySelector('.wire-core-path') || (w.querySelectorAll('path').length > 1 ? w.querySelectorAll('path')[w.querySelectorAll('path').length - 1] : w.querySelector('path'));
      const glowPath = w.querySelector('.wire-glow-path') || w.querySelector('path');
      if (corePath) corePath.style.strokeWidth = '2.6px';
      if (glowPath) {
        glowPath.style.strokeWidth = '6.5px';
        glowPath.style.strokeOpacity = '0.22';
      }
    });

    tableRows.forEach((row) => {
      row.classList.remove('active-wire-row', 'dimmed-wire-row');
    });

    if (banner) {
      banner.classList.add('hidden');
    }
  }

  onSchematicImageLoaded(img) {
    if (!img) return;
    img.classList.remove('hidden');
    const ph = img.parentElement ? img.parentElement.querySelector('.schematic-placeholder-box') : null;
    if (ph) ph.classList.add('hidden');
  }

  onSchematicImageError(img) {
    if (!img) return;
    img.classList.add('hidden');
    const ph = img.parentElement ? img.parentElement.querySelector('.schematic-placeholder-box') : null;
    if (ph) ph.classList.remove('hidden');
  }

  openSchematicInspector(guideId, stepNumber) {
    const modal = document.getElementById('schematic-inspector-modal');
    if (!modal) return;

    const schematic = window.StepSchematicsManager ? window.StepSchematicsManager.getSchematic(guideId, stepNumber) : null;
    this.inspectorCurrentScale = 1.0;

    const titleEl = document.getElementById('inspector-title');
    const subtitleEl = document.getElementById('inspector-subtitle');
    const svgContainer = document.getElementById('inspector-svg-container');
    const pillsContainer = document.getElementById('inspector-wire-pills');
    const countEl = document.getElementById('inspector-wire-count');
    const instructionText = document.getElementById('inspector-instruction-text');
    const zoomLevelEl = document.getElementById('inspector-zoom-level');

    const title = schematic ? schematic.title : `Step ${stepNumber} Schematic`;
    const desc = schematic ? schematic.description : `Hardware wiring blueprint for Step ${stepNumber}.`;

    if (titleEl) titleEl.textContent = title;
    if (subtitleEl) subtitleEl.textContent = desc;
    if (zoomLevelEl) zoomLevelEl.textContent = '100%';

    const savedPreview = localStorage.getItem(`robobuilds_schematic_${guideId}_${stepNumber}`);
    const defaultImagePath = `assets/schematics/${guideId}-step-${stepNumber}.png`;
    const imageSrc = savedPreview || (schematic && schematic.image ? schematic.image : defaultImagePath);

    if (svgContainer) {
      svgContainer.style.transform = 'scale(1)';
      svgContainer.style.transformOrigin = 'top left';
      svgContainer.innerHTML = `
        <div class="flex items-center justify-center min-h-[380px] p-4 text-center">
          <img src="${imageSrc}"
               alt="${title}"
               class="max-w-full max-h-[60vh] object-contain rounded-xl shadow-lg ${savedPreview ? '' : 'hidden'}"
               id="inspector-main-img"
               onload="this.classList.remove('hidden'); const p = document.getElementById('inspector-ph-box'); if(p) p.classList.add('hidden');"
               onerror="this.classList.add('hidden'); const p = document.getElementById('inspector-ph-box'); if(p) p.classList.remove('hidden');" />
          <div id="inspector-ph-box" class="p-8 sm:p-12 text-center rounded-xl border-2 border-dashed border-zinc-700/80 bg-zinc-950/70 w-full max-w-lg mx-auto ${savedPreview ? 'hidden' : ''}">
            <div class="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-cyan-400 mx-auto mb-3">
              <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            </div>
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-[11px] uppercase mb-2">
              Schematic Image Lightbox
            </span>
            <h4 class="text-lg font-bold text-white mb-1.5">${title}</h4>
            <p class="text-xs text-zinc-400 mb-4">${desc}</p>
            <div class="p-2 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-cyan-400 mb-4">
              assets/schematics/${guideId}-step-${stepNumber}.png
            </div>
          </div>
        </div>
      `;
    }

    const connections = (schematic && schematic.connections) ? schematic.connections : [];
    if (countEl) countEl.textContent = `${connections.length} Physical Connections`;
    if (pillsContainer) {
      if (connections.length === 0) {
        pillsContainer.innerHTML = `<span class="text-xs text-slate-400 font-mono">No specific wire paths recorded for this step.</span>`;
      } else {
        pillsContainer.innerHTML = connections.map(conn => `
          <span class="px-2.5 py-1 rounded-md border border-slate-700 bg-slate-800/80 text-slate-200 text-xs font-mono flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full inline-block shrink-0 shadow-sm" style="background-color: ${conn.color};"></span>
            <span>${conn.from} &rarr; ${conn.to}</span>
          </span>
        `).join('');
      }
    }

    if (instructionText) {
      instructionText.innerHTML = `<strong>Hardware Schematic Inspection:</strong> Use the zoom controls above to inspect pinouts in high resolution.`;
    }

    modal.classList.remove('hidden');
    modal.style.zIndex = '9999';
  }

  adjustInspectorZoom(delta) {
    let scale = (this.inspectorCurrentScale || 1.0) + delta;
    if (scale < 0.5) scale = 0.5;
    if (scale > 3.0) scale = 3.0;
    this.setInspectorZoom(scale);
  }

  setInspectorZoom(scale) {
    this.inspectorCurrentScale = scale;
    const svgContainer = document.getElementById('inspector-svg-container');
    const zoomLevelEl = document.getElementById('inspector-zoom-level');
    if (svgContainer) {
      svgContainer.style.transform = `scale(${scale})`;
      svgContainer.style.transformOrigin = 'top left';
    }
    if (zoomLevelEl) {
      zoomLevelEl.textContent = `${Math.round(scale * 100)}%`;
    }
  }

  closeSchematicInspector() {
    const modal = document.getElementById('schematic-inspector-modal');
    if (modal) modal.classList.add('hidden');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.app = new RoboForgeApp();
});
