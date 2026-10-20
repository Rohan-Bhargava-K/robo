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
    
    // Persistent user progress
    this.checkedComponents = JSON.parse(localStorage.getItem('robobuilds_checked_bom') || '{}');
    this.completedSteps = JSON.parse(localStorage.getItem('robobuilds_completed_steps') || '{}');
    this.checkedTasks = JSON.parse(localStorage.getItem('robobuilds_checked_tasks') || '{}');
    
    this.init();
  }

  async init() {
    this.loadTheme();
    await this.loadGuides();
    this.initSubmodules();
    this.bindEvents();
    this.renderGuides();
    this.updateStats();

    // Route to hash tab if present
    const initialTab = window.location.hash.replace('#', '');
    if (['guides', 'planner', 'circuits', 'learn', 'troubleshoot'].includes(initialTab)) {
      this.switchTab(initialTab);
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
    if (window.RobotBuildPlanner) new window.RobotBuildPlanner();
    if (window.CircuitViewer) new window.CircuitViewer();
    if (window.TroubleshooterWizard) new window.TroubleshooterWizard();
    if (window.GuideStudio) this.studio = new window.GuideStudio(this);
  }

  bindEvents() {
    // Navigation Tabs
    document.querySelectorAll('.nav-tab-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = link.dataset.tab;
        this.switchTab(tab);
      });
    });

    // Theme toggle
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Search input
    const searchInput = document.getElementById('search-guides-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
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
      if (this.activeFilterLevel !== 'all' && !(g.level || '').toLowerCase().includes(this.activeFilterLevel)) {
        return false;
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
        <div class="col-span-full text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800">
          <div class="text-4xl mb-3">🤖🔍</div>
          <h3 class="text-lg font-bold text-white mb-1">No matching robotics guides found</h3>
          <p class="text-sm text-slate-400 mb-4">No guides match the selected Board & Motor Driver filters.</p>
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
      if (guide.level.toLowerCase().includes('intermediate')) levelBadgeClass = 'badge-warning';
      if (guide.level.toLowerCase().includes('advanced')) levelBadgeClass = 'badge-danger';

      const stepsCount = (guide.steps || []).length;
      let completedInGuide = 0;
      for (let s = 1; s <= stepsCount; s++) {
        if (this.completedSteps[`${guide.id}-step-${s}`]) completedInGuide++;
      }
      const percentDone = stepsCount > 0 ? Math.round((completedInGuide / stepsCount) * 100) : 0;

      return `
        <article class="guide-card" data-id="${guide.id}">
          <div class="p-6 flex flex-col h-full justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="badge badge-outline text-xs">${guide.category}</span>
                <span class="badge ${levelBadgeClass} text-xs">${guide.level}</span>
              </div>

              <!-- Microcontroller & Motor Driver Badges -->
              <div class="flex flex-wrap items-center gap-1.5 mb-3 font-mono text-[11px]">
                <span class="px-2 py-0.5 rounded bg-zinc-800/80 border border-zinc-700/60 text-zinc-300">
                  ${guide.board || 'Arduino Uno'}
                </span>
                <span class="px-2 py-0.5 rounded bg-zinc-800/80 border border-zinc-700/60 text-zinc-300">
                  ${guide.driver || 'L298N'}
                </span>
              </div>
              
              <h3 class="guide-card-title">${guide.title}</h3>
              <p class="guide-card-desc">${guide.shortDescription}</p>
              
              <div class="flex flex-wrap gap-1.5 mb-4">
                ${(guide.tags || []).slice(0, 4).map(t => `<span class="text-[11px] px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono">#${t}</span>`).join('')}
              </div>
            </div>

            <div>
              <!-- Progress indicator on card -->
              <div class="mb-3">
                <div class="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1.5">
                  <span>${stepsCount} Phased Steps</span>
                  <span class="${percentDone === 100 ? 'text-emerald-400 font-medium' : 'text-zinc-400'}">${percentDone}% Done</span>
                </div>
                <div class="w-full bg-zinc-800 rounded-full h-1 overflow-hidden">
                  <div class="bg-[#FF6D1F] h-1 rounded-full transition-all duration-300" style="width: ${percentDone}%"></div>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-2 py-2.5 border-y border-zinc-800/80 text-xs mb-4 font-mono">
                <div><span class="text-zinc-500 block text-[10px]">EST. TIME</span> <span class="font-medium text-white">${guide.time}</span></div>
                <div><span class="text-zinc-500 block text-[10px]">EST. BUDGET</span> <span class="font-bold text-[#FF6D1F] text-sm">${guide.budget}</span></div>
              </div>

              <div class="flex items-center gap-2">
                <button class="btn btn-secondary hover:border-[#FF6D1F]/60 flex-1 text-xs font-semibold view-guide-btn" data-id="${guide.id}">
                  Inspect Blueprint &rarr;
                </button>
              </div>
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

  openGuideModal(guideId) {
    const guide = this.guides.find(g => g.id === guideId);
    if (!guide) return;
    this.currentGuide = guide;
    this.activeStepIndex = 0;
    this.wizardMode = false;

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
            <span class="font-medium text-white">${guide.budget}</span>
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
                      ${stepSchematic ? `
                        <button class="btn btn-secondary text-xs toggle-step-schematic-btn shrink-0" data-idx="${idx}">
                          Toggle Blueprint
                        </button>
                      ` : ''}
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

                  <!-- Step Visual Schematic & Pinout Blueprint Card -->
                  ${stepSchematic ? `
                    <div class="step-schematic-wrapper rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden mb-6" id="step-schematic-${idx}">
                      <div class="bg-zinc-900/60 px-4 sm:px-5 py-3 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div class="flex items-center gap-2.5">
                          <div class="w-6 h-6 rounded bg-zinc-800 text-zinc-300 flex items-center justify-center font-mono text-[10px] font-bold border border-zinc-700">
                            0${s.stepNumber}
                          </div>
                          <div>
                            <h5 class="text-xs sm:text-sm font-mono font-medium text-zinc-200 flex items-center gap-2">
                              <span>STEP ${s.stepNumber} BLUEPRINT:</span>
                              <span class="text-white font-sans">${stepSchematic.title.replace(/^Step \d+:\s*/, '')}</span>
                            </h5>
                            <p class="text-[11px] text-zinc-400 font-sans">${stepSchematic.description}</p>
                          </div>
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                          <button type="button" class="inspect-step-schematic-btn px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-[11px] font-mono text-zinc-200 hover:text-white border border-zinc-700 transition-colors flex items-center gap-1.5 font-medium shadow-sm" data-guide="${guide.id}" data-step="${s.stepNumber}" title="Open Fullscreen Hardware Pinout &amp; Wire Isolation Inspector">
                            Inspect &amp; Zoom
                          </button>
                          <button type="button" class="px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors toggle-schematic-collapse-btn" data-target="schematic-body-${idx}">
                            Collapse ▴
                          </button>
                        </div>
                      </div>

                      <div class="schematic-body p-4 sm:p-5 space-y-4" id="schematic-body-${idx}">
                        <!-- Vectorized SVG Diagram Container -->
                        <div class="schematic-svg-container rounded-xl overflow-hidden border border-zinc-800 bg-[#09090b] p-1.5 relative group hover:border-zinc-700 transition-colors" data-guide="${guide.id}" data-step="${s.stepNumber}" data-step-idx="${idx}">
                          <div class="absolute top-3 right-3 opacity-80 group-hover:opacity-100 transition-opacity z-10 flex items-center gap-2">
                            <span class="bg-zinc-900/90 text-zinc-300 text-[10px] font-mono px-2 py-1 rounded border border-zinc-700 shadow flex items-center gap-1 pointer-events-none">
                              Click any wire to highlight
                            </span>
                            <button type="button" class="inspect-step-schematic-btn px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-cyan-300 text-[10px] font-mono border border-cyan-500/40 shadow transition-colors flex items-center gap-1" data-guide="${guide.id}" data-step="${s.stepNumber}" title="Open Fullscreen Hardware Inspector">
                              ⛶ Fullscreen
                            </button>
                          </div>
                          <!-- Interactive Active Wire Indicator Banner -->
                          <div class="active-wire-callout-banner hidden px-4 py-2.5 bg-zinc-900/95 border-b border-cyan-500/40 text-xs font-mono flex items-center justify-between gap-3 text-cyan-200" id="active-wire-banner-${idx}">
                          </div>
                          <div class="svg-viewport-wrapper">
                            ${stepSchematic.svg}
                          </div>
                        </div>

                        <!-- Wire-by-Wire Connection Table -->
                        ${stepSchematic.connections && stepSchematic.connections.length > 0 ? `
                          <div class="rounded-xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
                            <div class="bg-zinc-950/70 px-4 py-2 border-b border-zinc-800 flex items-center justify-between text-xs font-mono">
                              <span class="text-zinc-300 font-medium">
                                STEP ${s.stepNumber} PINOUT &amp; CONNECTION DIRECTORY
                              </span>
                              <span class="text-zinc-500 text-[11px]">${stepSchematic.connections.length} Wire Paths</span>
                            </div>
                            <div class="overflow-x-auto">
                              <table class="w-full text-xs font-mono text-left">
                                <thead>
                                  <tr class="text-[11px] text-zinc-500 bg-zinc-950/40 border-b border-zinc-800 uppercase tracking-wider">
                                    <th class="py-2.5 px-3.5 w-10 text-center">Wire</th>
                                    <th class="py-2.5 px-3.5">Source / Origin</th>
                                    <th class="py-2.5 px-3.5">Destination / Pin</th>
                                    <th class="py-2.5 px-3.5">Signal Role / Practical Guidance</th>
                                  </tr>
                                </thead>
                                <tbody class="divide-y divide-zinc-800">
                                  ${stepSchematic.connections.map((c, cIdx) => `
                                    <tr class="hover:bg-zinc-800/30 transition-colors cursor-pointer schematic-table-row" data-guide="${guide.id}" data-step="${s.stepNumber}" data-wire-idx="${cIdx}" title="Click to inspect this wire on diagram">
                                      <td class="py-2.5 px-3.5 text-center">
                                        <span class="inline-block w-3 h-3 rounded-full border border-white/20 shadow-sm" style="background-color: ${c.color};" title="Wire Color: ${c.color}"></span>
                                      </td>
                                      <td class="py-2.5 px-3.5 text-cyan-300 font-medium whitespace-nowrap">
                                        ${c.from}
                                      </td>
                                      <td class="py-2.5 px-3.5 text-emerald-300 font-medium whitespace-nowrap">
                                        <span class="text-zinc-500 font-normal mr-1">&rarr;</span>${c.to}
                                      </td>
                                      <td class="py-2.5 px-3.5 text-zinc-300 font-sans text-xs">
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
                  ` : ''}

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
        const card = btn.closest('.guide-step-card');
        const stepIdx = card ? parseInt(card.dataset.index, 10) : 0;
        const activeWire = (this.currentActiveWireByStep && this.currentActiveWireByStep[stepIdx] !== undefined)
          ? this.currentActiveWireByStep[stepIdx]
          : -1;
        this.openSchematicInspector(gId, stepNum, activeWire);
      });
    });

    // Wire-by-wire interactive clicking directly on the inline step SVG
    container.querySelectorAll('.schematic-svg-container').forEach(svgBox => {
      const gId = svgBox.dataset.guide;
      const stepNum = parseInt(svgBox.dataset.step, 10);
      const card = svgBox.closest('.guide-step-card');
      const stepIdx = card ? parseInt(card.dataset.index, 10) : (parseInt(svgBox.dataset.stepIdx, 10) || 0);

      const wires = svgBox.querySelectorAll('.circuit-interactive-wire');
      wires.forEach((wireG, wIdx) => {
        wireG.style.cursor = 'pointer';
        wireG.addEventListener('click', (e) => {
          e.stopPropagation();
          this.highlightInlineStepWire(gId, stepNum, stepIdx, wIdx);
        });
      });

      // Background click on the schematic resets/clears active wire highlight
      svgBox.addEventListener('click', (e) => {
        if (!e.target.closest('.circuit-interactive-wire') && !e.target.closest('button')) {
          this.clearInlineStepWireHighlight(stepIdx);
        }
      });
    });

    // Interactive connection directory table rows
    container.querySelectorAll('.schematic-table-row').forEach(row => {
      row.addEventListener('click', (e) => {
        e.stopPropagation();
        const gId = row.dataset.guide;
        const stepNum = parseInt(row.dataset.step, 10);
        const card = row.closest('.guide-step-card');
        const stepIdx = card ? parseInt(card.dataset.index, 10) : 0;
        const wireIdx = parseInt(row.dataset.wireIdx, 10);
        this.highlightInlineStepWire(gId, stepNum, stepIdx, wireIdx);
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
    if (totalEl) totalEl.textContent = this.guides ? this.guides.length : 6;
  }

  closeGuideModal() {
    const modal = document.getElementById('guide-detail-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    this.currentGuide = null;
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

  openSchematicInspector(guideId, stepNumber, targetWireIdx) {
    const modal = document.getElementById('schematic-inspector-modal');
    if (!modal) return;

    const schematic = window.StepSchematicsManager ? window.StepSchematicsManager.getSchematic(guideId, stepNumber) : null;
    if (!schematic) return;

    this.inspectorCurrentScale = 1.0;
    this.inspectorSelectedWire = (targetWireIdx !== undefined && targetWireIdx !== null) ? targetWireIdx : -1;
    this.inspectorSchematic = schematic;

    const titleEl = document.getElementById('inspector-title');
    const subtitleEl = document.getElementById('inspector-subtitle');
    const svgContainer = document.getElementById('inspector-svg-container');
    const pillsContainer = document.getElementById('inspector-wire-pills');
    const countEl = document.getElementById('inspector-wire-count');
    const instructionText = document.getElementById('inspector-instruction-text');
    const zoomLevelEl = document.getElementById('inspector-zoom-level');

    if (titleEl) titleEl.textContent = schematic.title;
    if (subtitleEl) subtitleEl.textContent = schematic.description;
    if (svgContainer) {
      svgContainer.innerHTML = schematic.svg;
      svgContainer.style.transform = 'scale(1)';
      svgContainer.style.transformOrigin = 'top left';
    }
    if (zoomLevelEl) zoomLevelEl.textContent = '100%';

    const connections = schematic.connections || [];
    if (countEl) countEl.textContent = `${connections.length} Physical Connections`;

    if (pillsContainer) {
      if (connections.length === 0) {
        pillsContainer.innerHTML = `<span class="text-xs text-slate-400">Mechanical assembly phase &bull; No active jumper wires in this step.</span>`;
        if (instructionText) {
          instructionText.innerHTML = `<strong>Mechanical Assembly:</strong> Secure components firmly using M3 screws and brass standoffs as illustrated in the blueprint above.<br><span class="text-amber-300 font-bold mt-1 block">यांत्रिक असेंबली: स्क्रू और स्टैंडऑफ़ से सभी पार्ट्स को सही अलाइनमेंट में कसें।</span>`;
        }
      } else {
        let pillsHtml = `
          <button type="button" class="inspector-wire-pill px-2.5 py-1 rounded-md border border-cyan-400 bg-cyan-500/20 text-cyan-300 font-bold hover:bg-cyan-500/30 transition-all flex items-center gap-1.5" data-wire-idx="-1">
            <span>✨ Show All Wires</span>
          </button>
        `;

        connections.forEach((conn, cIdx) => {
          pillsHtml += `
            <button type="button" class="inspector-wire-pill px-2.5 py-1 rounded-md border border-slate-700 bg-slate-800/80 text-slate-200 hover:border-cyan-400 hover:text-white transition-all flex items-center gap-1.5" data-wire-idx="${cIdx}">
              <span class="w-2.5 h-2.5 rounded-full inline-block shrink-0 shadow-sm" style="background-color: ${conn.color};"></span>
              <span>${this.escapeHtml(conn.from)} &rarr; ${this.escapeHtml(conn.to)}</span>
            </button>
          `;
        });

        pillsContainer.innerHTML = pillsHtml;

        // Wire click handler inside pills with toggle behavior
        pillsContainer.querySelectorAll('.inspector-wire-pill').forEach(btn => {
          btn.addEventListener('click', (e) => {
            const idx = parseInt(btn.dataset.wireIdx, 10);
            const target = (this.inspectorSelectedWire === idx) ? -1 : idx;
            this.inspectorSelectedWire = target;
            this.isolateInspectorWire(target, connections, svgContainer, pillsContainer, instructionText);
          });
        });
      }
    }

    // Interactive clicks on the SVG wires themselves inside modal!
    if (svgContainer) {
      const svgWires = svgContainer.querySelectorAll('.circuit-interactive-wire');
      svgWires.forEach((wireG, wIdx) => {
        wireG.style.cursor = 'pointer';
        wireG.addEventListener('click', (e) => {
          e.stopPropagation();
          const target = (this.inspectorSelectedWire === wIdx) ? -1 : wIdx;
          this.inspectorSelectedWire = target;
          this.isolateInspectorWire(target, connections, svgContainer, pillsContainer, instructionText);
        });
      });

      // Background click in modal resets to show all wires
      svgContainer.addEventListener('click', (e) => {
        if (!e.target.closest('.circuit-interactive-wire')) {
          this.inspectorSelectedWire = -1;
          this.isolateInspectorWire(-1, connections, svgContainer, pillsContainer, instructionText);
        }
      });
    }

    // If a specific wire was pre-selected, isolate it immediately
    if (this.inspectorSelectedWire >= 0 && connections.length > 0) {
      this.isolateInspectorWire(this.inspectorSelectedWire, connections, svgContainer, pillsContainer, instructionText);
    } else if (connections.length > 0 && instructionText) {
      instructionText.innerHTML = `Click any wire above or inside the diagram to isolate its exact circuit path and view pin-by-pin guidance.<br><span class="text-cyan-300 text-xs block mt-1">ऊपर किसी भी वायर बटन पर या डायग्राम में वायर पर क्लिक करके सर्किट पाथ और पिन कनेक्शन डिटेल्स देखें।</span>`;
    }

    modal.classList.remove('hidden');
    modal.style.zIndex = '9999';
  }

  isolateInspectorWire(wireIdx, connections, svgContainer, pillsContainer, instructionText) {
    if (!svgContainer) return;
    const svgWires = svgContainer.querySelectorAll('.circuit-interactive-wire');

    // Update pill active classes
    if (pillsContainer) {
      pillsContainer.querySelectorAll('.inspector-wire-pill').forEach(p => {
        const pIdx = parseInt(p.dataset.wireIdx, 10);
        if (pIdx === wireIdx) {
          p.className = 'inspector-wire-pill px-2.5 py-1 rounded-md border border-cyan-400 bg-cyan-500/30 text-white font-bold ring-1 ring-cyan-400 transition-all flex items-center gap-1.5 shadow-md shadow-cyan-500/20';
        } else {
          p.className = 'inspector-wire-pill px-2.5 py-1 rounded-md border border-slate-700 bg-slate-800/80 text-slate-300 hover:border-slate-500 transition-all flex items-center gap-1.5 opacity-70';
        }
      });
    }

    if (wireIdx === -1 || wireIdx >= connections.length) {
      // Show all wires
      svgWires.forEach(w => {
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
      if (instructionText) {
        instructionText.innerHTML = `Showing all ${connections.length} circuit connections. Click an individual wire to inspect pinout.<br><span class="text-cyan-300 text-xs block mt-1">सभी कनेक्शन दिखाए जा रहे हैं। पिन डिटेल्स देखने के लिए किसी भी वायर पर क्लिक करें।</span>`;
      }
      return;
    }

    // Isolate selected wire
    const conn = connections[wireIdx];
    const wireColor = conn.color || '#06b6d4';
    svgWires.forEach((w, idx) => {
      const corePath = w.querySelector('.wire-core-path') || (w.querySelectorAll('path').length > 1 ? w.querySelectorAll('path')[w.querySelectorAll('path').length - 1] : w.querySelector('path'));
      const glowPath = w.querySelector('.wire-glow-path') || w.querySelector('path');

      if (idx === wireIdx) {
        w.style.opacity = '1';
        w.style.setProperty('--wire-glow-color', wireColor);
        w.style.filter = `drop-shadow(0 0 12px ${wireColor}) drop-shadow(0 0 24px ${wireColor})`;
        w.classList.add('is-wire-active');
        w.classList.remove('is-wire-dimmed');
        if (corePath) corePath.style.strokeWidth = '4.8px';
        if (glowPath) {
          glowPath.style.strokeWidth = '16px';
          glowPath.style.strokeOpacity = '0.75';
        }
        if (w.parentNode) w.parentNode.appendChild(w); // bring to front
      } else {
        w.style.opacity = '0.15';
        w.style.filter = '';
        w.classList.remove('is-wire-active');
        w.classList.add('is-wire-dimmed');
        if (corePath) corePath.style.strokeWidth = '2.6px';
        if (glowPath) {
          glowPath.style.strokeWidth = '6.5px';
          glowPath.style.strokeOpacity = '0.22';
        }
      }
    });

    // Generate bilingual English + Hindi guidance
    const hindiGuidance = this.generateHindiWireGuidance(conn);
    if (instructionText) {
      instructionText.innerHTML = `
        <div class="flex items-center gap-2 mb-1.5">
          <span class="w-3 h-3 rounded-full shrink-0 shadow-sm" style="background-color: ${conn.color};"></span>
          <span class="font-mono font-bold text-cyan-300 text-sm">${this.escapeHtml(conn.from)} &rarr; ${this.escapeHtml(conn.to)}</span>
        </div>
        <div class="text-slate-100 mb-1.5 leading-relaxed">${this.escapeHtml(conn.note)}</div>
        <div class="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-200 text-xs">
          <span class="text-amber-300 font-bold font-sans">🇮🇳 हिंदी निर्देश:</span> ${hindiGuidance}
        </div>
      `;
    }
  }

  generateHindiWireGuidance(conn) {
    const from = (conn.from || '').toLowerCase();
    const to = (conn.to || '').toLowerCase();
    const note = (conn.note || '').toLowerCase();

    if (from.includes('gnd') || to.includes('gnd') || note.includes('ground')) {
      return `यह कॉमन ग्राउंड (0V) वायर है। इसे सही GND पिन में मजबूती से लगाएं ताकि दोनों सर्किट्स का वोल्टेज रेफरेंस सेम रहे।`;
    }
    if (from.includes('5v') || to.includes('5v') || from.includes('vcc') || to.includes('vcc') || note.includes('5v')) {
      return `यह +5V लॉजिक पावर वायर है। इसे बोर्ड के 5V पिन से कनेक्ट करें। शॉर्ट सर्किट से बचने के लिए बैटरी डिस्कनेक्ट करके लगाएं।`;
    }
    if (from.includes('12v') || to.includes('12v') || from.includes('vin') || to.includes('vin') || note.includes('battery') || note.includes('7.4v')) {
      return `यह हाई-करंट मोटर पावर वायर है। मोटर ड्राइवर के पावर टर्मिनल में टाइट स्क्रू करें और (+) पॉजिटिव व (-) नेगेटिव पोलैरिटी का ध्यान रखें।`;
    }
    if (from.includes('pwm') || to.includes('pwm') || from.includes('en') || to.includes('en') || note.includes('speed')) {
      return `यह PWM स्पीड कंट्रोल लाइन है। माइक्रोकंट्रोलर के एनालॉग/पल्स पिन से कनेक्ट करें ताकि मोटर/सर्वो की गति को कोड से कंट्रोल किया जा सके।`;
    }
    if (from.includes('trig') || to.includes('trig')) {
      return `यह अल्ट्रासोनिक ट्रिगर (Trig) पल्स वायर है। यह सोनिक पल्स भेजकर दूरी नापने के काम आता है।`;
    }
    if (from.includes('echo') || to.includes('echo')) {
      return `यह अल्ट्रासोनिक इको (Echo) रिटर्न वायर है। बाधा से टकराकर लौटने वाली पल्स को यह पिन रिसीव करता है।`;
    }
    if (from.includes('sda') || to.includes('sda') || from.includes('scl') || to.includes('scl') || note.includes('i2c')) {
      return `यह I2C बस कम्युनिकेशन वायर है (SDA डेटा, SCL क्लॉक)। इसे सही I2C पिन में लगाएं।`;
    }
    if (from.includes('motor') || to.includes('motor') || from.includes('out') || to.includes('out')) {
      return `यह मोटर आउटपुट वायर है। इसे मोटर के टर्मिनलों से स्क्रू द्वारा सुरक्षित कनेक्ट करें।`;
    }
    return `इस वायर को ${conn.from} से लेकर ${conn.to} तक ध्यानपूर्वक लगाएं और लूज कनेक्शन से बचें।`;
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
