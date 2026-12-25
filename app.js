
    const mecmuaIconTemplates = Object.freeze({
      radar: `
        <circle cx="12" cy="12" r="9" stroke="#10b981" stroke-opacity=".38"/>
        <circle cx="12" cy="12" r="5.8" stroke="#10b981" stroke-opacity=".28"/>
        <path class="radar-sweep" d="M12 12V3a9 9 0 0 1 9 9h-9Z" fill="#10b981" fill-opacity=".22" stroke="#10b981" stroke-width="1.3"/>
        <circle cx="12" cy="12" r="1.5" fill="#d4af37"/>
        <circle cx="17.5" cy="8" r="1" fill="#d4af37"/>
      `,
      ai: `
        <path d="M12 2.5 14.2 9.8 21.5 12l-7.3 2.2L12 21.5l-2.2-7.3L2.5 12l7.3-2.2L12 2.5Z" stroke="#d4af37" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="m19 2 .8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8L19 2Z" stroke="#10b981" stroke-width="1.2" stroke-linejoin="round"/>
        <circle class="ai-node-gold" cx="12" cy="12" r="2.1"/>
        <circle class="ai-node-emerald" cx="19" cy="5" r="1.15"/>
      `,
      water: `
        <ellipse class="water-ripple" cx="12" cy="20" rx="8" ry="1.7" stroke="#10b981" stroke-opacity=".55"/>
        <path class="water-drop" d="M12 2.8C9.8 6.1 5.9 10.1 5.9 14.2a6.1 6.1 0 0 0 12.2 0c0-4.1-3.9-8.1-6.1-11.4Z" fill="#10b981" fill-opacity=".15" stroke="#10b981" stroke-width="1.5"/>
        <path d="M9 15.1a3.1 3.1 0 0 0 3.1 3.1" stroke="#d4af37" stroke-width="1.5" stroke-linecap="round"/>
      `,
      wind: `
        <path class="wind-stream" d="M3 8h13.5a2.5 2.5 0 1 0-2.3-3.5" stroke="#10b981" stroke-width="1.7" stroke-linecap="round"/>
        <path class="wind-stream" d="M2 12h17a2.5 2.5 0 1 1-2.4 3.2" stroke="#d4af37" stroke-width="1.7" stroke-linecap="round"/>
        <path class="wind-stream" d="M4 16h7.5" stroke="#10b981" stroke-width="1.7" stroke-linecap="round"/>
      `,
      leaf: `
        <path class="leaf-blade" d="M20.5 3.5C12.2 3.3 5.2 5.8 4 11.6c-.7 3.3 1.5 5.7 4.7 5.2 6.4-1 10.5-6.2 11.8-13.3Z" fill="#10b981" fill-opacity=".16" stroke="#10b981" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M3 21c3.4-5.3 7.3-8.7 13.8-12.5" stroke="#d4af37" stroke-width="1.4" stroke-linecap="round"/>
        <path d="m9 15 .2-3.1m3.3.8 2.8.2" stroke="#10b981" stroke-width="1.1" stroke-linecap="round"/>
      `,
      sync: `
        <path d="M7.2 8.3a5.4 5.4 0 0 1 9.4-1.6l1.2 1.4" stroke="#10b981" stroke-width="1.6" stroke-linecap="round"/>
        <path d="m17.7 4.8.1 3.5-3.4-.2M16.8 15.7a5.4 5.4 0 0 1-9.4 1.6l-1.2-1.4" stroke="#d4af37" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="m6.3 19.2-.1-3.5 3.4.2" stroke="#10b981" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="ai-node-gold" cx="12" cy="12" r="1.7"/>
        <circle class="ai-node-emerald" cx="18.2" cy="6.5" r="1"/>
      `,
      drone: `
        <path d="M7.5 10.5h9l2.1 2.2-2.1 2.1h-9l-2.1-2.1 2.1-2.2Z" stroke="#f4efe6" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M9 10.3 7 6.5m8 3.8 2-3.8m-8 9.8-2 3.2m8-3.2 2 3.2" stroke="#10b981" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M4.5 5.5h5m5 0h5m-15 13h5m5 0h5" stroke="#d4af37" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="12" cy="12.7" r="1" fill="#10b981"/>
      `,
      field: `
        <path d="m4 6 6-2 4 3 6-1v12l-6 2-4-3-6 1V6Z" fill="#10b981" fill-opacity=".12" stroke="#10b981" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="m10 4 0 13m4-10v13" stroke="#d4af37" stroke-width="1.2"/>
        <circle cx="10" cy="10" r="1.2" fill="#f4efe6"/>
      `,
      download: `
        <path d="M5 3.5h9l4 4V20H5V3.5Z" stroke="#f4efe6" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M14 3.8v4h4m-6 3.2v6m-2.5-2.5L12 17l2.5-2.5" stroke="#10b981" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="12" cy="17" r=".8" fill="#d4af37"/>
      `,
      reset: `
        <path d="M5 8a8 8 0 1 1-1 6" stroke="#10b981" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M4 3.5v5h5" stroke="#d4af37" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="12" cy="12" r="2.2" stroke="#f4efe6" stroke-width="1.3"/>
      `
    });

    function mecmuaIconMarkup(name, modifier = '') {
      const template = mecmuaIconTemplates[name];
      if (!template) throw new RangeError(`Unknown MECMua icon: ${name}`);

      const classes = ['mecmua-icon', `mecmua-icon--${name}`, modifier].filter(Boolean).join(' ');
      return `<svg class="${classes}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${template}</svg>`;
    }

    function hydrateMecmuaIcons(root = document) {
      root.querySelectorAll('[data-mecmua-icon]').forEach(icon => {
        icon.outerHTML = mecmuaIconMarkup(
          icon.dataset.mecmuaIcon,
          icon.dataset.mecmuaClass || ''
        );
      });
    }

    function initializeWorkspaceTabs() {
      const main = document.querySelector('main.main-content');
      if (!main) throw new Error('Workspace main content is missing.');

      const mapProfileGrid = main.querySelector('.map-profile-grid');
      if (!mapProfileGrid) throw new Error('Workspace map and telemetry content is missing.');

      const mapCard = mapProfileGrid.querySelector('.map-card');
      const profileCard = mapProfileGrid.querySelector('.profile-card');
      const statsGrid = main.querySelector('.stats-grid');
      const automationGrid = main.querySelector('.two-col-grid');
      const rotationSection = main.querySelector('#rotationCards').closest('section');
      const aiNoteBox = profileCard.querySelector('.ai-note-box');
      const cameraButton = profileCard.querySelector('#openCameraModalButton');
      const syncBadge = document.getElementById('duoSyncBadge');
      const authControls = document.querySelector('.topbar .auth-controls');

      if (
        !main || !mapProfileGrid || !mapCard || !profileCard || !statsGrid ||
        !automationGrid || !rotationSection || !aiNoteBox ||
        !cameraButton || !syncBadge || !authControls
      ) {
        throw new Error('Workspace tab content could not be initialized.');
      }

      const navigation = document.createElement('nav');
      navigation.id = 'workspaceNavigation';
      navigation.className = 'workspace-navigation no-print';
      navigation.setAttribute('role', 'tablist');
      navigation.setAttribute('aria-label', 'Ana gezinme');
      navigation.innerHTML = `
        <div class="workspace-nav-brand">
          <img id="workspaceNavLogo" alt="MECMua">
          <span>MECMua</span>
        </div>
        <button type="button" class="workspace-tab" id="workspaceTabMap" role="tab" aria-controls="workspacePanelMap" aria-selected="true" tabindex="0" data-workspace-tab="map">
          <svg data-mecmua-icon="radar"></svg>
          <span data-tr="Harita" data-en="Map">Harita</span>
        </button>
        <button type="button" class="workspace-tab" id="workspaceTabTelemetry" role="tab" aria-controls="workspacePanelTelemetry" aria-selected="false" tabindex="-1" data-workspace-tab="telemetry">
          <svg data-mecmua-icon="water"></svg>
          <span data-tr="Telemetri" data-en="Telemetry">Telemetri</span>
        </button>
        <button type="button" class="workspace-tab" id="workspaceTabAi" role="tab" aria-controls="workspacePanelAi" aria-selected="false" tabindex="-1" data-workspace-tab="ai">
          <svg data-mecmua-icon="ai"></svg>
          <span data-tr="MECMuAİ" data-en="MECMuAİ">MECMuAİ</span>
        </button>
        <button type="button" class="workspace-tab" id="workspaceTabFinance" role="tab" aria-controls="workspacePanelFinance" aria-selected="false" tabindex="-1" data-workspace-tab="finance">
          <svg data-mecmua-icon="leaf"></svg>
          <span data-tr="Finans" data-en="Finance">Finans</span>
        </button>
        <button type="button" class="workspace-tab" id="workspaceTabSettings" role="tab" aria-controls="workspacePanelSettings" aria-selected="false" tabindex="-1" data-workspace-tab="settings">
          <svg data-mecmua-icon="sync"></svg>
          <span data-tr="Ayarlar" data-en="Settings">Ayarlar</span>
        </button>
        <button type="button" class="workspace-tab" id="workspaceTabSupport" role="tab" aria-controls="workspacePanelSupport" aria-selected="false" tabindex="-1" data-workspace-tab="support">
          <svg data-mecmua-icon="wind"></svg>
          <span data-tr="Destek" data-en="Support">Destek</span>
        </button>
      `;
      const navigationBackdrop = document.createElement('button');
      navigationBackdrop.type = 'button';
      navigationBackdrop.id = 'workspaceNavigationBackdrop';
      navigationBackdrop.className = 'workspace-nav-backdrop no-print';
      navigationBackdrop.setAttribute('aria-label', 'Menüyü kapat');
      navigation.querySelector('#workspaceNavLogo').src = document.getElementById('brandLogo').src;
      main.before(navigationBackdrop, navigation);
      const offlineBanner = document.createElement('div');
      offlineBanner.id = 'offlineSyncBanner';
      offlineBanner.className = 'offline-sync-banner no-print';
      offlineBanner.setAttribute('role', 'status');
      offlineBanner.hidden = true;
      document.body.append(offlineBanner);

      const logoToggle = document.getElementById('logoBox');
      const topbar = document.querySelector('.topbar');

      function updateNavigationOffset() {
        document.documentElement.style.setProperty(
          '--workspace-header-height',
          `${topbar.getBoundingClientRect().height}px`
        );
      }
      if (window.ResizeObserver) {
        new ResizeObserver(updateNavigationOffset).observe(topbar);
      }
      window.updateWorkspaceNavigationOffset = updateNavigationOffset;

      function setNavigationOpen(isOpen, restoreFocus = false) {
        document.body.classList.toggle('workspace-navigation-open', isOpen);
        logoToggle.setAttribute('aria-expanded', String(isOpen));
        updateNavigationLabels();
        if (restoreFocus) logoToggle.focus();
      }

      function updateNavigationLabels() {
        const isEnglish = document.documentElement.lang === 'en';
        const isOpen = document.body.classList.contains('workspace-navigation-open');
        const label = isOpen
          ? (isEnglish ? 'Close menu' : 'Ana menüyü kapat')
          : (isEnglish ? 'Open menu' : 'Ana menüyü aç');
        logoToggle.setAttribute('aria-label', label);
        logoToggle.title = label;
        navigationBackdrop.setAttribute('aria-label', isEnglish ? 'Close menu' : 'Menüyü kapat');
      }

      window.updateWorkspaceNavigationLabels = updateNavigationLabels;
      updateNavigationLabels();
      logoToggle.addEventListener('click', () => {
        setNavigationOpen(!document.body.classList.contains('workspace-navigation-open'));
      });
      topbar.addEventListener('click', event => {
        if (
          document.body.classList.contains('workspace-navigation-open') &&
          !logoToggle.contains(event.target)
        ) {
          setNavigationOpen(false);
        }
      });
      navigationBackdrop.addEventListener('click', () => setNavigationOpen(false, true));
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && document.body.classList.contains('workspace-navigation-open')) {
          setNavigationOpen(false, true);
        }
      });

      const panelNames = ['map', 'telemetry', 'ai', 'finance', 'settings', 'support'];
      const panels = Object.fromEntries(panelNames.map(name => {
        const panel = document.createElement('section');
        panel.id = `workspacePanel${name[0].toUpperCase()}${name.slice(1)}`;
        panel.className = 'workspace-tab-panel';
        panel.dataset.workspacePanel = name;
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', `workspaceTab${name[0].toUpperCase()}${name.slice(1)}`);
        panel.tabIndex = 0;
        panel.hidden = name !== 'map';
        return [name, panel];
      }));
      main.append(...Object.values(panels));

      const settingsCard = document.createElement('section');
      settingsCard.className = 'card card-padded workspace-settings-card';
      settingsCard.innerHTML = `
        <h2 class="workspace-settings-title">
          <svg data-mecmua-icon="sync"></svg>
          <span data-tr="Hesap ve cihaz" data-en="Account and device">Hesap ve cihaz</span>
        </h2>
        <div class="workspace-account-controls" id="workspaceAccountControls"></div>
        <div class="workspace-device-info">
          <strong data-tr="Cihaz bilgisi" data-en="Device information">Cihaz bilgisi</strong>
          <span id="workspaceDeviceInfo" aria-live="polite"></span>
        </div>
      `;
      const supportCard = document.createElement('section');
      supportCard.className = 'card card-padded support-chat-card';
      supportCard.setAttribute('aria-labelledby', 'supportChatTitle');
      supportCard.innerHTML = `
        <div class="workspace-settings-title">
          <svg data-mecmua-icon="wind"></svg>
          <span data-tr="Destek mesajları" data-en="Support messages" id="supportChatTitle">Destek mesajları</span>
          <button type="button" class="btn-auth-secondary" id="supportChatRefresh" data-tr="Yenile" data-en="Refresh">Yenile</button>
        </div>
        <p class="ai-analysis-status" id="supportChatStatus" role="status" aria-live="polite"></p>
        <div class="support-chat-messages" id="supportChatMessages" role="log" aria-live="polite"></div>
        <form class="support-chat-form" id="supportChatForm">
          <label for="supportChatInput" data-tr="Mesajınız" data-en="Your message">Mesajınız</label>
          <textarea id="supportChatInput" maxlength="4000" required></textarea>
          <button type="submit" class="btn-coordinate" id="supportChatSend" data-tr="Yöneticiye gönder" data-en="Send to admin">Yöneticiye gönder</button>
        </form>
        <section class="admin-support-messages hidden" id="adminSupportMessages" aria-label="Destek mesajları"></section>
      `;

      const photoEntry = document.createElement('section');
      photoEntry.className = 'card card-padded ai-photo-entry';
      photoEntry.innerHTML = `
        <h2 class="section-title" data-tr="Saha fotoğrafı analizi" data-en="Field photo analysis">Saha fotoğrafı analizi</h2>
        <p class="section-sub" data-tr="Kamerayı açın veya saha fotoğrafını seçip Gemini ile analiz edin." data-en="Open the camera or choose a field photo to analyze with Gemini.">Kamerayı açın veya saha fotoğrafını seçip Gemini ile analiz edin.</p>
      `;

      const questionCard = document.createElement('section');
      questionCard.className = 'card card-padded ai-question-card';
      questionCard.innerHTML = `
        <h2 class="section-title" data-tr="Çiftçi Modu · MECMuAİ'ye Sor" data-en="Farmer Mode · Ask MECMuAİ">Çiftçi Modu · MECMuAİ'ye Sor</h2>
        <p class="section-sub" data-tr="Tarlanıza ve güncel ölçümlere göre yanıt alın. Mikrofonla Türkçe sorun." data-en="Ask in Turkish by voice and get answers based on your field and current readings.">Tarlanıza ve güncel ölçümlere göre yanıt alın. Mikrofonla Türkçe sorun.</p>
        <form id="aiQuestionForm" class="ai-question-form">
          <label for="aiQuestionInput" data-tr="Sorunuz" data-en="Your question">Sorunuz</label>
          <textarea id="aiQuestionInput" maxlength="4000" required placeholder="Örneğin: Bu hafta sulama yapmalı mıyım?"></textarea>
          <div class="ai-question-actions">
            <button type="button" class="btn-auth-secondary voice-question-button" id="aiQuestionMic" aria-label="Türkçe sesli soru">
              <svg data-mecmua-icon="wind"></svg><span data-tr="Sesli sor" data-en="Ask by voice">Sesli sor</span>
            </button>
            <button type="submit" class="btn-coordinate" id="aiQuestionSubmit"><svg data-mecmua-icon="ai"></svg><span data-tr="MECMuAİ'ye sor" data-en="Ask MECMuAİ">MECMuAİ'ye sor</span></button>
          </div>
        </form>
        <p class="ai-analysis-status" id="aiQuestionStatus" role="status" aria-live="polite"></p>
        <div class="ai-analysis-output hidden" id="aiQuestionResult"><strong class="ai-analysis-title">MECMuAİ</strong><p id="aiQuestionText"></p></div>
      `;

      const usageSection = document.createElement('section');
      usageSection.className = 'card card-padded ai-usage-card';
      usageSection.innerHTML = `
        <h2 class="section-title" data-tr="Paket ve kullanım kotası" data-en="Plan & usage">Paket ve kullanım kotası</h2>
        <p class="ai-analysis-status" id="aiUsageStatus" role="status" aria-live="polite"></p>
        <div class="finance-summary-grid">
          <article><span data-tr="Paket" data-en="Plan">Paket</span><strong id="aiUsagePlan">—</strong></article>
          <article><span data-tr="Kalan günlük AI mesajı" data-en="Daily AI messages remaining">Kalan günlük AI mesajı</span><strong id="aiUsageDaily">—</strong></article>
          <article><span data-tr="Kalan aylık ayrıntılı rapor" data-en="Monthly detailed reports remaining">Kalan aylık ayrıntılı rapor</span><strong id="aiUsageMonthly">—</strong></article>
        </div>
        <label for="aiStorageProgress" data-tr="Kullanılan depolama" data-en="Storage used">Kullanılan depolama</label>
        <progress id="aiStorageProgress" max="100" value="0" style="width:100%;accent-color:#10b981"></progress>
        <p class="telemetry-panel-status" id="aiStorageLabel"></p>
        <button type="button" class="btn-auth-secondary no-print" id="refreshAiUsage" data-tr="Kotaları yenile" data-en="Refresh usage">Kotaları yenile</button>
      `;

      const monthlyReportSection = document.createElement('section');
      monthlyReportSection.className = 'card card-padded monthly-ai-report-card';
      monthlyReportSection.innerHTML = `
        <h2 class="section-title" data-tr="Ayrıntılı Aylık Rapor" data-en="Detailed monthly report">Ayrıntılı Aylık Rapor</h2>
        <p class="section-sub" data-tr="Seçili parselin ölçüm, NDVI, maliyet, karbon kanıtı ve saha notlarını bir araya getirir; aylık rapor kotasından düşer." data-en="Combines selected-field readings, NDVI, costs, carbon evidence and field notes; uses one monthly report credit.">Seçili parselin ölçüm, NDVI, maliyet, karbon kanıtı ve saha notlarını bir araya getirir; aylık rapor kotasından düşer.</p>
        <label for="monthlyReportMonth" data-tr="Rapor ayı" data-en="Report month">Rapor ayı</label>
        <input class="form-control" id="monthlyReportMonth" type="month" required>
        <button type="button" class="btn-coordinate no-print" id="monthlyReportButton" data-tr="Ayrıntılı Aylık Rapor Üret" data-en="Generate detailed monthly report">Ayrıntılı Aylık Rapor Üret</button>
        <p class="ai-analysis-status" id="monthlyReportStatus" role="status" aria-live="polite"></p>
        <div class="ai-analysis-output hidden" id="monthlyReportResult"><strong class="ai-analysis-title" id="monthlyReportTitle"></strong><p id="monthlyReportText"></p></div>
        <h3 class="section-title" data-tr="Kayıtlı raporlar" data-en="Saved reports">Kayıtlı raporlar</h3>
        <div class="telemetry-history-list" id="monthlyReportHistory"></div>
      `;

      const diagnosisSection = document.createElement('section');
      diagnosisSection.className = 'card card-padded diagnosis-timeline';
      diagnosisSection.innerHTML = `
        <h2 class="section-title" data-tr="Teşhis Zaman Çizelgesi" data-en="Diagnosis timeline">Teşhis Zaman Çizelgesi</h2>
        <p class="section-sub" data-tr="Fotoğraf analizleri seçili tarlaya göre saklanır ve önceki durumla karşılaştırılır." data-en="Photo analyses are saved for the selected field and compared with previous findings.">Fotoğraf analizleri seçili tarlaya göre saklanır ve önceki durumla karşılaştırılır.</p>
        <p class="telemetry-panel-status" id="diagnosisTimelineStatus" role="status" aria-live="polite"></p>
        <div class="diagnosis-comparison" id="diagnosisComparison"></div>
        <div class="diagnosis-timeline-list" id="diagnosisTimelineList"></div>
      `;

      const alertSection = document.createElement('section');
      alertSection.className = 'card card-padded field-alerts-card';
      alertSection.innerHTML = `
        <div class="telemetry-section-heading">
          <div><h2 class="section-title" data-tr="Saha Uyarıları" data-en="Field alerts">Saha Uyarıları</h2>
          <p class="section-sub" data-tr="Don, kuvvetli rüzgâr ve kritik toprak nemi eşiklerini izler." data-en="Monitors frost, high wind and critical soil moisture thresholds.">Don, kuvvetli rüzgâr ve kritik toprak nemi eşiklerini izler.</p></div>
          <button type="button" class="btn-auth-secondary" id="enableFieldNotifications" data-tr="Bildirimleri aç" data-en="Enable notifications">Bildirimleri aç</button>
        </div>
        <div class="field-alert-list" id="fieldAlertList" aria-live="polite"></div>
      `;

      const historySection = document.createElement('section');
      historySection.className = 'card card-padded telemetry-history-card';
      historySection.innerHTML = `
        <h2 class="section-title" data-tr="Geçmiş & Karşılaştırma" data-en="History & comparison">Geçmiş & Karşılaştırma</h2>
        <p class="section-sub" data-tr="Günlük NDVI, toprak nemi, sıcaklık ve rüzgâr ölçümlerini karşılaştırın." data-en="Compare daily NDVI, soil moisture, temperature and wind readings.">Günlük NDVI, toprak nemi, sıcaklık ve rüzgâr ölçümlerini karşılaştırın.</p>
        <div class="telemetry-chart" id="telemetryHistoryChart" role="img" aria-label="Telemetri geçmişi grafiği"></div>
        <div class="telemetry-history-list" id="telemetryHistoryList"></div>
        <p class="telemetry-panel-status" id="telemetryHistoryStatus" role="status" aria-live="polite"></p>
      `;

      const seasonalSection = document.createElement('section');
      seasonalSection.className = 'card card-padded seasonal-outlook-card';
      seasonalSection.innerHTML = `
        <div class="telemetry-section-heading">
          <div>
            <h2 class="section-title" data-tr="45 Günlük Sezonluk Görünüm" data-en="45-day seasonal outlook">45 Günlük Sezonluk Görünüm</h2>
            <p class="section-sub" data-tr="İlk 16 gün hava modeli tahmini; devamı geçmiş yılların tarihsel eğilimidir." data-en="The first 16 days are forecast-model data; the remaining days show historical seasonal trends.">İlk 16 gün hava modeli tahmini; devamı geçmiş yılların tarihsel eğilimidir.</p>
          </div>
          <button type="button" class="btn-auth-secondary" id="refreshSeasonalForecast" data-tr="Görünümü yenile" data-en="Refresh outlook">Görünümü yenile</button>
        </div>
        <p class="telemetry-panel-status" id="seasonalForecastStatus" role="status" aria-live="polite"></p>
        <div class="telemetry-history-list" id="seasonalForecastTable"></div>
      `;

      const carbonSection = document.createElement('section');
      carbonSection.className = 'card card-padded carbon-evidence-card';
      carbonSection.innerHTML = `
        <h2 class="section-title" data-tr="Karbon Tarımı & Kanıt Defteri" data-en="Carbon farming & evidence log">Karbon Tarımı & Kanıt Defteri</h2>
        <p class="section-sub" data-tr="NDTI ve CRC kayıtları doğrudan uydu ölçümü değilse Model / Tahmin olarak gösterilir. Uydu kaynağını yalnızca doğrulanmış ölçümlerde seçin." data-en="NDTI and CRC entries are labeled Model / Forecast unless they are actual satellite measurements. Select satellite only for verified measurements.">NDTI ve CRC kayıtları doğrudan uydu ölçümü değilse Model / Tahmin olarak gösterilir. Uydu kaynağını yalnızca doğrulanmış ölçümlerde seçin.</p>
        <form id="carbonEvidenceForm" class="finance-entry-form">
          <label for="carbonActivity" data-tr="Uygulama türü" data-en="Practice">Uygulama türü</label>
          <select class="form-control" id="carbonActivity" required>
            <option value="stubble_retention">Anız koruma</option>
            <option value="minimum_tillage">Minimum toprak işleme</option>
            <option value="green_manure">Yeşil gübreleme</option>
          </select>
          <label for="carbonDate" data-tr="Tarih" data-en="Date">Tarih</label>
          <input class="form-control" id="carbonDate" type="date" required>
          <label for="carbonNdti" data-tr="NDTI (-1 ile 1)" data-en="NDTI (-1 to 1)">NDTI (-1 ile 1)</label>
          <input class="form-control" id="carbonNdti" type="number" min="-1" max="1" step="0.01">
          <label for="carbonCrc" data-tr="CRC (%)" data-en="CRC (%)">CRC (%)</label>
          <input class="form-control" id="carbonCrc" type="number" min="0" max="100" step="0.1">
          <label for="carbonSource" data-tr="Veri kaynağı" data-en="Data source">Veri kaynağı</label>
          <select class="form-control" id="carbonSource">
            <option value="model">Model / Tahmin</option>
            <option value="satellite">Uydu ölçümü</option>
          </select>
          <label for="carbonPhotoUrl" data-tr="Kanıt fotoğrafı HTTPS bağlantısı" data-en="Evidence photo HTTPS URL">Kanıt fotoğrafı HTTPS bağlantısı</label>
          <input class="form-control" id="carbonPhotoUrl" type="url" maxlength="2048">
          <label for="carbonNote" data-tr="Kanıt notu" data-en="Evidence note">Kanıt notu</label>
          <textarea class="form-control" id="carbonNote" maxlength="2000"></textarea>
          <button class="btn-coordinate" type="submit" id="saveCarbonEvidence" data-tr="Kanıt kaydı ekle" data-en="Add evidence">Kanıt kaydı ekle</button>
        </form>
        <p class="telemetry-panel-status" id="carbonEvidenceStatus" role="status" aria-live="polite"></p>
        <div class="telemetry-history-list" id="carbonEvidenceList"></div>
      `;

      const financeSection = document.createElement('section');
      financeSection.className = 'card card-padded finance-workspace';
      financeSection.innerHTML = `
        <h2 class="section-title" data-tr="Hasat, Maliyet & Kâr/Zarar" data-en="Harvest, costs & profit/loss">Hasat, Maliyet & Kâr/Zarar</h2>
        <p class="section-sub" data-tr="Gelir ve giderlerinizi seçili tarla bazında takip edin." data-en="Track income and expenses for the selected field.">Gelir ve giderlerinizi seçili tarla bazında takip edin.</p>
        <div class="finance-summary-grid">
          <article><span data-tr="Toplam Gider" data-en="Total expenses">Toplam Gider</span><strong id="financeTotalExpense">₺0</strong></article>
          <article><span data-tr="Toplam Gelir" data-en="Total income">Toplam Gelir</span><strong id="financeTotalIncome">₺0</strong></article>
          <article><span data-tr="Net Kâr/Zarar" data-en="Net profit/loss">Net Kâr/Zarar</span><strong id="financeNetTotal">₺0</strong></article>
          <article><span data-tr="Dekar başına maliyet" data-en="Cost per decare">Dekar başına maliyet</span><strong id="financeCostPerDecare">₺0</strong></article>
          <article><span data-tr="Dekar başına kâr/zarar" data-en="Profit/loss per decare">Dekar başına kâr/zarar</span><strong id="financePerDecare">₺0</strong></article>
        </div>
        <form id="financeEntryForm" class="finance-entry-form">
          <label for="financeEntryType" data-tr="Kayıt türü" data-en="Entry type">Kayıt türü</label>
          <select class="form-control" id="financeEntryType" required><option value="expense">Gider</option><option value="income">Gelir</option></select>
          <label for="financeCategory" data-tr="Kategori" data-en="Category">Kategori</label>
          <select class="form-control" id="financeCategory" required>
            <option value="ilaç">İlaç</option><option value="gübre">Gübre</option><option value="mazot">Mazot</option><option value="sulama">Sulama</option><option value="dron">Dron</option><option value="işçilik">İşçilik</option><option value="hasat">Hasat</option><option value="diğer">Diğer</option>
          </select>
          <label for="financeAmount" data-tr="Tutar (₺)" data-en="Amount (₺)">Tutar (₺)</label>
          <input class="form-control" id="financeAmount" type="number" min="0.01" step="0.01" required>
          <label for="financeArea" data-tr="Alan (dekar)" data-en="Area (decare)">Alan (dekar)</label>
          <input class="form-control" id="financeArea" type="number" min="0.001" step="0.001" required>
          <label for="financeDate" data-tr="Tarih" data-en="Date">Tarih</label>
          <input class="form-control" id="financeDate" type="date" required>
          <label for="financeNote" data-tr="Not" data-en="Note">Not</label>
          <input class="form-control" id="financeNote" type="text" maxlength="1000">
          <button class="btn-coordinate" type="submit" id="financeSaveButton" data-tr="Kaydı ekle" data-en="Add entry">Kaydı ekle</button>
        </form>
        <p class="telemetry-panel-status" id="financeStatus" role="status" aria-live="polite"></p>
        <div class="finance-entry-list" id="financeEntryList"></div>
      `;

      const teamSection = document.createElement('section');
      teamSection.className = 'card card-padded field-team-card';
      teamSection.innerHTML = `
        <h2 class="section-title" data-tr="Parsel Ekibi" data-en="Field team">Parsel Ekibi</h2>
        <p class="section-sub" data-tr="Parsel sahibi, en fazla 4 gözlemci davet edebilir. Ekip üyeleri saha notu ve fotoğraf ekleyebilir; finans ve parsel ayarlarını değiştiremez." data-en="Field owners can invite up to 4 observers. Team members can add field notes and photos, but cannot change finances or field settings.">Parsel sahibi, en fazla 4 gözlemci davet edebilir. Ekip üyeleri saha notu ve fotoğraf ekleyebilir; finans ve parsel ayarlarını değiştiremez.</p>
        <form id="fieldMemberForm" class="finance-entry-form">
          <label for="fieldMemberEmail" data-tr="Kayıtlı kullanıcı e-postası" data-en="Registered user email">Kayıtlı kullanıcı e-postası</label>
          <input class="form-control" id="fieldMemberEmail" type="email" required>
          <label for="fieldMemberRole" data-tr="Rol" data-en="Role">Rol</label>
          <select class="form-control" id="fieldMemberRole"><option value="observer">Gözlemci</option><option value="manager">Yönetici</option></select>
          <button class="btn-coordinate no-print" type="submit" id="inviteFieldMember" data-tr="Ekip üyesi ekle" data-en="Add team member">Ekip üyesi ekle</button>
        </form>
        <p class="telemetry-panel-status" id="fieldTeamStatus" role="status" aria-live="polite"></p>
        <div class="telemetry-history-list" id="fieldMemberList"></div>
      `;

      panels.map.append(mapCard);
      panels.telemetry.append(statsGrid, profileCard, alertSection, historySection, seasonalSection, carbonSection, automationGrid, rotationSection);
      panels.ai.append(aiNoteBox, usageSection, monthlyReportSection, questionCard, photoEntry, diagnosisSection);
      photoEntry.append(cameraButton);
      panels.finance.append(financeSection);
      panels.settings.append(settingsCard, teamSection);
      panels.support.append(supportCard);
      settingsCard.querySelector('#workspaceAccountControls').append(syncBadge, authControls);
      mapProfileGrid.remove();

      const supportChatForm = supportCard.querySelector('#supportChatForm');
      const supportChatInput = supportCard.querySelector('#supportChatInput');
      const supportChatSend = supportCard.querySelector('#supportChatSend');
      const supportChatStatus = supportCard.querySelector('#supportChatStatus');
      const supportChatMessages = supportCard.querySelector('#supportChatMessages');
      const adminSupportMessages = supportCard.querySelector('#adminSupportMessages');
      let supportTabActivated = false;

      function renderSupportMessages(messages) {
        supportChatMessages.replaceChildren();
        if (!messages.length) {
          supportChatMessages.textContent = document.documentElement.lang === 'en'
            ? 'No messages yet. Send a message to the MECMua team.'
            : 'Henüz mesaj yok. MECMua ekibine mesaj gönderebilirsiniz.';
          return;
        }

        for (const message of messages) {
          const item = document.createElement('article');
          item.className = 'support-chat-message';
          item.dataset.role = message.sender_role;
          const sender = document.createElement('strong');
          sender.textContent = message.sender_role === 'admin'
            ? (document.documentElement.lang === 'en' ? 'MECMua support' : 'MECMua Yönetimi')
            : (document.documentElement.lang === 'en' ? 'You' : 'Siz');
          const content = document.createElement('div');
          content.textContent = message.message;
          const time = document.createElement('time');
          time.dateTime = message.created_at;
          time.textContent = new Date(message.created_at).toLocaleString();
          item.append(sender, content, time);
          supportChatMessages.append(item);
        }
        supportChatMessages.scrollTop = supportChatMessages.scrollHeight;
      }

      function renderAdminSupportMessages(messages) {
        adminSupportMessages.replaceChildren();
        const threads = new Map();
        for (const message of messages) {
          if (!threads.has(message.user_id)) threads.set(message.user_id, []);
          threads.get(message.user_id).push(message);
        }
        if (threads.size === 0) {
          adminSupportMessages.textContent = document.documentElement.lang === 'en'
            ? 'No support messages have been received.'
            : 'Henüz destek mesajı alınmadı.';
          return;
        }

        for (const [userId, thread] of threads) {
          const item = document.createElement('article');
          item.className = 'support-chat-thread';
          const heading = document.createElement('h3');
          heading.textContent = `${document.documentElement.lang === 'en' ? 'User' : 'Kullanıcı'} · ${userId}`;
          item.append(heading);
          const unread = thread.some(message =>
            message.sender_role === 'user' && !message.is_read
          );
          const readButton = document.createElement('button');
          readButton.type = 'button';
          readButton.className = 'btn-auth-secondary';
          readButton.textContent = document.documentElement.lang === 'en'
            ? (unread ? 'Mark as read' : 'Read')
            : (unread ? 'Okundu işaretle' : 'Okundu');
          readButton.disabled = !unread;
          readButton.addEventListener('click', async () => {
            readButton.disabled = true;
            try {
              await window.MECMuaAuth.markAdminMessagesRead(userId);
              await refreshSupportMessages();
            } catch (error) {
              console.error('Could not mark support messages as read:', error);
              supportChatStatus.textContent = error.message || String(error);
              supportChatStatus.classList.add('error');
              readButton.disabled = false;
            }
          });
          item.append(readButton);
          for (const message of thread) {
            const bubble = document.createElement('div');
            bubble.className = 'support-chat-message';
            bubble.dataset.role = message.sender_role;
            const sender = document.createElement('strong');
            sender.textContent = message.sender_role === 'admin'
              ? 'MECMua Yönetimi'
              : 'Kullanıcı';
            const content = document.createElement('div');
            content.textContent = message.message;
            const time = document.createElement('time');
            time.dateTime = message.created_at;
            time.textContent = new Date(message.created_at).toLocaleString();
            bubble.append(sender, content, time);
            item.append(bubble);
          }
          const replyForm = document.createElement('form');
          replyForm.className = 'support-chat-form';
          const replyInput = document.createElement('textarea');
          replyInput.maxLength = 4000;
          replyInput.required = true;
          replyInput.setAttribute('aria-label', document.documentElement.lang === 'en'
            ? 'Reply to user'
            : 'Kullanıcıya yanıt');
          const replyButton = document.createElement('button');
          replyButton.type = 'submit';
          replyButton.className = 'btn-coordinate';
          replyButton.textContent = document.documentElement.lang === 'en' ? 'Send reply' : 'Yanıt gönder';
          replyForm.append(replyInput, replyButton);
          replyForm.addEventListener('submit', async event => {
            event.preventDefault();
            replyButton.disabled = true;
            try {
              await window.MECMuaAuth.sendAdminReply(userId, replyInput.value);
              await refreshSupportMessages();
            } catch (error) {
              console.error('Could not send support reply:', error);
              supportChatStatus.textContent = error.message || String(error);
              supportChatStatus.classList.add('error');
              replyButton.disabled = false;
            }
          });
          item.append(replyForm);
          adminSupportMessages.append(item);
        }
      }

      function buildSupportMessageMetadata() {
        const coordinates = Array.isArray(selectedCoordinates) ? selectedCoordinates : [];
        const region = regionsData[currentRegionKey];
        const forecast = latestAgronomyData.forecast || {};
        const nativePlatform = window.Capacitor?.getPlatform?.();
        const userAgent = navigator.userAgent || '';
        const platform = nativePlatform && nativePlatform !== 'web'
          ? nativePlatform
          : /iPhone|iPad|iPod/i.test(userAgent)
            ? 'iOS'
            : /Android/i.test(userAgent)
              ? 'Android'
              : 'Web';
        const finiteValue = value => Number.isFinite(value) ? value : null;

        return {
          fieldName: activeAssignedField?.field_name || region?.tr?.name || currentRegionKey,
          regionName: region?.tr?.name || currentRegionKey,
          coordinates: {
            latitude: finiteValue(Number(coordinates[0])),
            longitude: finiteValue(Number(coordinates[1]))
          },
          device: {
            platform,
            userAgent,
            viewport: `${window.innerWidth} × ${window.innerHeight}`
          },
          weather: {
            temperatureC: finiteValue(latestLiveMetrics.temp ?? forecast.temperature),
            humidityPercent: finiteValue(latestLiveMetrics.humidity ?? forecast.humidity),
            windSpeedKmh: finiteValue(latestLiveMetrics.wind ?? forecast.windSpeedKmh)
          }
        };
      }

      async function refreshSupportMessages() {
        if (!supportTabActivated) return;
        if (!window.MECMuaAuth?.user) {
          supportChatForm.hidden = true;
          adminSupportMessages.classList.add('hidden');
          supportChatMessages.classList.remove('hidden');
          supportChatStatus.textContent = document.documentElement.lang === 'en'
            ? 'Sign in to message the admin team.'
            : 'Yöneticilere mesaj göndermek için giriş yapın.';
          return;
        }

        supportChatForm.hidden = authUserIsAdmin;
        supportChatMessages.classList.toggle('hidden', authUserIsAdmin);
        adminSupportMessages.classList.toggle('hidden', !authUserIsAdmin);
        supportChatStatus.textContent = document.documentElement.lang === 'en'
          ? 'Loading messages…'
          : 'Mesajlar yükleniyor…';
        try {
          if (authUserIsAdmin) {
            const messages = await window.MECMuaAuth.listAdminMessages();
            renderAdminSupportMessages(messages);
          } else {
            const messages = await window.MECMuaAuth.listMyAdminMessages();
            renderSupportMessages(messages);
          }
          supportChatStatus.textContent = '';
          supportChatStatus.classList.remove('error');
        } catch (error) {
          console.error('Could not load support messages:', error);
          supportChatStatus.textContent = error.message || String(error);
          supportChatStatus.classList.add('error');
        }
      }

      supportChatForm.addEventListener('submit', async event => {
        event.preventDefault();
        supportChatSend.disabled = true;
        try {
          await window.MECMuaAuth.sendAdminMessage(
            supportChatInput.value,
            buildSupportMessageMetadata()
          );
          supportChatInput.value = '';
          supportChatStatus.classList.remove('error');
          await refreshSupportMessages();
          supportChatStatus.textContent = document.documentElement.lang === 'en'
            ? 'Message sent to the admin team.'
            : 'Mesaj yöneticilere gönderildi.';
        } catch (error) {
          console.error('Could not send support message:', error);
          supportChatStatus.textContent = error.message || String(error);
          supportChatStatus.classList.add('error');
        } finally {
          supportChatSend.disabled = false;
        }
      });

      supportCard.querySelector('#supportChatRefresh').addEventListener('click', refreshSupportMessages);
      window.addEventListener('mecmua-auth-state', () => {
        if (supportTabActivated) refreshSupportMessages();
      });
      window.setInterval(() => {
        if (supportTabActivated && !document.hidden && window.MECMuaAuth?.user) {
          refreshSupportMessages();
        }
      }, 15000);
      window.refreshMecmuaSupportMessages = () => {
        if (!supportTabActivated) return Promise.resolve();
        return refreshSupportMessages();
      };

      document.getElementById('aiQuestionForm').addEventListener('submit', submitAiQuestion);
      document.getElementById('aiQuestionMic').addEventListener('click', startAiVoiceInput);
      document.getElementById('financeEntryForm').addEventListener('submit', saveFinanceEntry);
      document.getElementById('enableFieldNotifications').addEventListener('click', requestFieldNotifications);
      window.addEventListener('mecmua-auth-state', () => refreshAdvancedWorkspace());
      document.getElementById('financeDate').value = new Date().toISOString().slice(0, 10);
      window.addEventListener('mecmua-field-selected', () => {
        const area = fieldAreaInDecares();
        if (area) document.getElementById('financeArea').value = String(area);
        refreshAdvancedWorkspace();
        window.updateWorkspacePermissions?.();
      });
      window.addEventListener('mecmua-offline-queue-change', updateOfflineQueueBadge);
      window.refreshAdvancedWorkspace = refreshAdvancedWorkspace;

      const fieldMemberForm = document.getElementById('fieldMemberForm');
      const monthlyReportMonth = document.getElementById('monthlyReportMonth');
      const monthlyReportButton = document.getElementById('monthlyReportButton');
      const aiUsageStatus = document.getElementById('aiUsageStatus');
      monthlyReportMonth.value = new Date().toISOString().slice(0, 7);
      document.getElementById('carbonDate').value = new Date().toISOString().slice(0, 10);
      document.getElementById('carbonEvidenceForm').addEventListener('submit', async event => {
        event.preventDefault();
        const button = document.getElementById('saveCarbonEvidence');
        if (!activeAssignedField?.id) {
          document.getElementById('carbonEvidenceStatus').textContent = currentLang === 'tr'
            ? 'Önce bir parsel seçin.'
            : 'Select a field first.';
          return;
        }
        button.disabled = true;
        try {
          await window.MECMuaAuth.createCarbonEvidence({
            field_id: activeAssignedField.id,
            activity_type: document.getElementById('carbonActivity').value,
            evidence_date: document.getElementById('carbonDate').value,
            ndti_value: document.getElementById('carbonNdti').value,
            crc_value: document.getElementById('carbonCrc').value,
            source: document.getElementById('carbonSource').value,
            photo_url: document.getElementById('carbonPhotoUrl').value,
            evidence_note: document.getElementById('carbonNote').value
          });
          document.getElementById('carbonEvidenceForm').reset();
          document.getElementById('carbonDate').value = new Date().toISOString().slice(0, 10);
          document.getElementById('carbonSource').value = 'model';
          document.getElementById('carbonEvidenceStatus').textContent = currentLang === 'tr'
            ? 'Karbon kanıtı kaydedildi.'
            : 'Carbon evidence saved.';
          await refreshCarbonEvidence();
        } catch (error) {
          console.error('Could not save carbon evidence:', error);
          document.getElementById('carbonEvidenceStatus').textContent = error.message || String(error);
        } finally {
          button.disabled = false;
        }
      });

      async function refreshFieldMembers() {
        const list = document.getElementById('fieldMemberList');
        const user = window.MECMuaAuth?.user;
        const fieldId = activeAssignedField?.id;
        const isOwner = Boolean(user && activeAssignedField?.user_id === user.id);
        fieldMemberForm.hidden = !isOwner;
        if (!user || !fieldId) {
          list.textContent = currentLang === 'tr' ? 'Üyeleri görmek için parsel seçin.' : 'Select a field to view its members.';
          return;
        }
        list.textContent = currentLang === 'tr' ? 'Ekip üyeleri yükleniyor…' : 'Loading team members…';
        try {
          const members = await window.MECMuaAuth.listFieldMembers(fieldId);
          if (activeAssignedField?.id !== fieldId || window.MECMuaAuth.user?.id !== user.id) return;
          list.replaceChildren();
          for (const member of members) {
            const row = document.createElement('article');
            row.className = 'telemetry-history-item';
            const identity = document.createElement('strong');
            identity.textContent = member.member_email;
            const detail = document.createElement('p');
            detail.textContent = `${member.role === 'observer' ? (currentLang === 'tr' ? 'Gözlemci' : 'Observer') : (currentLang === 'tr' ? 'Yönetici' : 'Manager')} · ${member.status === 'active' ? (currentLang === 'tr' ? 'Etkin' : 'Active') : (currentLang === 'tr' ? 'Kaldırıldı' : 'Removed')}`;
            row.append(identity, detail);
            if (isOwner && member.status === 'active') {
              const remove = document.createElement('button');
              remove.type = 'button';
              remove.className = 'btn-auth-secondary no-print';
              remove.textContent = currentLang === 'tr' ? 'Kaldır' : 'Remove';
              remove.addEventListener('click', async () => {
                remove.disabled = true;
                try {
                  await window.MECMuaAuth.removeFieldMember(member.id);
                  await refreshFieldMembers();
                } catch (error) {
                  console.error('Could not remove field member:', error);
                  document.getElementById('fieldTeamStatus').textContent = error.message || String(error);
                  remove.disabled = false;
                }
              });
              row.append(remove);
            }
            list.append(row);
          }
          if (!members.length) {
            list.textContent = currentLang === 'tr' ? 'Henüz ekip üyesi yok.' : 'No team members yet.';
          }
        } catch (error) {
          console.error('Could not load field team:', error);
          list.textContent = error.message || String(error);
        }
      }
      window.refreshFieldMembers = refreshFieldMembers;

      fieldMemberForm.addEventListener('submit', async event => {
        event.preventDefault();
        const button = document.getElementById('inviteFieldMember');
        if (!activeAssignedField?.id) return;
        button.disabled = true;
        try {
          await window.MECMuaAuth.inviteFieldMember(
            activeAssignedField.id,
            document.getElementById('fieldMemberEmail').value,
            document.getElementById('fieldMemberRole').value
          );
          document.getElementById('fieldMemberEmail').value = '';
          document.getElementById('fieldTeamStatus').textContent = currentLang === 'tr'
            ? 'Ekip üyesi parsele eklendi.'
            : 'Team member added to the field.';
          await refreshFieldMembers();
        } catch (error) {
          console.error('Could not invite field member:', error);
          document.getElementById('fieldTeamStatus').textContent = error.message || String(error);
        } finally {
          button.disabled = false;
        }
      });

      async function refreshUsageSummary() {
        const userId = window.MECMuaAuth?.user?.id;
        if (!userId) {
          aiUsageStatus.textContent = currentLang === 'tr' ? 'Kota bilgisi için giriş yapın.' : 'Sign in to view usage.';
          return;
        }
        aiUsageStatus.textContent = currentLang === 'tr' ? 'Kullanım bilgisi yükleniyor…' : 'Loading usage…';
        try {
          const usage = await window.MECMuaAuth.getUsageSummary();
          if (window.MECMuaAuth.user?.id !== userId) return;
          const storageUsed = Number(usage.storage_used_bytes) || 0;
          const storageLimit = Number(usage.storage_limit_bytes) || 0;
          document.getElementById('aiUsagePlan').textContent = usage.plan;
          document.getElementById('aiUsageDaily').textContent =
            `${Math.max(0, Number(usage.daily_limit) - Number(usage.daily_used))} / ${usage.daily_limit}`;
          document.getElementById('aiUsageMonthly').textContent =
            `${Math.max(0, Number(usage.monthly_reports_limit) - Number(usage.monthly_reports_used))} / ${usage.monthly_reports_limit}`;
          document.getElementById('aiStorageProgress').value = storageLimit
            ? Math.min(100, storageUsed / storageLimit * 100)
            : 0;
          const formatBytes = bytes => bytes >= 1024 ** 3
            ? `${(bytes / (1024 ** 3)).toFixed(2)} GB`
            : `${(bytes / (1024 ** 2)).toFixed(1)} MB`;
          document.getElementById('aiStorageLabel').textContent =
            `${formatBytes(storageUsed)} / ${formatBytes(storageLimit)}`;
          aiUsageStatus.textContent = '';
        } catch (error) {
          console.error('Could not load package usage:', error);
          aiUsageStatus.textContent = error.message || String(error);
        }
      }
      document.getElementById('refreshAiUsage').addEventListener('click', refreshUsageSummary);
      window.refreshAiUsageSummary = refreshUsageSummary;

      function updateWorkspacePermissions() {
        const isOwner = Boolean(
          window.MECMuaAuth?.user &&
          activeAssignedField?.user_id === window.MECMuaAuth.user.id
        );
        const financeTab = navigation.querySelector('#workspaceTabFinance');
        financeTab.hidden = !isOwner;
        document.getElementById('financeEntryForm').hidden = !isOwner;
        document.getElementById('editPlantedCropsButton').hidden = !isOwner;
        if (!isOwner) document.getElementById('plantedCropsEditor').classList.add('hidden');
        fieldMemberForm.hidden = !isOwner;
        monthlyReportButton.disabled = !isOwner;
        if (!isOwner && main.dataset.activeTab === 'finance') selectTab('map');
      }
      window.updateWorkspacePermissions = updateWorkspacePermissions;

      async function refreshMonthlyReportHistory() {
        const list = document.getElementById('monthlyReportHistory');
        const fieldId = activeAssignedField?.id;
        const userId = window.MECMuaAuth?.user?.id;
        if (!window.MECMuaAuth?.user || !activeAssignedField?.id ||
          activeAssignedField.user_id !== window.MECMuaAuth.user.id) {
          list.textContent = currentLang === 'tr'
            ? 'Kayıtlı raporlar parsel sahibine özeldir.'
            : 'Saved reports are available to the field owner.';
          return;
        }
        try {
          const reports = await window.MECMuaAuth.listMonthlyAiReports(fieldId);
          if (activeAssignedField?.id !== fieldId || window.MECMuaAuth.user?.id !== userId) return;
          list.replaceChildren();
          if (!reports.length) {
            list.textContent = currentLang === 'tr' ? 'Henüz aylık rapor yok.' : 'No monthly reports yet.';
            return;
          }
          for (const report of reports) {
            const item = document.createElement('article');
            item.className = 'telemetry-history-item';
            const heading = document.createElement('strong');
            heading.textContent = report.report_month.slice(0, 7);
            const open = document.createElement('button');
            open.type = 'button';
            open.className = 'btn-auth-secondary no-print';
            open.textContent = currentLang === 'tr' ? 'Raporu görüntüle' : 'View report';
            open.addEventListener('click', () => {
              currentMonthlyAiReport = report;
              document.getElementById('monthlyReportTitle').textContent =
                `${report.field_name} · ${report.report_month.slice(0, 7)}`;
              document.getElementById('monthlyReportText').textContent = report.report_text;
              document.getElementById('monthlyReportResult').classList.remove('hidden');
            });
            item.append(heading, open);
            list.append(item);
          }
        } catch (error) {
          console.error('Could not load saved monthly reports:', error);
          list.textContent = error.message || String(error);
        }
      }
      window.refreshMonthlyReportHistory = refreshMonthlyReportHistory;

      async function generateMonthlyReport() {
        const status = document.getElementById('monthlyReportStatus');
        const month = monthlyReportMonth.value;
        const user = window.MECMuaAuth?.user;
        const field = activeAssignedField;
        if (!user || !field?.id || field.user_id !== user.id || !/^\d{4}-\d{2}$/.test(month)) {
          status.textContent = currentLang === 'tr'
            ? 'Aylık rapor için giriş yapıp kendi parselinizi ve geçerli bir ayı seçin.'
            : 'Sign in, select your own field, and choose a valid month.';
          return;
        }
        monthlyReportButton.disabled = true;
        document.getElementById('monthlyReportResult').classList.add('hidden');
        status.textContent = currentLang === 'tr' ? 'Parsel kayıtları toplanıyor…' : 'Collecting field records…';
        try {
          const [logs, finances, diagnoses, carbon, telemetry] = await Promise.all([
            window.MECMuaAuth.listFieldLogs(field.id),
            window.MECMuaAuth.listFieldFinances(field.id),
            window.MECMuaAuth.listFieldDiagnoses(field.id),
            window.MECMuaAuth.listCarbonEvidence(field.id),
            window.MECMuaAuth.listFieldTelemetry(field.id)
          ]);
          if (activeAssignedField?.id !== field.id || window.MECMuaAuth.user?.id !== user.id) {
            throw new Error(currentLang === 'tr'
              ? 'Rapor hazırlanırken kullanıcı veya parsel değişti.'
              : 'The user or field changed while preparing the report.');
          }
          const inMonth = value => String(value || '').slice(0, 7) === month;
          const monthLogs = logs.filter(item => inMonth(item.log_date));
          const monthFinances = finances.filter(item => inMonth(item.entry_date));
          const monthDiagnoses = diagnoses.filter(item => inMonth(item.created_at));
          const monthCarbon = carbon.filter(item => inMonth(item.evidence_date));
          const monthTelemetry = telemetry.filter(item => inMonth(item.sample_date));
          const expenses = monthFinances.filter(item => item.entry_type === 'expense');
          const income = monthFinances.filter(item => item.entry_type === 'income');
          const expenseTotal = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
          const incomeTotal = income.reduce((sum, item) => sum + Number(item.amount || 0), 0);
          const area = fieldAreaInDecares();
          const summary = {
            month,
            field: field.field_name,
            plantedCrops: Array.isArray(field.planted_crops) ? field.planted_crops : [],
            ndvi: monthTelemetry.find(item => Number.isFinite(item.ndvi))?.ndvi ??
              (Number.isFinite(latestNdvi?.value) ? latestNdvi.value : null),
            fieldReadings: monthTelemetry.length,
            finance: {
              expensesTL: expenseTotal,
              incomeTL: incomeTotal,
              netTL: incomeTotal - expenseTotal,
              expensesTLPerDecare: area ? expenseTotal / area : null,
              areaDecare: area,
              records: monthFinances.slice(0, 8).map(item => ({
                date: item.entry_date,
                type: item.entry_type,
                category: item.category,
                amountTL: item.amount,
                note: String(item.note || '').slice(0, 160)
              }))
            },
            fieldNotes: {
              count: monthLogs.length,
              recent: monthLogs.slice(0, 10).map(item => ({
                date: item.log_date,
                operation: item.operation_type,
                note: String(item.note || '').slice(0, 180)
              }))
            },
            diagnoses: {
              count: monthDiagnoses.length,
              recent: monthDiagnoses.slice(0, 5).map(item => ({
                date: item.created_at,
                severity: item.severity,
                summary: String(item.ai_diagnosis || '').slice(0, 180)
              }))
            },
            carbonEvidence: {
              count: monthCarbon.length,
              records: monthCarbon.slice(0, 10).map(item => ({
                date: item.evidence_date,
                activity: item.activity_type,
                ndti: item.ndti_value,
                crcPercent: item.crc_value,
                source: item.source,
                note: String(item.evidence_note || '').slice(0, 140)
              }))
            }
          };
          status.textContent = currentLang === 'tr' ? 'MECMuAİ raporu hazırlıyor…' : 'MECMuAİ is preparing the report…';
          const text = await runGeminiAnalysis({
            mode: 'monthly_report',
            fieldContext: {
              ...buildGeminiFieldContext(),
              monthlySummary: JSON.stringify(summary).slice(0, 11500)
            }
          });
          if (activeAssignedField?.id !== field.id || window.MECMuaAuth.user?.id !== user.id) {
            throw new Error(currentLang === 'tr'
              ? 'Rapor tamamlandı ancak seçili kullanıcı veya parsel değişti; kayıt yapılmadı.'
              : 'The report completed but the selected user or field changed; it was not saved.');
          }
          const saved = await window.MECMuaAuth.createMonthlyAiReport({
            field_id: field.id,
            field_name: field.field_name,
            report_month: `${month}-01`,
            report_text: text,
            source_summary: summary
          });
          currentMonthlyAiReport = saved;
          document.getElementById('monthlyReportTitle').textContent = `${field.field_name} · ${month}`;
          document.getElementById('monthlyReportText').textContent = text;
          document.getElementById('monthlyReportResult').classList.remove('hidden');
          status.textContent = currentLang === 'tr'
            ? 'Aylık rapor üretildi ve kaydedildi.'
            : 'Monthly report generated and saved.';
          await Promise.all([refreshMonthlyReportHistory(), refreshUsageSummary()]);
        } catch (error) {
          console.error('Could not generate the detailed monthly report:', error);
          status.textContent = getGeminiErrorMessage(error, uiTranslations[currentLang].ai);
          refreshUsageSummary();
        } finally {
          monthlyReportButton.disabled =
            activeAssignedField?.user_id !== window.MECMuaAuth?.user?.id;
        }
      }
      monthlyReportButton.addEventListener('click', generateMonthlyReport);

      function renderSeasonalForecast(forecast, archive) {
        const root = document.getElementById('seasonalForecastTable');
        const table = document.createElement('table');
        table.className = 'data-table';
        const labels = currentLang === 'tr'
          ? ['Tarih', 'Sıcaklık', 'Yağış', 'Don riski', 'Veri türü']
          : ['Date', 'Temperature', 'Precipitation', 'Frost risk', 'Data type'];
        const head = document.createElement('thead');
        const headerRow = document.createElement('tr');
        for (const label of labels) {
          const cell = document.createElement('th');
          cell.textContent = label;
          headerRow.append(cell);
        }
        head.append(headerRow);
        const body = document.createElement('tbody');
        const forecastDaily = forecast.daily;
        const archiveDaily = archive.daily;
        const historyByDate = new Map();
        for (let index = 0; index < archiveDaily.time.length; index += 1) {
          const key = archiveDaily.time[index].slice(5);
          if (!historyByDate.has(key)) historyByDate.set(key, []);
          historyByDate.get(key).push({
            temperature: archiveDaily.temperature_2m_mean[index],
            minimum: archiveDaily.temperature_2m_min[index],
            precipitation: archiveDaily.precipitation_sum[index]
          });
        }
        const origin = new Date(`${forecastDaily.time[0]}T00:00:00Z`);
        for (let index = 0; index < 45; index += 1) {
          const row = document.createElement('tr');
          let date;
          let temperature;
          let precipitation;
          let frostText;
          let dataType;
          if (index < forecastDaily.time.length) {
            date = forecastDaily.time[index];
            temperature = forecastDaily.temperature_2m_mean[index];
            precipitation = forecastDaily.precipitation_sum[index];
            const minimum = forecastDaily.temperature_2m_min[index];
            frostText = Number.isFinite(minimum)
              ? (minimum <= 0
                ? (currentLang === 'tr' ? 'Tahmin: risk var' : 'Forecast: risk')
                : (currentLang === 'tr' ? 'Tahmin: düşük' : 'Forecast: low'))
              : '—';
            dataType = currentLang === 'tr' ? 'Model / Tahmin' : 'Model / Forecast';
          } else {
            const target = new Date(origin);
            target.setUTCDate(target.getUTCDate() + index);
            date = target.toISOString().slice(0, 10);
            const samples = historyByDate.get(date.slice(5)) || [];
            const validTemperature = samples.filter(sample => Number.isFinite(sample.temperature));
            const validPrecipitation = samples.filter(sample => Number.isFinite(sample.precipitation));
            temperature = validTemperature.length
              ? validTemperature.reduce((sum, sample) => sum + sample.temperature, 0) / validTemperature.length
              : null;
            precipitation = validPrecipitation.length
              ? validPrecipitation.reduce((sum, sample) => sum + sample.precipitation, 0) / validPrecipitation.length
              : null;
            const frostSamples = samples.filter(sample => Number.isFinite(sample.minimum));
            const frostRate = frostSamples.length
              ? frostSamples.filter(sample => sample.minimum <= 0).length / frostSamples.length
              : null;
            frostText = frostRate === null
              ? (currentLang === 'tr' ? 'Veri yok' : 'No data')
              : `${frostRate >= 0.5
                ? (currentLang === 'tr' ? 'Yüksek' : 'High')
                : frostRate >= 0.2
                  ? (currentLang === 'tr' ? 'Orta' : 'Moderate')
                  : (currentLang === 'tr' ? 'Düşük' : 'Low')} (${Math.round(frostRate * 100)}%)`;
            dataType = currentLang === 'tr'
              ? 'Sezonluk / Tarihsel Eğilim'
              : 'Seasonal / Historical Trend';
          }
          const values = [
            date,
            Number.isFinite(temperature) ? `${temperature.toFixed(1)} °C` : '—',
            Number.isFinite(precipitation) ? `${precipitation.toFixed(1)} mm` : '—',
            frostText,
            dataType
          ];
          for (const value of values) {
            const cell = document.createElement('td');
            cell.textContent = String(value);
            row.append(cell);
          }
          body.append(row);
        }
        table.append(head, body);
        root.replaceChildren(table);
      }

      async function refreshSeasonalForecast() {
        const status = document.getElementById('seasonalForecastStatus');
        const button = document.getElementById('refreshSeasonalForecast');
        if (!navigator.onLine) {
          status.textContent = currentLang === 'tr'
            ? '45 günlük görünüm için internet bağlantısı gerekir.'
            : 'An internet connection is required for the 45-day outlook.';
          return;
        }
        button.disabled = true;
        status.textContent = currentLang === 'tr' ? 'Hava verileri yükleniyor…' : 'Loading weather data…';
        try {
          const [latitude, longitude] = selectedCoordinates;
          const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');
          forecastUrl.search = new URLSearchParams({
            latitude: String(latitude),
            longitude: String(longitude),
            daily: 'temperature_2m_mean,temperature_2m_min,precipitation_sum',
            forecast_days: '16',
            timezone: 'auto'
          }).toString();
          const today = new Date();
          const historyStart = new Date(today);
          historyStart.setUTCFullYear(historyStart.getUTCFullYear() - 5);
          const historyEnd = new Date(today);
          historyEnd.setUTCDate(historyEnd.getUTCDate() - 1);
          const formatDate = date => date.toISOString().slice(0, 10);
          const archiveUrl = new URL('https://archive-api.open-meteo.com/v1/archive');
          archiveUrl.search = new URLSearchParams({
            latitude: String(latitude),
            longitude: String(longitude),
            start_date: formatDate(historyStart),
            end_date: formatDate(historyEnd),
            daily: 'temperature_2m_mean,temperature_2m_min,precipitation_sum',
            timezone: 'auto'
          }).toString();
          const [forecastResponse, archiveResponse] = await Promise.all([
            fetch(forecastUrl),
            fetch(archiveUrl)
          ]);
          if (!forecastResponse.ok || !archiveResponse.ok) {
            throw new Error(`Open-Meteo API error (${forecastResponse.status}/${archiveResponse.status}).`);
          }
          const [forecast, archive] = await Promise.all([
            forecastResponse.json(),
            archiveResponse.json()
          ]);
          if (!forecast?.daily?.time?.length || !archive?.daily?.time?.length) {
            throw new Error(currentLang === 'tr'
              ? 'Hava API yanıtında günlük tahmin veya tarihsel veri bulunamadı.'
              : 'Daily forecast or historical data is missing from the weather API response.');
          }
          renderSeasonalForecast(forecast, archive);
          status.textContent = currentLang === 'tr'
            ? '16 günlük model tahmini ve devamındaki tarihsel eğilim ayrı etiketlerle gösteriliyor.'
            : 'The 16-day model forecast and subsequent historical trend are labeled separately.';
        } catch (error) {
          console.error('Could not load 45-day seasonal outlook:', error);
          status.textContent = error.message || String(error);
        } finally {
          button.disabled = false;
        }
      }

      document.getElementById('refreshSeasonalForecast').addEventListener('click', refreshSeasonalForecast);
      window.refreshSeasonalForecast = refreshSeasonalForecast;

      const tabs = Array.from(navigation.querySelectorAll('[data-workspace-tab]'));
      const tabPanels = Array.from(main.querySelectorAll('[data-workspace-panel]'));

      function selectTab(name, focus = false) {
        tabs.forEach(tab => {
          const selected = tab.dataset.workspaceTab === name;
          tab.setAttribute('aria-selected', String(selected));
          tab.tabIndex = selected ? 0 : -1;
          if (selected && focus) tab.focus();
        });
        tabPanels.forEach(panel => {
          panel.hidden = panel.dataset.workspacePanel !== name;
        });
        main.dataset.activeTab = name;
        const drawerWasOpen = document.body.classList.contains('workspace-navigation-open');
        setNavigationOpen(false, drawerWasOpen);
        if (name === 'support') supportTabActivated = true;
        const loadPromise = window.loadWorkspaceTabData?.(name);
        loadPromise?.catch(error => {
          console.error(`Could not load the ${name} workspace tab:`, error);
        });

        if (name === 'map') {
          window.requestAnimationFrame(() => map.invalidateSize({ pan: false }));
        }
      }

      tabs.forEach(tab => {
        tab.addEventListener('click', () => selectTab(tab.dataset.workspaceTab));
        tab.addEventListener('keydown', event => {
          const currentIndex = tabs.indexOf(tab);
          const nextIndex = event.key === 'ArrowRight'
            ? (currentIndex + 1) % tabs.length
            : event.key === 'ArrowLeft'
              ? (currentIndex - 1 + tabs.length) % tabs.length
              : -1;
          if (nextIndex < 0) return;
          event.preventDefault();
          selectTab(tabs[nextIndex].dataset.workspaceTab, true);
        });
      });

      window.addEventListener('resize', () => {
        updateNavigationOffset();
        if (!panels.map.hidden) {
          window.requestAnimationFrame(() => map.invalidateSize({ pan: false }));
        }
      });
      updateNavigationOffset();

      function updateDeviceInfo(lang = 'tr') {
        const labels = lang === 'en'
          ? { device: 'Device', online: 'Online', offline: 'Offline' }
          : { device: 'Cihaz', online: 'Çevrimiçi', offline: 'Çevrimdışı' };
        const platform = navigator.userAgentData?.platform || navigator.platform || labels.device;
        const connection = navigator.onLine ? labels.online : labels.offline;
        document.getElementById('workspaceDeviceInfo').textContent =
          `${platform} · ${window.innerWidth} × ${window.innerHeight} px · ${connection}`;
      }

      updateDeviceInfo();
      window.addEventListener('resize', () => updateDeviceInfo(document.documentElement.lang));
      window.addEventListener('online', () => updateDeviceInfo(document.documentElement.lang));
      window.addEventListener('offline', () => updateDeviceInfo(document.documentElement.lang));
      window.updateWorkspaceDeviceInfo = updateDeviceInfo;
    }

    initializeWorkspaceTabs();
    hydrateMecmuaIcons();
    if (window.lucide) {
      lucide.createIcons();
    }

    function syncPrintLogo() {
      const brandLogo = document.getElementById('brandLogo');
      const printLogo = document.getElementById('printLogo');
      if (brandLogo && printLogo) {
        printLogo.src = brandLogo.src;
      }
    }
    syncPrintLogo();

    let currentLang = 'tr';
    let currentRegionKey = 'icanadolu';
    let isDroneCompleted = false;

    const uiTranslations = {
      tr: {
        pageTitle: "MECMua | Akıllı Tarım, Uydu Analizi & Otonom Filo Yönetimi",
        brandSubtitle: "Tarımsal Uydu Telemetri & Otonom Saha Yönetimi",
        logoTooltip: "Büyütmek için üzerine gelin veya dokunun",
        btnPdf: "A4 PDF Rapor",
        printMainTitle: "MECMua Tarımsal Saha ve Uydu Analiz Raporu",
        printDateLabel: "Rapor Tarihi",
        lblSolar: "Güneş Radyasyonu",
        noteSolar: "Anlık Sensör Akışı",
        lblMoisture: "Toprak Nemi (0–7 cm)",
        calculating: "Hesaplanıyor...",
        measuring: "Ölçülüyor...",
        lblNdvi: "NDVI Bitki Sağlığı (Model Tahmini)",
        noteNdvi: "Meteoroloji + fenoloji tahmini",
        lblWeather: "Rüzgar & Sıcaklık",
        humidityPrefix: "Bağıl Nem",
        mapSuffix: "Uydu & İHA Telemetrisi",
        coordsLabel: "Koordinat",
        selectOnMap: "Haritaya tıklayarak konum seçin",
        selectedLocation: "Seçilen konum",
        latitudeLabel: "Enlem",
        longitudeLabel: "Boylam",
        coordinateSubmit: "Konumu getir",
        coordinateError: "Enlem/boylam Türkiye harita sınırları içinde olmalıdır.",
        north: "K",
        east: "D",
        areaLabel: "Alan",
        areaUnit: "Dekar",
        cadastrePrefix: "Kadastro:",
        cadastreBlockLabel: "Ada:",
        cadastreParcelLabel: "Parsel:",
        areaSquareMeters: "m²",
        drawParcel: "Parsel Sınırını Çiz (Poligon)",
        clearParcel: "Çizimi Temizle",
        parcelDrawHint: "Alan ve merkez için haritada parsel sınırını çizin.",
        parcelDrawUnavailable: "Poligon çizim aracı yüklenemedi.",
        parcelDrawError: "Parsel poligonu ölçülemedi:",
        parcelRequired: "Arazi atamak için önce geçerli bir parsel poligonu çizin.",
        parcelOutsideBounds: "Parsel merkezi Türkiye harita sınırlarının dışında.",
        parcelDrawActive: "Köşelere tıklayın; poligonu kapatmak için ilk noktaya tıklayın.",
        parcelAreaSummary: "Alan: {decares} Dekar ({squareMeters} m²) • Merkez koordinatları forma aktarıldı.",
        ndviToggleOn: "Uydu NDVI Katmanı: Aç",
        ndviToggleOff: "Uydu NDVI Katmanı: Kapat",
        ndviLegendLow: "0.2 Stresli",
        ndviLegendHigh: "0.8 Sağlıklı",
        ndviSourceNote: "Meteoroloji ve mevsimsel fenoloji modelinden tahmini NDVI; doğrudan uydu ölçümü değildir.",
        ndviPending: "Hesaplanıyor…",
        ndviUnavailable: "NDVI tahmini için hava verisi yok",
        ndviStressSevere: "Yüksek klorofil stresi",
        ndviStressModerate: "Orta klorofil stresi",
        ndviStressWatch: "Hafif stres riski",
        ndviStressHealthy: "Bitki gelişimi sağlıklı",
        ai: {
          reportButton: "AI Ziraat Yorumu Oluştur",
          photoButton: "Yapay Zeka ile Analiz Et",
          reportTitle: "AI Ziraat Yorumu",
          photoTitle: "Fotoğraf Analizi",
          reportLoading: "Saha verileri Gemini ile değerlendiriliyor…",
          photoLoading: "Fotoğraf Gemini ile analiz ediliyor…",
          reportReady: "Ziraat yorumu hazır.",
          photoReady: "Fotoğraf analizi hazır.",
          logSaveWarning: "Yanıt üretildi ancak sohbet geçmişine kaydedilemedi.",
          offline: "Gemini analizi için internet bağlantısı gerekir.",
          sessionError: "Supabase oturumu doğrulanamadı. Yeniden giriş yapıp tekrar deneyin.",
          networkError: "Gemini analiz servisine ulaşılamadı. Bağlantınızı kontrol edip tekrar deneyin.",
          photoPreparationError: "Fotoğraf analiz için hazırlanamadı. Farklı bir fotoğraf deneyin.",
          loginRequired: "Gemini analizi için önce hesabınıza giriş yapın.",
          reportError: "Ziraat yorumu oluşturulamadı:",
          photoError: "Fotoğraf analiz edilemedi:",
          reportUnavailable: "Canlı saha verileri eksik olabilir; yanıt ölçülmeyen alanları belirtir.",
          photoUnavailable: "Analiz için önce fotoğraf çekin veya seçip Fotoğraf Çek düğmesine basın."
        },
        camera: {
          open: "Canlı Kameralar",
          liveTab: "Canlı Kameralar",
          photoTab: "Saha Fotoğrafı Çek",
          selectCamera: "Kayıtlı kamera seçin",
          noCameras: "Bu tarla için kayıtlı kamera yok.",
          cameraUnavailable: "Kamera oynatımı bu tarayıcıda desteklenmiyor.",
          cameraLoadError: "Kamera yayını açılamadı:",
          cameraAdded: "Kamera bu parsele kaydedildi.",
          cameraAddError: "Kamera kaydedilemedi:",
          cameraDeleted: "Kamera yayını bu tarladan silindi.",
          cameraDeleteError: "Kamera silinemedi:",
          confirmCameraDelete: "Seçili kamera yayınını bu tarladan silmek istiyor musunuz?",
          removeCamera: "Seçili Kamerayı Sil",
          cameraLimit: "Bir parsele en fazla 25 kamera eklenebilir.",
          frameDownload: "Anlık Kare İndir (PNG)",
          cameraNamePlaceholder: "Kamera adı",
          cameraUrlPlaceholder: "https://... yayın URL'si",
          cameraTypeLabel: "Yayın türü",
          addCamera: "Yeni Kamera Ekle",
          startCamera: "Kamerayı Aç",
          choosePhoto: "Dosya / Galeri Seç",
          capturePhoto: "Fotoğraf Çek",
          downloadPhoto: "Filigranlı Fotoğrafı İndir",
          saveNote: "Notla Kaydet",
          notePlaceholder: "Fotoğraf notu (isteğe bağlı)",
          localNote: "Fotoğraf ve not bu cihazda saklanır.",
          photoReady: "Fotoğraf hazır. İndirebilir veya notla bu cihaza kaydedebilirsiniz.",
          photoSaved: "Fotoğraf ve not bu cihazda kaydedildi.",
          photoError: "Fotoğraf işlenemedi:",
          cameraPermissionError: "Kamera açılamadı. Dosya/galeri seçeneğini kullanabilirsiniz.",
          cameraCanvasBlocked: "Yayın sunucusu filigranlı kare almaya izin vermiyor (CORS).",
          noFrame: "İndirilecek hazır bir kamera karesi yok.",
          saving: "Kaydediliyor…",
          close: "Kapat"
        },
        fieldLog: {
          open: "Tarla Günlüğü",
          title: "Tarla Günlüğü",
          type: "İşlem türü",
          date: "Tarih",
          amount: "Miktar (isteğe bağlı)",
          note: "Not",
          notePlaceholder: "İşlem notu",
          unitPlaceholder: "L, kg, adet",
          add: "Kaydı Ekle",
          save: "Değişiklikleri Kaydet",
          cancel: "İptal",
          list: "Kayıtlar",
          empty: "Bu tarla için henüz kayıt yok.",
          loading: "Kayıtlar yükleniyor…",
          unavailable: "Günlük kayıtları yüklenemedi.",
          saved: "Tarla günlüğü kaydı kaydedildi.",
          updated: "Kayıt güncellendi.",
          deleted: "Kayıt silindi.",
          deleteConfirm: "Bu tarla günlüğü kaydını silmek istiyor musunuz?",
          deleteError: "Kayıt silinemedi:",
          saveError: "Kayıt kaydedilemedi:",
          offline: "Çevrimdışısınız. Tarla günlüğü için internet bağlantısı gerekir; çevrimdışı kayıt oluşturulmaz.",
          offlineBanner: "Çevrimdışısınız. Uygulama kabuğu açılabilir ancak hava, toprak, giriş ve günlük verileri için bağlantı gerekir.",
          operations: {
            irrigation: "Sulama",
            pesticide: "İlaçlama",
            fertilizer: "Gübreleme",
            harvest: "Hasat",
            other: "Diğer"
          },
          edit: "Düzenle",
          remove: "Sil"
        },
        btnStartDrone: "İlaçlama Dronunu Başlat",
        btnPauseDrone: "Dronu Duraklat",
        btnResumeDrone: "Devam Et",
        btnDoneDrone: "Operasyon Tamamlandı",
        btnSelectDroneArea: "Alan Seç",
        droneRectangle: "Dikdörtgen çiz",
        dronePolygon: "Poligon çiz",
        droneRestoreArea: "Parsel / varsayılan alan",
        droneDrawUnavailable: "Drone alanı çizim aracı yüklenemedi.",
        droneDrawHint: "Haritada drone çalışma alanını çizin.",
        droneAreaReady: "Drone çalışma alanı güncellendi.",
        droneAreaInvalid: "Çizilen alan geçerli bir poligon değil.",
        droneRouteUnavailable: "Bu alan için güvenli bir tarama rotası oluşturulamadı.",
        droneKmlExport: "KML Görev İndir",
        dronePlannerTitle: "Zirai İHA Operasyon & Filo Planlayıcı",
        droneModelLabel: "İHA Modeli",
        droneModeLabel: "Uygulama Modu",
        droneLiquidMode: "Sıvı İlaçlama",
        droneSolidMode: "Katı Gübre / Tohum Serpme",
        droneDoseLabel: "Dekara Doz",
        droneAreaLabel: "Seçili Alan",
        droneTotalLabel: "Toplam Uygulama",
        droneSortieLabel: "Gereken Tank / Sorti",
        droneDurationLabel: "Tahmini Operasyon Süresi",
        droneTankSpecLabel: "Tank / Hazne",
        droneFlowSpecLabel: "Maksimum Debi",
        droneWidthSpecLabel: "Uygulama Genişliği",
        droneRadarSpecLabel: "Radar",
        droneCapacityNote: "Kapasite: {capacity} da/saat • Tahmini süre yalnızca alan kapasitesine dayalıdır.",
        droneKmlNote: "KML parsel sınırı ve operasyon özetini içerir; uçuş rotası/uygulama ayarlarını uyumlu DJI/XAG uygulamasında doğrulayın.",
        droneAreaUnavailable: "Ölçülebilir aktif alan yok",
        droneDoseInvalid: "Geçerli, sıfırdan büyük bir doz girin.",
        droneKmlSuccess: "KML indirildi: {filename}",
        droneKmlError: "KML oluşturulamadı:",
        dronePrintSummary: "İHA Operasyon Planı",
        dronePrintMode: "Mod",
        dronePrintDose: "Doz",
        dronePrintTotal: "Toplam",
        dronePrintSorties: "Sorti",
        dronePrintDuration: "Tahmini süre",
        droneWidthLiquid: "Sıvı püskürtme {width} m ({range})",
        droneWidthSolid: "Katı serpme {width} m",
        magicSelection: "Sihirli Seçim",
        magicSelectHint: "Sınırlarını otomatik çıkarmak istediğiniz tarlanın ortasına tıklayın.",
        magicSelectRunning: "Uydu görüntüsünde tarla sınırı aranıyor…",
        magicSelectSuccess: "Tarla algılandı: {area} Dekar. Köşeleri düzenleyebilirsiniz.",
        magicSelectFailure: "Tarla sınırı net algılanamadı. Alan Seç > Poligon çiz aracını kullanın.",
        magicSelectTileFailure: "Uydu karoları piksel okumaya izin vermiyor olabilir. Alan Seç > Poligon çiz aracını kullanın.",
        magicSelectLarge: "Algılanan renk alanı çok geniş veya sınırı belirsiz. Haritayı yakınlaştırıp tekrar deneyin ya da Alan Seç > Poligon çiz aracını kullanın.",
        magicSelectComplex: "Tarla sınırı çok karmaşık algılandı. Alan Seç > Poligon çiz aracını kullanın.",
        btnResetTitle: "Dronu Üsse Döndür",
        hudStatus: "AGRAS T50 OTONOM UÇUŞTA",
        hudAlt: "İrtifa",
        hudFlow: "Debi",
        hudFlowVal: "12 L/dk",
        hudBat: "Batarya",
        lblSoilProfile: "Toprak & Ekoloji Profili",
        lblCurrentCrop: "Baskın Ekili Ürün",
        lblSoilPh: "Toprak Analizi (0–5 cm)",
        lblSprayStatus: "İHA Operasyon Durumu",
        lblRegionalCrops: "Bölgeye Uygun Yüksek Verimli Türler",
        lblAiAnalysisTitle: "Anlık Saha & İklim Analizi",
        analyzingNote: "Uydu ve meteoroloji istasyonlarından anlık veriler çekilerek analiz ediliyor...",
        telemetryError: "Canlı meteoroloji servisine ulaşılamadı.",
        lblAutoTitle: "Özelleştirilebilir Saha Otomasyon Senaryoları",
        lblLiveTrigger: "Canlı Tetikleme",
        lblAutoSub: "Anlık sensör verilerine göre otomatik tetiklenen kurallar oluşturun (Örn: Sıcaklık < 10°C ise Sera Isıtıcılarını Aç).",
        optTemp: "Hava Sıcaklığı (°C)",
        optMoisture: "Toprak Nemi (%)",
        optWind: "Rüzgar Hızı (km/sa)",
        optHumidity: "Bağıl Nem (%)",
        optLess: "Küçüktür (<)",
        optGreater: "Büyüktür (>)",
        phThreshold: "Eşik Değer",
        phAction: "Tetiklenecek Aksiyon (Örn: Sera ısıtıcılarını %80 güçte aç)",
        btnAddRule: "+ Senaryo Ekle",
        alertInvalidRule: "Lütfen geçerli bir eşik değer ve aksiyon açıklaması girin.",
        badgeTriggered: "TETİKLENDİ (AKTİF)",
        badgeStandby: "BEKLEMEDE",
        condLabel: "Koşul",
        liveLabel: "Anlık",
        delRuleTitle: "Senaryoyu Sil",
        mTemp: "Hava Sıcaklığı",
        mMoisture: "Toprak Nemi",
        mWind: "Rüzgar Hızı",
        mHumidity: "Bağıl Nem",
        lblAdviceTitle: "Bölgesel Ziraat & Ekim Takvimi Tavsiyeleri",
        lblAdviceSub: "Güncel Open-Meteo su bilançosu, sıcaklık ve rüzgâr koşullarından üretilen canlı öneriler.",
        lblRotationTitle: "3 Yıllık Akıllı Ekim Rotasyonu (Münavebe) Planı",
        lblRotationSub: "ERA5-Land iklim geçmişi ve SoilGrids toprak verilerine göre güncellenir.",
        lblYieldBoost: "5 yıllık yağış / don:",
        moistureLow: "Düşük Nem (Sulama Önerilir)",
        moistureHigh: "Yüksek Doygunluk",
        moistureOpt: "Optimum Nem Aralığı",
        sprayHighWind: "Uçuş İptal (Yüksek Rüzgar)",
        sprayHighTemp: "Gece Uçuşu Önerilir",
        sprayLowTemp: "Soğuk Hava Beklemesi",
        sprayReady: "Otonom Uçuşa Uygun",
        regionsSelect: {
          icanadolu: "İç Anadolu Bölgesi (Laçin, Eskişehir)",
          akdeniz: "Akdeniz Bölgesi (Çukurova, Adana)",
          ege: "Ege Bölgesi (Altıeylül, Balıkesir)",
          karadeniz: "Karadeniz Bölgesi (Sürmene, Trabzon)",
          doguanadolu: "Doğu Anadolu Bölgesi (Muş Ovası)",
          custom: "Özel koordinat"
        },
        auth: {
          open: "Giriş Yap / Kayıt Ol",
          signOut: "Çıkış Yap",
          close: "Kapat",
          signOutFailed: "Çıkış yapılamadı.",
          assignedFields: "Atanan Tarlalarım",
          login: "Giriş Yap",
          signup: "Kayıt Ol",
          title: "MECMua hesabı",
          email: "E-posta",
          loginIdentifier: "Kullanıcı Adı veya E-posta",
          username: "Kullanıcı Adı",
          usernamePlaceholder: "küçük harf, rakam, _ veya . (3-24 karakter)",
          password: "Şifre",
          assignedFieldsEmpty: "Hesabınıza henüz yönetici tarafından arazi tanımlanmadı.",
          assignedFieldsLoading: "Atanan araziler yükleniyor…",
          assignedFieldsUnavailable: "Atanan araziler yüklenemedi.",
          authSuccess: "Giriş başarılı.",
          invalidLogin: "Kullanıcı adı veya şifre hatalı.",
          signupSuccess: "Kayıt başarılı. E-posta onayı gerekiyorsa gelen kutunuzu kontrol edin.",
          invalidAssignedField: "Atanan tarlanın koordinatları harita sınırlarının dışında.",
          adminPanel: "Admin Paneli",
          adminPanelDescription: "Kayıtlı kullanıcılara tarla koordinatı atayın.",
          adminUser: "Kullanıcı",
          adminFieldName: "Tarla adı",
          tkgmUpload: "TKGM Parsel Dosyası Yükle (.geojson / .json / .kml)",
          il: "İl",
          ilce: "İlçe",
          mahalle: "Mahalle/Köy",
          adaNo: "Ada No",
          parselNo: "Parsel No",
          tkgmImportSuccess: "Parsel içe aktarıldı.",
          tkgmImportError: "Dosya içe aktarılamadı:",
          adminLatitude: "Enlem (Latitude)",
          adminLongitude: "Boylam (Longitude)",
          fillCoordinates: "Haritadan Seçilen Koordinatı Doldur",
          assignField: "Kullanıcıya Arazi Ata",
          assignments: "Atanmış Araziler",
          refresh: "Yenile",
          delete: "Sil",
          selectUser: "Kullanıcı seçin",
          noProfiles: "Kayıtlı kullanıcı bulunamadı.",
          noAssignments: "Henüz atanmış arazi yok.",
          mapCoordinatesMissing: "Haritadan henüz koordinat seçilmedi.",
          invalidCoordinates: "Türkiye harita sınırları içinde geçerli koordinat girin.",
          assignmentSuccess: "Arazi başarıyla kullanıcıya atandı.",
          assignmentError: "Arazi atanamadı.",
          assignmentRefreshError: "Arazi atandı ancak atama listesi yenilenemedi.",
          assignmentDeleteConfirm: "Bu arazi atamasını silmek istiyor musunuz?",
          assignmentDeleted: "Arazi ataması silindi.",
          loadingAdminData: "Kullanıcılar ve araziler yükleniyor…",
          adminDataError: "Admin verileri yüklenemedi:"
        }
      },
      en: {
        pageTitle: "MECMua | Smart Agriculture, Satellite Analytics & Autonomous Fleet",
        brandSubtitle: "Agricultural Satellite Telemetry & Autonomous Field Management",
        logoTooltip: "Hover or tap to enlarge logo",
        btnPdf: "A4 PDF Report",
        printMainTitle: "MECMua Agricultural Field & Satellite Analysis Report",
        printDateLabel: "Report Date",
        lblSolar: "Solar Radiation",
        noteSolar: "Live Sensor Stream",
        lblMoisture: "Soil Moisture (0–7 cm)",
        calculating: "Calculating...",
        measuring: "Measuring...",
        lblNdvi: "NDVI Crop Health (Model Estimate)",
        noteNdvi: "Weather + phenology estimate",
        lblWeather: "Wind & Temperature",
        humidityPrefix: "Rel. Humidity",
        mapSuffix: "Satellite & UAV Telemetry",
        coordsLabel: "Coordinates",
        selectOnMap: "Click the map to select a location",
        selectedLocation: "Selected location",
        latitudeLabel: "Latitude",
        longitudeLabel: "Longitude",
        coordinateSubmit: "Load location",
        coordinateError: "Latitude and longitude must be within the map coverage of Türkiye.",
        north: "N",
        east: "E",
        areaLabel: "Area",
        areaUnit: "Decares",
        cadastrePrefix: "Cadastre:",
        cadastreBlockLabel: "Block:",
        cadastreParcelLabel: "Parcel:",
        areaSquareMeters: "m²",
        drawParcel: "Draw Parcel Boundary (Polygon)",
        clearParcel: "Clear Drawing",
        parcelDrawHint: "Draw the parcel boundary on the map to calculate its area and center.",
        parcelDrawUnavailable: "The polygon drawing tool could not be loaded.",
        parcelDrawError: "Could not measure the parcel polygon:",
        parcelRequired: "Draw a valid parcel polygon before assigning the field.",
        parcelOutsideBounds: "The parcel center is outside the Türkiye map bounds.",
        parcelDrawActive: "Click each corner, then click the first point to close the polygon.",
        parcelAreaSummary: "Area: {decares} decares ({squareMeters} m²) • Center coordinates filled in the form.",
        ndviToggleOn: "Satellite NDVI Layer: On",
        ndviToggleOff: "Satellite NDVI Layer: Off",
        ndviLegendLow: "0.2 Stressed",
        ndviLegendHigh: "0.8 Healthy",
        ndviSourceNote: "NDVI estimate from weather and seasonal phenology model; not a direct satellite observation.",
        ndviPending: "Calculating…",
        ndviUnavailable: "Weather data unavailable for NDVI estimate",
        ndviStressSevere: "High chlorophyll stress",
        ndviStressModerate: "Moderate chlorophyll stress",
        ndviStressWatch: "Mild stress risk",
        ndviStressHealthy: "Crop growth is healthy",
        ai: {
          reportButton: "Generate AI Agronomy Review",
          photoButton: "Analyze with AI",
          reportTitle: "AI Agronomy Review",
          photoTitle: "Photo Analysis",
          reportLoading: "Gemini is reviewing field data…",
          photoLoading: "Gemini is analyzing the photo…",
          reportReady: "Agronomy review is ready.",
          photoReady: "Photo analysis is ready.",
          logSaveWarning: "The response was generated but could not be saved to chat history.",
          offline: "Gemini analysis requires an internet connection.",
          sessionError: "Could not verify the Supabase session. Sign in again and retry.",
          networkError: "Could not reach Gemini analysis. Check your connection and retry.",
          photoPreparationError: "Could not prepare the photo for analysis. Try another image.",
          loginRequired: "Sign in to your account before using Gemini analysis.",
          reportError: "Could not generate the agronomy review:",
          photoError: "Could not analyze the photo:",
          reportUnavailable: "Live field data may be incomplete; the response will identify missing measurements.",
          photoUnavailable: "Capture or choose a photo, then press Take Photo before analysis."
        },
        camera: {
          open: "Live Cameras",
          liveTab: "Live Cameras",
          photoTab: "Take Field Photo",
          selectCamera: "Select a saved camera",
          noCameras: "No cameras are saved for this field.",
          cameraUnavailable: "Camera playback is not supported in this browser.",
          cameraLoadError: "Could not open camera stream:",
          cameraAdded: "Camera saved to this field.",
          cameraAddError: "Could not save camera:",
          cameraDeleted: "Camera stream removed from this field.",
          cameraDeleteError: "Could not delete camera:",
          confirmCameraDelete: "Remove the selected camera stream from this field?",
          removeCamera: "Delete Selected Camera",
          cameraLimit: "A field can have at most 25 cameras.",
          frameDownload: "Download Current Frame (PNG)",
          cameraNamePlaceholder: "Camera name",
          cameraUrlPlaceholder: "https://... stream URL",
          cameraTypeLabel: "Stream type",
          addCamera: "Add New Camera",
          startCamera: "Open Camera",
          choosePhoto: "Choose File / Gallery",
          capturePhoto: "Take Photo",
          downloadPhoto: "Download Watermarked Photo",
          saveNote: "Save with Note",
          notePlaceholder: "Photo note (optional)",
          localNote: "Photo and note are stored on this device.",
          photoReady: "Photo is ready. Download it or save it on this device with a note.",
          photoSaved: "Photo and note saved on this device.",
          photoError: "Could not process photo:",
          cameraPermissionError: "Could not open camera. You can choose a file or gallery photo.",
          cameraCanvasBlocked: "The stream host does not allow watermarked frame capture (CORS).",
          noFrame: "No camera frame is ready to download.",
          saving: "Saving…",
          close: "Close"
        },
        fieldLog: {
          open: "Field Journal",
          title: "Field Journal",
          type: "Operation type",
          date: "Date",
          amount: "Amount (optional)",
          note: "Note",
          notePlaceholder: "Operation note",
          unitPlaceholder: "L, kg, units",
          add: "Add Entry",
          save: "Save Changes",
          cancel: "Cancel",
          list: "Entries",
          empty: "There are no entries for this field yet.",
          loading: "Loading entries…",
          unavailable: "Could not load journal entries.",
          saved: "Field journal entry saved.",
          updated: "Entry updated.",
          deleted: "Entry deleted.",
          deleteConfirm: "Delete this field journal entry?",
          deleteError: "Could not delete entry:",
          saveError: "Could not save entry:",
          offline: "You are offline. An internet connection is required for field journal entries; no offline entries are created.",
          offlineBanner: "You are offline. The app shell may open, but weather, soil, sign-in, and journal data require a connection.",
          operations: {
            irrigation: "Irrigation",
            pesticide: "Pesticide",
            fertilizer: "Fertilization",
            harvest: "Harvest",
            other: "Other"
          },
          edit: "Edit",
          remove: "Delete"
        },
        btnStartDrone: "Launch Spraying Drone",
        btnPauseDrone: "Pause Drone",
        btnResumeDrone: "Resume Flight",
        btnDoneDrone: "Operation Completed",
        btnSelectDroneArea: "Select Area",
        droneRectangle: "Draw rectangle",
        dronePolygon: "Draw polygon",
        droneRestoreArea: "Parcel / default area",
        droneDrawUnavailable: "Drone area drawing tools could not be loaded.",
        droneDrawHint: "Draw the drone work area on the map.",
        droneAreaReady: "Drone work area updated.",
        droneAreaInvalid: "The drawn area is not a valid polygon.",
        droneRouteUnavailable: "A safe scan route could not be created for this area.",
        droneKmlExport: "Download Mission KML",
        dronePlannerTitle: "Agricultural UAV Operation & Fleet Planner",
        droneModelLabel: "UAV Model",
        droneModeLabel: "Application Mode",
        droneLiquidMode: "Liquid Spraying",
        droneSolidMode: "Granular Fertilizer / Seed Spreading",
        droneDoseLabel: "Application Rate",
        droneAreaLabel: "Selected Area",
        droneTotalLabel: "Total Application",
        droneSortieLabel: "Required Tank Loads / Sorties",
        droneDurationLabel: "Estimated Operation Time",
        droneTankSpecLabel: "Tank / Hopper",
        droneFlowSpecLabel: "Maximum Flow",
        droneWidthSpecLabel: "Application Width",
        droneRadarSpecLabel: "Radar",
        droneCapacityNote: "Capacity: {capacity} da/hour • Time estimate is based on area capacity only.",
        droneKmlNote: "KML contains the parcel boundary and operation summary; verify flight paths/settings in a compatible DJI/XAG app.",
        droneAreaUnavailable: "No measurable active area",
        droneDoseInvalid: "Enter a valid dose greater than zero.",
        droneKmlSuccess: "KML downloaded: {filename}",
        droneKmlError: "Could not create KML:",
        dronePrintSummary: "UAV Operation Plan",
        dronePrintMode: "Mode",
        dronePrintDose: "Dose",
        dronePrintTotal: "Total",
        dronePrintSorties: "Tank loads",
        dronePrintDuration: "Estimated time",
        droneWidthLiquid: "Liquid spray {width} m ({range})",
        droneWidthSolid: "Granular spread {width} m",
        magicSelection: "Magic Select",
        magicSelectHint: "Click the center of the field whose boundary you want to detect.",
        magicSelectRunning: "Detecting a field boundary from satellite imagery…",
        magicSelectSuccess: "Field detected: {area} decares. You can edit its corners.",
        magicSelectFailure: "The field boundary was unclear. Use Select Area > Draw polygon.",
        magicSelectTileFailure: "Satellite tiles may block pixel reading. Use Select Area > Draw polygon.",
        magicSelectLarge: "The detected color region is too large or unclear. Zoom in and retry, or use Select Area > Draw polygon.",
        magicSelectComplex: "The field boundary was too complex to detect. Use Select Area > Draw polygon.",
        btnResetTitle: "Return Drone to Base",
        hudStatus: "AGRAS T50 AUTONOMOUS FLIGHT",
        hudAlt: "Altitude",
        hudFlow: "Flow Rate",
        hudFlowVal: "12 L/min",
        hudBat: "Battery",
        lblSoilProfile: "Soil & Ecology Profile",
        lblCurrentCrop: "Dominant Active Crop",
        lblSoilPh: "Soil Analysis (0–5 cm)",
        lblSprayStatus: "UAV Operation Status",
        lblRegionalCrops: "High-Yield Crops Suitable for Region",
        lblAiAnalysisTitle: "Real-Time Field & Climate Analysis",
        analyzingNote: "Fetching and analyzing live telemetry from satellite and weather stations...",
        telemetryError: "Unable to reach live meteorological service.",
        lblAutoTitle: "Customizable Field Automation Scenarios",
        lblLiveTrigger: "Live Triggering",
        lblAutoSub: "Create automated rules triggered by live sensor thresholds (e.g., If Temp < 10°C, Activate Greenhouse Heaters).",
        optTemp: "Air Temperature (°C)",
        optMoisture: "Soil Moisture (%)",
        optWind: "Wind Speed (km/h)",
        optHumidity: "Relative Humidity (%)",
        optLess: "Less than (<)",
        optGreater: "Greater than (>)",
        phThreshold: "Threshold",
        phAction: "Triggered Action (e.g., Activate greenhouse heaters at 80%)",
        btnAddRule: "+ Add Scenario",
        alertInvalidRule: "Please enter a valid threshold value and action description.",
        badgeTriggered: "TRIGGERED (ACTIVE)",
        badgeStandby: "STANDBY",
        condLabel: "Condition",
        liveLabel: "Live",
        delRuleTitle: "Delete Scenario",
        mTemp: "Air Temp",
        mMoisture: "Soil Moisture",
        mWind: "Wind Speed",
        mHumidity: "Rel. Humidity",
        lblAdviceTitle: "Regional Agronomy & Planting Calendar Advisory",
        lblAdviceSub: "Live recommendations based on the latest Open-Meteo water balance, temperature, and wind.",
        lblRotationTitle: "3-Year Smart Crop Rotation Plan",
        lblRotationSub: "Updated from ERA5-Land climate history and SoilGrids soil data.",
        lblYieldBoost: "5-year rain / frost:",
        moistureLow: "Low Moisture (Irrigation Advised)",
        moistureHigh: "High Saturation",
        moistureOpt: "Optimal Moisture Range",
        sprayHighWind: "Flight Aborted (High Wind)",
        sprayHighTemp: "Night Flight Recommended",
        sprayLowTemp: "Cold Weather Hold",
        sprayReady: "Ready for Autonomous Flight",
        regionsSelect: {
          icanadolu: "Central Anatolia (Laçin, Eskişehir)",
          akdeniz: "Mediterranean Region (Çukurova, Adana)",
          ege: "Aegean Region (Altıeylül, Balıkesir)",
          karadeniz: "Black Sea Region (Sürmene, Trabzon)",
          doguanadolu: "Eastern Anatolia (Muş Plain)",
          custom: "Custom coordinates"
        },
        auth: {
          open: "Sign In / Sign Up",
          signOut: "Sign Out",
          close: "Close",
          signOutFailed: "Could not sign out.",
          assignedFields: "Assigned Fields",
          login: "Sign In",
          signup: "Sign Up",
          title: "MECMua account",
          email: "Email",
          loginIdentifier: "Username or Email",
          username: "Username",
          usernamePlaceholder: "lowercase letters, digits, _ or . (3-24 characters)",
          password: "Password",
          assignedFieldsEmpty: "No fields have been assigned to your account by an administrator yet.",
          assignedFieldsLoading: "Loading assigned fields…",
          assignedFieldsUnavailable: "Could not load assigned fields.",
          authSuccess: "Signed in successfully.",
          invalidLogin: "Incorrect username/email or password.",
          signupSuccess: "Sign-up successful. Check your inbox if email confirmation is required.",
          invalidAssignedField: "Assigned field coordinates are outside the map coverage.",
          adminPanel: "Admin Panel",
          adminPanelDescription: "Assign field coordinates to registered users.",
          adminUser: "User",
          adminFieldName: "Field name",
          tkgmUpload: "Upload TKGM Parcel File (.geojson / .json / .kml)",
          il: "Province",
          ilce: "District",
          mahalle: "Neighborhood / Village",
          adaNo: "Block No.",
          parselNo: "Parcel No.",
          tkgmImportSuccess: "Parcel imported.",
          tkgmImportError: "Could not import file:",
          adminLatitude: "Latitude",
          adminLongitude: "Longitude",
          fillCoordinates: "Fill from Selected Map Coordinates",
          assignField: "Assign Field to User",
          assignments: "Assigned Fields",
          refresh: "Refresh",
          delete: "Delete",
          selectUser: "Select a user",
          noProfiles: "No registered users found.",
          noAssignments: "No field assignments yet.",
          mapCoordinatesMissing: "Select coordinates on the map first.",
          invalidCoordinates: "Enter valid coordinates within the Türkiye map bounds.",
          assignmentSuccess: "Field successfully assigned to the user.",
          assignmentError: "Could not assign the field.",
          assignmentRefreshError: "Field assigned, but the assignment list could not be refreshed.",
          assignmentDeleteConfirm: "Delete this field assignment?",
          assignmentDeleted: "Field assignment deleted.",
          loadingAdminData: "Loading users and fields…",
          adminDataError: "Could not load admin data:"
        }
      }
    };

    function createFieldPolygonFromCenter(centerCoords, latOffset = 0.0022, lngOffset = 0.0032) {
      const [lat, lng] = centerCoords;
      return [
        [lat + latOffset, lng - lngOffset],
        [lat + latOffset, lng + lngOffset],
        [lat - latOffset, lng + lngOffset],
        [lat - latOffset, lng - lngOffset]
      ];
    }

    const regionsData = {
      icanadolu: {
        coords: [40.06823, 30.74872],
        zoom: 15,
        areaNum: "145",
        ndvi: "0.76",
        tr: {
          tag: "İç Anadolu",
          name: "İç Anadolu Bölgesi (Eskişehir - Laçin Ovası)",
          soilBadge: "Killi-Tınlı",
          currentCrop: "Kışlık Buğday (Bezostaja)",
          soilPhOrganic: "pH 7.4 • %1.85 Org.",
          yieldBoost: "+%18.5",
          cropsVariety: [
            "Kışlık Buğday", "Arpa (Tarm-92)", "Şeker Pancarı", "Nohut (Azkan)", 
            "Yağlık Ayçiçeği", "Yeşil Mercimek", "Kimyon", "Aspir", "Kabak Çekirdeği"
          ],
          advices: [
            { title: "Kıraç & Yarı Sulu Alan Yönetimi", detail: "İlkbahar yağışlarını toprakta tutmak için anız bozma işlemini yüzeysel (10-12 cm) yapın; derin sürümden kaçının." },
            { title: "Süne & Kımıl Mücadelesi", detail: "Başaklanma öncesi kıymetlendirme sürveylerinde m²'de 2+ ergin tespit edilirse drone ile şerit ilaçlama başlatın." },
            { title: "Çinko & Kükürt Takviyesi", detail: "İç Anadolu topraklarında yüksek pH nedeniyle çinko alımı kısıtlıdır; kardeşlenme döneminde yapraktan çinko sülfat uygulayın." }
          ],
          rotation: [
            { year: "1. Yıl (Mevcut)", crop: "Kışlık Buğday", type: "Tahıl", nitrogen: "-45 kg/da Azot", desc: "Üst toprak katmanını işler. Hasat sonrası anız yakılmamalıdır." },
            { year: "2. Yıl (Önerilen)", crop: "Nohut / Mercimek", type: "Baklagil", nitrogen: "+35 kg/da Doğal Azot", desc: "Kök bakterileri toprağa doğal azot bağlayarak gübre maliyetini %30 düşürür." },
            { year: "3. Yıl (Önerilen)", crop: "Yağlık Ayçiçeği", type: "Çapa Bitkisi", nitrogen: "Dengeli Mineral", desc: "Yabancı ot döngüsünü kırar ve kalan azotu yüksek yağ verimine dönüştürür." }
          ]
        },
        en: {
          tag: "Central Anatolia",
          name: "Central Anatolia Region (Eskişehir - Laçin Plain)",
          soilBadge: "Clay-Loam",
          currentCrop: "Winter Wheat (Bezostaja)",
          soilPhOrganic: "pH 7.4 • 1.85% Org.",
          yieldBoost: "+18.5%",
          cropsVariety: [
            "Winter Wheat", "Barley (Tarm-92)", "Sugar Beet", "Chickpea (Azkan)", 
            "Oilseed Sunflower", "Green Lentil", "Cumin", "Safflower", "Pumpkin Seed"
          ],
          advices: [
            { title: "Dryland & Semi-Irrigated Soil Management", detail: "Perform shallow stubble tillage (10-12 cm) to retain spring moisture in the root zone; avoid deep plowing." },
            { title: "Sunn Pest Control", detail: "If field surveys detect 2+ adults per m² prior to heading, initiate strip spraying via autonomous UAV." },
            { title: "Zinc & Sulfur Supplementation", detail: "High soil pH limits zinc uptake in Central Anatolia; apply foliar zinc sulfate during the tillering stage." }
          ],
          rotation: [
            { year: "Year 1 (Current)", crop: "Winter Wheat", type: "Cereal", nitrogen: "-45 kg/da Nitrogen", desc: "Works the topsoil layer. Stubble burning must be strictly avoided after harvest." },
            { year: "Year 2 (Recommended)", crop: "Chickpea / Lentil", type: "Legume", nitrogen: "+35 kg/da Natural N", desc: "Root rhizobia fix atmospheric nitrogen naturally, cutting fertilizer costs by 30%." },
            { year: "Year 3 (Recommended)", crop: "Oilseed Sunflower", type: "Row Crop", nitrogen: "Balanced Mineral", desc: "Breaks weed cycles and converts residual nitrogen into high oil yield." }
          ]
        }
      },
      akdeniz: {
        coords: [37.08603, 35.27091],
        zoom: 15,
        areaNum: "210",
        ndvi: "0.84",
        tr: {
          tag: "Akdeniz",
          name: "Akdeniz Bölgesi (Adana - Çukurova)",
          soilBadge: "Alüvyal Toprak",
          currentCrop: "Birinci Ürün Dane Mısır",
          soilPhOrganic: "pH 7.1 • %2.40 Org.",
          yieldBoost: "+%22.0",
          cropsVariety: [
            "Dane Mısır", "Pamuk", "Narenciye (Portakal/Limon)", "Soya Fasulyesi", 
            "Yer Fıstığı", "Karpuz & Kavun", "Erkenci Patates", "Susam", "Avokado"
          ],
          advices: [
            { title: "İkinci Ürün Planlaması", detail: "Buğday hasadının hemen ardından sıfır toprak işleme (doğrudan ekim) ile 2. ürün soya veya silajlık mısır ekerek sezonda çift verim alın." },
            { title: "Tuzluluk & Drenaj Kontrolü", detail: "Yoğun sulama yapılan alüvyal parsellerde taban suyu yükselmesini önlemek için drenaj kanallarını açık tutun." },
            { title: "Akdeniz Meyve Sineği & Kurt Kontrolü", detail: "Sıcaklık 26°C üzerine çıktığında feromon tuzaklarını kontrol edin ve biyolojik larvasit uygulamasını akşam serinliğinde yapın." }
          ],
          rotation: [
            { year: "1. Yıl (Mevcut)", crop: "Dane Mısır", type: "Tahıl", nitrogen: "-60 kg/da Azot", desc: "Yüksek biyokütle üretir; hasat sonrası saplar toprağa karıştırılmalıdır." },
            { year: "2. Yıl (Önerilen)", crop: "Soya Fasulyesi", type: "Baklagil", nitrogen: "+50 kg/da Doğal Azot", desc: "Mısırın tükettiği azotu geri kazandırır ve toprak sıkışmasını önler." },
            { year: "3. Yıl (Önerilen)", crop: "Pamuk / Yer Fıstığı", type: "Endüstri Bitkisi", nitrogen: "Potasyum Dengeli", desc: "Zararlı döngüsünü sıfırlayarak yüksek lif ve yağ kalitesi sunar." }
          ]
        },
        en: {
          tag: "Mediterranean",
          name: "Mediterranean Region (Adana - Çukurova)",
          soilBadge: "Alluvial Soil",
          currentCrop: "First-Crop Grain Corn",
          soilPhOrganic: "pH 7.1 • 2.40% Org.",
          yieldBoost: "+22.0%",
          cropsVariety: [
            "Grain Corn", "Cotton", "Citrus (Orange/Lemon)", "Soybean", 
            "Peanut", "Watermelon & Melon", "Early Potato", "Sesame", "Avocado"
          ],
          advices: [
            { title: "Second-Crop Double Cropping", detail: "Immediately after wheat harvest, use no-till direct seeding for second-crop soybean or silage corn to double seasonal output." },
            { title: "Salinity & Drainage Control", detail: "Keep drainage channels clear in heavily irrigated alluvial plots to prevent water table rise and soil salinization." },
            { title: "Fruit Fly & Bollworm Monitoring", detail: "Check pheromone traps once temperatures exceed 26°C and apply biological larvicides during cooler evening hours." }
          ],
          rotation: [
            { year: "Year 1 (Current)", crop: "Grain Corn", type: "Cereal", nitrogen: "-60 kg/da Nitrogen", desc: "Produces high biomass; crop stalks should be incorporated into the soil post-harvest." },
            { year: "Year 2 (Recommended)", crop: "Soybean", type: "Legume", nitrogen: "+50 kg/da Natural N", desc: "Replenishes nitrogen depleted by corn and prevents subsoil compaction." },
            { year: "Year 3 (Recommended)", crop: "Cotton / Peanut", type: "Industrial Crop", nitrogen: "Potassium Balanced", desc: "Resets pest lifecycles while delivering premium fiber and oil quality." }
          ]
        }
      },
      ege: {
        coords: [39.63343, 27.70349],
        zoom: 15,
        areaNum: "160",
        ndvi: "0.81",
        tr: {
          tag: "Ege",
          name: "Ege Bölgesi (Balıkesir - Altıeylül)",
          soilBadge: "Kumlu-Tınlı Alüvyal",
          currentCrop: "Salçalık Domates & Mısır",
          soilPhOrganic: "pH 7.2 • %2.10 Org.",
          yieldBoost: "+%17.4",
          cropsVariety: [
            "Zeytin (Edremit/Gemlik)", "Salçalık Domates", "Çekirdeksiz Üzüm", "Pamuk", 
            "Tütün", "İncir", "Kapya Biber", "Silajlık Mısır", "Enginar"
          ],
          advices: [
            { title: "Damla Sulama & Fertigasyon", detail: "Kumlu-tınlı toprak su tutma kapasitesi orta seviyede olduğu için azot ve potasyum gübrelerini damla sulama ile bölerek verin." },
            { title: "Mildiyö & Külleme Erken Uyarısı", detail: "Sabah çiği ve rüzgarsız nemli havalarda bağ ve sebze alanlarında koruyucu bakırlı veya kükürtlü preparatları geciktirmeyin." },
            { title: "Hasat Öncesi Kalıntı Süresi", detail: "İhracat odaklı yaş sebze ve meyvede pestisit son ilaçlama ile hasat arasındaki bekleme süresine (PHI) tam uyun." }
          ],
          rotation: [
            { year: "1. Yıl (Mevcut)", crop: "Salçalık Domates / Pamuk", type: "Çapa Bitkisi", nitrogen: "-50 kg/da Azot", desc: "Yoğun sulama ve gübreleme sonrası toprak tuzluluğu takip edilmelidir." },
            { year: "2. Yıl (Önerilen)", crop: "Fiğ / Yem Bezelyesi", type: "Baklagil", nitrogen: "+45 kg/da Doğal Azot", desc: "Yeşil gübreleme ile organik maddeyi artırır, tuzluluğu dengeler." },
            { year: "3. Yıl (Önerilen)", crop: "Ekmeklik Buğday", type: "Tahıl", nitrogen: "Düşük Gübre İhtiyacı", desc: "Kış yağışlarıyla yetişerek taban suyunu dinlendirir." }
          ]
        },
        en: {
          tag: "Aegean",
          name: "Aegean Region (Balıkesir - Altıeylül)",
          soilBadge: "Sandy-Loam Alluvial",
          currentCrop: "Processing Tomato & Corn",
          soilPhOrganic: "pH 7.2 • 2.10% Org.",
          yieldBoost: "+17.4%",
          cropsVariety: [
            "Olive (Edremit/Gemlik)", "Processing Tomato", "Seedless Grape", "Cotton", 
            "Tobacco", "Fig", "Kapia Pepper", "Silage Corn", "Artichoke"
          ],
          advices: [
            { title: "Drip Irrigation & Fertigation", detail: "Because sandy-loam soils have moderate water retention, split nitrogen and potassium applications via drip fertigation." },
            { title: "Downy & Powdery Mildew Early Alert", detail: "During calm, humid mornings with heavy dew, apply preventive copper or sulfur treatments promptly in vineyards and vegetables." },
            { title: "Pre-Harvest Interval (PHI) Compliance", detail: "Strictly observe pre-harvest intervals between final pesticide application and harvest for export-grade produce." }
          ],
          rotation: [
            { year: "Year 1 (Current)", crop: "Tomato / Cotton", type: "Row Crop", nitrogen: "-50 kg/da Nitrogen", desc: "Monitor soil salinity closely following intensive irrigation and fertilization." },
            { year: "Year 2 (Recommended)", crop: "Vetch / Forage Pea", type: "Legume", nitrogen: "+45 kg/da Natural N", desc: "Boosts organic matter via green manuring and balances soil salinity." },
            { year: "Year 3 (Recommended)", crop: "Bread Wheat", type: "Cereal", nitrogen: "Low Input Demand", desc: "Thrives on winter rainfall while allowing the groundwater table to recover." }
          ]
        }
      },
      karadeniz: {
        coords: [40.91118, 40.10091],
        zoom: 15,
        areaNum: "120",
        ndvi: "0.86",
        tr: {
          tag: "Karadeniz",
          name: "Karadeniz Bölgesi (Trabzon - Sürmene)",
          soilBadge: "Organik Asidik Toprak",
          currentCrop: "Fındık & Çay Bahçesi",
          soilPhOrganic: "pH 5.8 • %3.45 Org.",
          yieldBoost: "+%16.0",
          cropsVariety: [
            "Fındık (Tombul/Palaz)", "Çay", "Kivi", "Mısır (Karadeniz Yerel)", 
            "Karalahana", "Çeltik (Delta)", "Kokulu Üzüm", "Yaban Mersini (Likapa)"
          ],
          advices: [
            { title: "Toprak pH Dengeleme (Kireçleme)", detail: "Yüksek yağış nedeniyle yıkanan ve asitleşen topraklarda (pH < 6.0) sonbaharda tarım kireci uygulayarak besin alımını açın." },
            { title: "Kahverengi Kokarca & Fındık Kurdu", detail: "Nisan-Mayıs döneminde zararlı popülasyonunu feromon tuzaklarıyla izleyin; eğimli arazilerde traktör yerine drone ile ilaçlama yapın." },
            { title: "Erozyon & Teraslama", detail: "Eğimli bahçelerde sıra aralarında doğal örtü bitkisi bırakarak şiddetli yağışlarda üst toprak kaybını önleyin." }
          ],
          rotation: [
            { year: "1. Yıl (Mevcut)", crop: "Mısır / Sebze", type: "Tahıl", nitrogen: "-55 kg/da Azot", desc: "Yüksek yağış rejiminde azot yıkanmasına karşı yavaş salınımlı gübre tercih edilir." },
            { year: "2. Yıl (Önerilen)", crop: "Kışlık Bakla / Korunga", type: "Baklagil", nitrogen: "+40 kg/da Doğal Azot", desc: "Ağır ve nemli toprağı kökleriyle havalandırır, erozyonu önler." },
            { year: "3. Yıl (Önerilen)", crop: "Yem Bitkileri / Likapa", type: "Özel Tür", nitrogen: "Asidik Toprak Uyumu", desc: "Bölgenin doğal düşük pH yapısına tam uyum sağlayarak yüksek katma değer üretir." }
          ]
        },
        en: {
          tag: "Black Sea",
          name: "Black Sea Region (Trabzon - Sürmene)",
          soilBadge: "Organic Acidic Soil",
          currentCrop: "Hazelnut & Tea Orchard",
          soilPhOrganic: "pH 5.8 • 3.45% Org.",
          yieldBoost: "+16.0%",
          cropsVariety: [
            "Hazelnut (Tombul/Palaz)", "Tea", "Kiwifruit", "Heirloom Corn", 
            "Black Kale", "Paddy Rice (Delta)", "Isabella Grape", "Blueberry (Likapa)"
          ],
          advices: [
            { title: "Soil pH Balancing (Agricultural Liming)", detail: "In leached acidic soils (pH < 6.0) caused by heavy rainfall, apply agricultural lime in autumn to unlock nutrient availability." },
            { title: "Brown Marmorated Stink Bug & Weevil", detail: "Monitor pest populations with pheromone traps in April-May; use spraying drones instead of tractors on steep slopes." },
            { title: "Erosion Control & Cover Crops", detail: "Maintain natural ground cover between rows on sloped orchards to prevent topsoil runoff during heavy rainstorms." }
          ],
          rotation: [
            { year: "Year 1 (Current)", crop: "Corn / Vegetables", type: "Cereal", nitrogen: "-55 kg/da Nitrogen", desc: "Slow-release fertilizers are preferred to prevent nitrogen leaching under high rainfall." },
            { year: "Year 2 (Recommended)", crop: "Winter Fava Bean / Sainfoin", type: "Legume", nitrogen: "+40 kg/da Natural N", desc: "Aerates heavy, moist soil with deep roots and prevents slope erosion." },
            { year: "Year 3 (Recommended)", crop: "Forage Crops / Blueberry", type: "Specialty Crop", nitrogen: "Acidic Soil Adapted", desc: "Naturally thrives in low-pH soils to generate high value-added yield." }
          ]
        }
      },
      doguanadolu: {
        coords: [38.76242, 41.46689],
        zoom: 15,
        areaNum: "240",
        ndvi: "0.72",
        tr: {
          tag: "Doğu Anadolu",
          name: "Doğu Anadolu Bölgesi (Muş Ovası)",
          soilBadge: "Kestanerengi Tınlı",
          currentCrop: "Şeker Pancarı & Yem Bitkileri",
          soilPhOrganic: "pH 7.5 • %1.95 Org.",
          yieldBoost: "+%20.1",
          cropsVariety: [
            "Şeker Pancarı", "Yonca", "Korunga", "Yazlık Arpa", 
            "Kışlık Çavdar", "Patates", "Kayısı (Malatya/Iğdır)", "Fiğ", "Silajlık Mısır"
          ],
          advices: [
            { title: "Kısa Vejetasyon & Erken Don Koruması", detail: "İlkbahar geç donları ve sonbahar erken donlarına karşı soğuğa dayanıklı sertifikalı çeşitler kullanın; gece 4°C altında yağmurlama don sulaması hazırlığı yapın." },
            { title: "Kaba Yem & Hayvancılık Entegrasyonu", detail: "Tahıl hasadı sonrası yonca ve korunga ekimiyle hem yüksek proteinli kaba yem üretin hem de ahır gübresini kompostlayarak toprağa geri kazandırın." },
            { title: "Pancar Kist Nematodu Önlemi", detail: "Şeker pancarı ekilen parsellerde en az 3 yıl üst üste pancar ekmeyin; araya mutlaka tahıl ve baklagil sokun." }
          ],
          rotation: [
            { year: "1. Yıl (Mevcut)", crop: "Şeker Pancarı", type: "Çapa Bitkisi", nitrogen: "-55 kg/da Azot", desc: "Derin kök sistemi toprağı işler ancak kist nematodu riskine karşı münavebe şarttır." },
            { year: "2. Yıl (Önerilen)", crop: "Arpa / Yulaf", type: "Tahıl", nitrogen: "-35 kg/da Azot", desc: "Kısa vejetasyon süresine uygundur, nematod popülasyonunu baskılar." },
            { year: "3. Yıl (Önerilen)", crop: "Yonca / Korunga", type: "Baklagil Yem", nitrogen: "+60 kg/da Doğal Azot", desc: "Bölge hayvancılığına kaliteli kaba yem sağlarken toprağı tamamen yeniler." }
          ]
        },
        en: {
          tag: "Eastern Anatolia",
          name: "Eastern Anatolia Region (Muş Plain)",
          soilBadge: "Chestnut Loam",
          currentCrop: "Sugar Beet & Forage Crops",
          soilPhOrganic: "pH 7.5 • 1.95% Org.",
          yieldBoost: "+20.1%",
          cropsVariety: [
            "Sugar Beet", "Alfalfa", "Sainfoin", "Spring Barley", 
            "Winter Rye", "Potato", "Apricot (Malatya/Iğdır)", "Vetch", "Silage Corn"
          ],
          advices: [
            { title: "Short Growing Season & Frost Protection", detail: "Use certified cold-hardy cultivars against late spring and early autumn frosts; prepare overhead frost-protection sprinklers below 4°C." },
            { title: "Forage & Livestock Integration", detail: "Follow cereal harvests with alfalfa and sainfoin to produce high-protein forage while returning composted manure to the soil." },
            { title: "Sugar Beet Cyst Nematode Prevention", detail: "Never plant sugar beets consecutively on the same plot for at least 3 years; rotate with cereals and legumes." }
          ],
          rotation: [
            { year: "Year 1 (Current)", crop: "Sugar Beet", type: "Row Crop", nitrogen: "-55 kg/da Nitrogen", desc: "Deep roots condition the soil, but rotation is mandatory to prevent cyst nematodes." },
            { year: "Year 2 (Recommended)", crop: "Barley / Oats", type: "Cereal", nitrogen: "-35 kg/da Nitrogen", desc: "Well-suited for short growing windows and suppresses nematode populations." },
            { year: "Year 3 (Recommended)", crop: "Alfalfa / Sainfoin", type: "Forage Legume", nitrogen: "+60 kg/da Natural N", desc: "Supplies high-grade livestock forage while fully regenerating soil fertility." }
          ]
        }
      }
    };

    let customRules = [
      {
        id: 1,
        metric: 'temp',
        operator: '<',
        threshold: 10,
        actionTr: 'Sera ısıtıcılarını ve don koruma perdelerini aktif et',
        actionEn: 'Activate greenhouse heaters and frost protection curtains'
      },
      {
        id: 2,
        metric: 'moisture',
        operator: '<',
        threshold: 30,
        actionTr: 'Otomatik damla sulama vanalarını 45 dk aç',
        actionEn: 'Open automated drip irrigation valves for 45 mins'
      },
      {
        id: 3,
        metric: 'wind',
        operator: '>',
        threshold: 15,
        actionTr: 'İlaçlama dronlarını güvenli iniş moduna al',
        actionEn: 'Switch spraying drones to safe return-to-home landing mode'
      }
    ];

    let selectedCoordinates = [...regionsData.icanadolu.coords];
    let lastMapClickCoordinates = [...selectedCoordinates];
    let isCustomLocation = false;
    let activeAssignedField = null;
    let cameraTargetField = null;
    let assignedFields = [];
    let assignedFieldsError = null;
    let assignedFieldsLoading = false;
    let assignedFieldsLoaded = false;
    let authUserIsAdmin = false;
    let adminProfiles = [];
    let adminAssignments = [];
    let authMode = 'signin';
    let locationRequestId = 0;
    let latestAgronomyData = {
      forecast: null,
      climate: null,
      soil: null,
      forecastError: null,
      climateError: null,
      soilError: null,
      loading: true
    };
    let latestLiveMetrics = { temp: null, moisture: null, wind: null, humidity: null };
    let fieldFinanceRecords = [];
    let fieldDiagnosisRecords = [];
    let fieldTelemetryRecords = [];
    let fieldAlertRecords = [];
    let fieldCarbonEvidenceRecords = [];
    let currentMonthlyAiReport = null;
    let currentLiveFieldAlerts = [];
    let printDataWarnings = [];
    let aiReportRequestId = 0;
    let photoAiRequestId = 0;
    let duoSyncDisconnect = null;
    let duoSyncUserId = null;
    let duoRealtimeStatus = 'CLOSED';

    const turkeyBounds = L.latLngBounds(
      L.latLng(35.80, 25.60),
      L.latLng(42.20, 44.90)
    );

    let map = L.map('map', {
      maxBounds: turkeyBounds,
      maxBoundsViscosity: 1.0,
      minZoom: 6,
      attributionControl: false,
      preferCanvas: true,
      zoomAnimation: false,
      fadeAnimation: false,
      markerZoomAnimation: false
    }).setView(regionsData.icanadolu.coords, regionsData.icanadolu.zoom);

    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      crossOrigin: 'anonymous'
    }).addTo(map);

    let fieldPolygon = null;
    let adminParcelLayer = null;
    let adminParcelGeojson = null;
    let adminParcelMeasurement = null;
    let adminTkgmSource = false;
    let parcelDrawHandler = null;
    let parcelDrawingActive = false;
    let droneAreaDrawHandler = null;
    let droneAreaDrawingActive = false;
    let droneAreaLayer = null;
    let manualDroneAreaGeojson = null;
    let activeCustomPolygon = null;
    let magicSelectionActive = false;
    let suppressMapClickUntil = 0;
    let ndviLayer = null;
    let ndviLayerEnabled = false;
    let latestNdvi = null;
    let activeHlsPlayer = null;
    let photoCameraStream = null;
    let photoSource = null;
    let photoSourceObjectUrl = null;
    let currentWatermarkedPhoto = null;
    let currentWatermarkedPhotoUrl = null;
    let savedFieldMarker = null;
    let fieldLogEntries = [];
    let fieldLogLoading = false;
    let flightPathLine = null;
    let droneMarker = null;
    let droneInterval = null;
    let isDroneFlying = false;
    let currentWaypoints = [];
    let currentStep = 0;

    const droneIcon = L.divIcon({
      className: 'drone-marker',
      html: `
        <div class="drone-pin">
          <div id="sprayRing" class="spray-ring hidden"></div>
          <div class="drone-core">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4.93 4.93l4.24 4.24"/><path d="M14.83 14.83l4.24 4.24"/><path d="M14.83 9.17l4.24 -4.24"/><path d="M4.93 19.07l4.24 -4.24"/><circle cx="4.5" cy="4.5" r="2.5"/><circle cx="19.5" cy="4.5" r="2.5"/><circle cx="4.5" cy="19.5" r="2.5"/><circle cx="19.5" cy="19.5" r="2.5"/></svg>
          </div>
        </div>
      `,
      iconSize: [48, 48],
      iconAnchor: [24, 24]
    });

    function setLanguage(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;

      document.getElementById('langBtnTr').classList.toggle('active', lang === 'tr');
      document.getElementById('langBtnEn').classList.toggle('active', lang === 'en');

      const t = uiTranslations[lang];
      document.querySelectorAll('[data-tr][data-en]').forEach(element => {
        element.textContent = lang === 'en' ? element.dataset.en : element.dataset.tr;
      });
      document.getElementById('workspaceNavigation').setAttribute(
        'aria-label',
        lang === 'en' ? 'Main navigation' : 'Ana gezinme'
      );
      window.updateWorkspaceNavigationLabels();
      window.updateWorkspaceNavigationOffset();
      window.updateWorkspaceDeviceInfo(lang);
      document.title = t.pageTitle;
      document.getElementById('brandSubtitle').textContent = t.brandSubtitle;
      document.getElementById('btnPdfText').textContent = t.btnPdf;
      document.getElementById('printMainTitle').textContent = t.printMainTitle;
      document.getElementById('printDateLabel').textContent = t.printDateLabel;

      document.getElementById('lblSolar').textContent = t.lblSolar;
      document.getElementById('noteSolar').textContent = t.noteSolar;
      document.getElementById('lblMoisture').textContent = t.lblMoisture;
      document.getElementById('lblNdvi').textContent = t.lblNdvi;
      document.getElementById('noteNdvi').textContent = t.noteNdvi;
      document.getElementById('lblWeather').textContent = t.lblWeather;

      document.getElementById('btnResetDrone').title = t.btnResetTitle;
      document.getElementById('hudStatusText').textContent = t.hudStatus;
      document.getElementById('hudAltLabel').textContent = t.hudAlt;
      document.getElementById('hudFlowLabel').textContent = t.hudFlow;
      document.getElementById('hudFlowVal').textContent = t.hudFlowVal;
      document.getElementById('hudBatLabel').textContent = t.hudBat;

      document.getElementById('lblSoilProfile').textContent = t.lblSoilProfile;
      document.getElementById('lblCurrentCrop').textContent = t.lblCurrentCrop;
      document.getElementById('lblSoilPh').textContent = t.lblSoilPh;
      document.getElementById('lblSprayStatus').textContent = t.lblSprayStatus;
      document.getElementById('lblRegionalCrops').textContent = t.lblRegionalCrops;
      document.getElementById('lblAiAnalysisTitle').textContent = t.lblAiAnalysisTitle;

      document.getElementById('lblAutoTitle').textContent = t.lblAutoTitle;
      document.getElementById('lblLiveTrigger').textContent = t.lblLiveTrigger;
      document.getElementById('lblAutoSub').textContent = t.lblAutoSub;

      const metricSel = document.getElementById('ruleMetric');
      metricSel.options[0].text = t.optTemp;
      metricSel.options[1].text = t.optMoisture;
      metricSel.options[2].text = t.optWind;
      metricSel.options[3].text = t.optHumidity;

      const opSel = document.getElementById('ruleOperator');
      opSel.options[0].text = t.optLess;
      opSel.options[1].text = t.optGreater;

      document.getElementById('ruleThreshold').placeholder = t.phThreshold;
      document.getElementById('ruleAction').placeholder = t.phAction;
      document.getElementById('btnAddRule').textContent = t.btnAddRule;

      document.getElementById('lblAdviceTitle').textContent = t.lblAdviceTitle;
      document.getElementById('lblAdviceSub').textContent = t.lblAdviceSub;
      document.getElementById('lblRotationTitle').textContent = t.lblRotationTitle;
      document.getElementById('lblRotationSub').textContent = t.lblRotationSub;
      document.getElementById('lblYieldBoost').textContent = t.lblYieldBoost;
      document.getElementById('latitudeLabel').textContent = t.latitudeLabel;
      document.getElementById('longitudeLabel').textContent = t.longitudeLabel;
      document.getElementById('coordinateSubmit').textContent = t.coordinateSubmit;

      const regionSel = document.getElementById('regionSelect');
      Array.from(regionSel.options).forEach(opt => {
        if (t.regionsSelect[opt.value]) {
          opt.text = t.regionsSelect[opt.value];
        }
      });

      updateAuthLabels();
      updateDroneButtonLabel();
      document.getElementById('btnSelectDroneAreaLabel').textContent = t.btnSelectDroneArea;
      document.getElementById('btnMagicSelectionLabel').textContent = t.magicSelection;
      document.getElementById('drawDroneRectangle').textContent = t.droneRectangle;
      document.getElementById('drawDronePolygon').textContent = t.dronePolygon;
      document.getElementById('restoreDroneArea').textContent = t.droneRestoreArea;
      document.getElementById('btnExportDroneKmlLabel').textContent = t.droneKmlExport;
      document.getElementById('dronePlannerTitle').textContent = t.dronePlannerTitle;
      document.getElementById('droneModelLabel').textContent = t.droneModelLabel;
      document.getElementById('droneModeLabel').textContent = t.droneModeLabel;
      document.getElementById('droneOperationMode').options[0].text = t.droneLiquidMode;
      document.getElementById('droneOperationMode').options[1].text = t.droneSolidMode;
      document.getElementById('droneDoseLabel').textContent = t.droneDoseLabel;
      document.getElementById('droneAreaLabel').textContent = t.droneAreaLabel;
      document.getElementById('droneTotalLabel').textContent = t.droneTotalLabel;
      document.getElementById('droneSortieLabel').textContent = t.droneSortieLabel;
      document.getElementById('droneDurationLabel').textContent = t.droneDurationLabel;
      document.getElementById('droneTankSpecLabel').textContent = t.droneTankSpecLabel;
      document.getElementById('droneFlowSpecLabel').textContent = t.droneFlowSpecLabel;
      document.getElementById('droneWidthSpecLabel').textContent = t.droneWidthSpecLabel;
      document.getElementById('droneRadarSpecLabel').textContent = t.droneRadarSpecLabel;
      document.getElementById('droneKmlNote').textContent = t.droneKmlNote;
      updateDroneModelOptions();
      updateDroneModelSpecs();
      renderRegionUI(currentRegionKey);
      renderLiveDiagnostics();
      renderDataPanels();
      renderDroneOperationSummary();
      evaluateAndRenderRules();
    }

    function updateAuthLabels() {
      const t = uiTranslations[currentLang].auth;
      const pageText = uiTranslations[currentLang];
      document.getElementById('authOpenLabel').textContent = t.open;
      document.getElementById('authSignOutButton').textContent = t.signOut;
      document.querySelectorAll('.auth-close').forEach(button => {
        button.setAttribute('aria-label', t.close);
      });
      document.getElementById('assignedFieldsLabel').textContent = t.assignedFields;
      document.getElementById('adminPanelLinkLabel').textContent = t.adminPanel;
      document.getElementById('plantedCropsInput').placeholder =
        currentLang === 'tr' ? 'Zeytin, Ceviz, Buğday' : 'Olive, Walnut, Wheat';
      document.getElementById('ndviToggleLabel').textContent =
        ndviLayerEnabled ? pageText.ndviToggleOff : pageText.ndviToggleOn;
      document.getElementById('ndviLegendLow').textContent = pageText.ndviLegendLow;
      document.getElementById('ndviLegendHigh').textContent = pageText.ndviLegendHigh;
      document.getElementById('ndviSourceNote').textContent = pageText.ndviSourceNote;
      updateCameraLabels();
      updateFieldLogLabels();
      updateAiLabels();
      document.getElementById('authModalTitle').textContent = t.title;
      document.getElementById('authUsernameLabel').textContent = t.username;
      document.getElementById('authUsername').placeholder = t.usernamePlaceholder;
      document.getElementById('authPasswordLabel').textContent = t.password;
      document.getElementById('authPassword').autocomplete =
        authMode === 'signup' ? 'new-password' : 'current-password';
      setAuthMode(authMode, false);
      setAuthGateMode(
        document.getElementById('authGateSignupTab').getAttribute('aria-selected') === 'true'
          ? 'signup'
          : 'signin',
        false
      );
      renderAssignedFieldsList();
    }

    function updateCameraLabels() {
      const t = uiTranslations[currentLang].camera;
      document.getElementById('openCameraModalLabel').textContent = t.open;
      document.getElementById('cameraModalTitle').textContent = t.open;
      document.getElementById('cameraTabLive').textContent = t.liveTab;
      document.getElementById('cameraTabPhoto').textContent = t.photoTab;
      document.getElementById('cameraModalClose').setAttribute('aria-label', t.close);
      document.getElementById('cameraSelect').setAttribute('aria-label', t.selectCamera);
      document.getElementById('downloadCameraFrameButton').textContent = t.frameDownload;
      document.getElementById('removeCameraButton').textContent = t.removeCamera;
      document.getElementById('cameraNameInput').placeholder = t.cameraNamePlaceholder;
      document.getElementById('cameraTypeInput').setAttribute('aria-label', t.cameraTypeLabel);
      document.getElementById('cameraUrlInput').placeholder = t.cameraUrlPlaceholder;
      document.getElementById('addCameraButton').textContent = t.addCamera;
      document.getElementById('startPhotoCameraButton').textContent = t.startCamera;
      document.getElementById('choosePhotoButton').textContent = t.choosePhoto;
      document.getElementById('capturePhotoButton').textContent = t.capturePhoto;
      document.getElementById('downloadPhotoButton').textContent = t.downloadPhoto;
      document.getElementById('savePhotoNoteButton').textContent = t.saveNote;
      document.getElementById('photoNoteInput').placeholder = t.notePlaceholder;
      document.getElementById('photoLocalNote').textContent = t.localNote;
      document.getElementById('cameraTypeInput').options[0].text = 'HLS (.m3u8)';
      document.getElementById('cameraTypeInput').options[1].text = 'MJPEG';
    }

    function updateFieldLogLabels() {
      const t = uiTranslations[currentLang].fieldLog;
      document.getElementById('openFieldLogModalLabel').textContent = t.open;
      document.getElementById('fieldLogModalTitle').textContent = t.title;
      document.getElementById('fieldLogModalClose').setAttribute('aria-label', t.cancel);
      document.getElementById('fieldLogTypeLabel').textContent = t.type;
      document.getElementById('fieldLogDateLabel').textContent = t.date;
      document.getElementById('fieldLogAmountLabel').textContent = t.amount;
      document.getElementById('fieldLogUnit').placeholder = t.unitPlaceholder;
      document.getElementById('fieldLogNoteLabel').textContent = t.note;
      document.getElementById('fieldLogNote').placeholder = t.notePlaceholder;
      document.getElementById('cancelFieldLogEditButton').textContent = t.cancel;
      document.getElementById('fieldLogListTitle').textContent = t.list;
      document.getElementById('offlineBannerText').textContent = t.offlineBanner;
      Array.from(document.getElementById('fieldLogType').options).forEach(option => {
        option.textContent = t.operations[option.value];
      });
      if (!document.getElementById('fieldLogId').value) {
        document.getElementById('saveFieldLogButton').textContent = t.add;
      } else {
        document.getElementById('saveFieldLogButton').textContent = t.save;
      }
      if (fieldLogEntries) renderFieldLogList();
    }

    function updateAiLabels() {
      const t = uiTranslations[currentLang].ai;
      document.getElementById('aiReportButtonLabel').textContent = t.reportButton;
      document.getElementById('analyzePhotoButtonLabel').textContent = t.photoButton;
      document.querySelector('#aiReportResultTitle span').textContent = t.reportTitle;
      document.querySelector('#photoAiResultTitle span').textContent = t.photoTitle;
    }

    function updateDroneButtonLabel() {
      const t = uiTranslations[currentLang];
      if (isDroneFlying) {
        document.getElementById('btnStartDroneText').textContent = t.btnPauseDrone;
      } else if (isDroneCompleted) {
        document.getElementById('btnStartDroneText').textContent = t.btnDoneDrone;
      } else if (currentStep > 0) {
        document.getElementById('btnStartDroneText').textContent = t.btnResumeDrone;
      } else {
        document.getElementById('btnStartDroneText').textContent = t.btnStartDrone;
      }
    }

    function getPolygonParts(geojson, result = []) {
      const normalized = normalizeGeojson(geojson);
      if (!normalized) return result;
      if (normalized.type === 'FeatureCollection') {
        normalized.features.forEach(feature => getPolygonParts(feature, result));
        return result;
      }

      const geometry = normalized.type === 'Feature' ? normalized.geometry : normalized;
      if (geometry?.type === 'Polygon') result.push(geometry.coordinates);
      if (geometry?.type === 'MultiPolygon') result.push(...geometry.coordinates);
      return result;
    }

    function pointInRing(longitude, latitude, ring) {
      let inside = false;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i];
        const [xj, yj] = ring[j];
        const cross = (longitude - xi) * (yj - yi) - (latitude - yi) * (xj - xi);
        const onSegment = Math.abs(cross) < 1e-10
          && longitude >= Math.min(xi, xj) - 1e-10
          && longitude <= Math.max(xi, xj) + 1e-10
          && latitude >= Math.min(yi, yj) - 1e-10
          && latitude <= Math.max(yi, yj) + 1e-10;
        if (onSegment) return true;

        const crossesLatitude = (yi > latitude) !== (yj > latitude);
        if (crossesLatitude && longitude < ((xj - xi) * (latitude - yi)) / (yj - yi) + xi) {
          inside = !inside;
        }
      }
      return inside;
    }

    function pointInFlightArea(latitude, longitude, polygons) {
      return polygons.some(rings => rings.length > 0
        && pointInRing(longitude, latitude, rings[0])
        && !rings.slice(1).some(ring => pointInRing(longitude, latitude, ring)));
    }

    function scanlineIntervals(rings, latitude) {
      const intersections = [];
      rings.forEach(ring => {
        for (let i = 0; i < ring.length; i++) {
          const start = ring[i];
          const end = ring[(i + 1) % ring.length];
          if ((start[1] > latitude) === (end[1] > latitude)) continue;
          intersections.push(start[0] + ((latitude - start[1]) * (end[0] - start[0])) / (end[1] - start[1]));
        }
      });

      intersections.sort((a, b) => a - b);
      const intervals = [];
      for (let i = 0; i + 1 < intersections.length; i += 2) {
        if (intersections[i + 1] - intersections[i] > 1e-10) {
          intervals.push([intersections[i], intersections[i + 1]]);
        }
      }
      return intervals;
    }

    function distanceBetweenLatLngs(start, end) {
      const averageLatitude = ((start[0] + end[0]) / 2) * Math.PI / 180;
      const northMeters = (end[0] - start[0]) * 111320;
      const eastMeters = (end[1] - start[1]) * 111320 * Math.cos(averageLatitude);
      return Math.hypot(northMeters, eastMeters);
    }

    function connectorStaysInside(start, end, polygons) {
      const steps = Math.min(300, Math.max(2, Math.ceil(distanceBetweenLatLngs(start, end) / 5)));
      for (let step = 0; step <= steps; step++) {
        const ratio = step / steps;
        const latitude = start[0] + (end[0] - start[0]) * ratio;
        const longitude = start[1] + (end[1] - start[1]) * ratio;
        if (!pointInFlightArea(latitude, longitude, polygons)) return false;
      }
      return true;
    }

    function appendFlightLine(points, start, end) {
      const steps = Math.min(120, Math.max(2, Math.ceil(distanceBetweenLatLngs(start, end) / 20)));
      for (let step = 1; step <= steps; step++) {
        const ratio = step / steps;
        points.push([
          start[0] + (end[0] - start[0]) * ratio,
          start[1] + (end[1] - start[1]) * ratio
        ]);
      }
    }

    function generateFlightWaypoints(geojson, spacingMeters = getSelectedDroneSwathWidth()) {
      const polygons = getPolygonParts(geojson);
      const allCoordinates = polygons.flat(2);
      if (!allCoordinates.length) return { raw: [], smooth: [] };

      const latitudes = allCoordinates.map(coordinate => coordinate[1]);
      const minLat = Math.min(...latitudes);
      const maxLat = Math.max(...latitudes);
      const fieldHeightMeters = (maxLat - minLat) * 111320;
      const safeSpacing = Number.isFinite(spacingMeters) && spacingMeters > 0
        ? spacingMeters
        : 10;
      const rows = Math.max(1, Math.min(2000, Math.ceil(fieldHeightMeters / safeSpacing) - 1));
      const raw = [];
      const smooth = [];
      let previousEnd = null;

      for (let row = 1; row <= rows; row++) {
        const latitude = minLat + ((maxLat - minLat) * row) / (rows + 1) + 2e-10;
        const intervals = polygons
          .flatMap(polygon => scanlineIntervals(polygon, latitude))
          .sort((a, b) => a[0] - b[0]);
        if (row % 2 === 0) intervals.reverse();

        intervals.forEach(([west, east]) => {
          const insetLongitude = 1.5 / (111320 * Math.max(0.01, Math.cos(latitude * Math.PI / 180)));
          if (east - west <= insetLongitude * 2) return;
          const start = [latitude, row % 2 === 0 ? east - insetLongitude : west + insetLongitude];
          const end = [latitude, row % 2 === 0 ? west + insetLongitude : east - insetLongitude];
          raw.push([start, end]);

          if (!previousEnd) {
            smooth.push(start);
          } else if (connectorStaysInside(previousEnd, start, polygons)) {
            appendFlightLine(smooth, previousEnd, start);
          } else {
            smooth.push(start);
          }
          appendFlightLine(smooth, start, end);
          previousEnd = end;
        });
      }

      return { raw, smooth };
    }

    const ruleWebhookThrottle = new Map();
    const ruleWebhookStatus = new Map();
    const RULE_WEBHOOK_COOLDOWN_MS = 5 * 60 * 1000;

    async function dispatchRuleWebhook(rule, metricInfo, actionText) {
      const url = typeof rule.webhookUrl === 'string' ? rule.webhookUrl.trim() : '';
      if (!url || !/^https?:\/\//i.test(url)) return;
      const now = Date.now();
      const lastSent = ruleWebhookThrottle.get(rule.id) || 0;
      if (now - lastSent < RULE_WEBHOOK_COOLDOWN_MS) return;
      ruleWebhookThrottle.set(rule.id, now);
      const payload = {
        field: activeAssignedField?.field_name || currentRegion || 'MECMua Parseli',
        rule: `${metricInfo.name} ${rule.operator} ${rule.threshold}${metricInfo.unit}`,
        sensorValue: metricInfo.val,
        threshold: rule.threshold,
        action: actionText,
        triggeredAt: new Date().toISOString()
      };
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        ruleWebhookStatus.set(rule.id, { ok: true, message: `Webhook gönderildi (${new Date().toLocaleTimeString('tr-TR')})` });
      } catch (error) {
        console.warn('Webhook POST failed:', error);
        ruleWebhookStatus.set(rule.id, {
          ok: false,
          message: `Webhook uyarısı (CORS/bağlantı hatası): ${error.message || 'İstek engellendi.'}`
        });
      }
      const statusEl = document.getElementById(`ruleWebhookStatus-${rule.id}`);
      if (statusEl) {
        const st = ruleWebhookStatus.get(rule.id);
        statusEl.textContent = st?.message || '';
        statusEl.style.color = st?.ok ? '#74A886' : '#E07A5F';
      }
    }

    function evaluateAndRenderRules() {
      const container = document.getElementById('automationRulesList');
      const t = uiTranslations[currentLang];
      const speedUnit = currentLang === 'tr' ? ' km/sa' : ' km/h';

      const metricLabels = {
        temp: { name: t.mTemp, unit: '°C', val: latestLiveMetrics.temp },
        moisture: { name: t.mMoisture, unit: '%', val: latestLiveMetrics.moisture },
        wind: { name: t.mWind, unit: speedUnit, val: latestLiveMetrics.wind },
        humidity: { name: t.mHumidity, unit: '%', val: latestLiveMetrics.humidity }
      };

      container.innerHTML = customRules.map(rule => {
        const m = metricLabels[rule.metric];
        const hasValue = Number.isFinite(m.val);
        const isTriggered = hasValue && (rule.operator === '<' ? (m.val < rule.threshold) : (m.val > rule.threshold));
        const actionText = currentLang === 'tr' ? (rule.actionTr || rule.actionEn) : (rule.actionEn || rule.actionTr);
        const liveValue = hasValue ? formatAgriNumber(m.val, 1) : '--';
        const st = ruleWebhookStatus.get(rule.id);
        if (isTriggered && rule.webhookUrl) {
          dispatchRuleWebhook(rule, m, actionText);
        }
        const safeWebhookNote = st
          ? `<div id="ruleWebhookStatus-${rule.id}" style="font-size:11px;margin-top:4px;color:${st.ok ? '#74A886' : '#E07A5F'};"></div>`
          : (rule.webhookUrl ? `<div id="ruleWebhookStatus-${rule.id}" style="font-size:11px;margin-top:4px;color:#9BA69E;">Webhook hazır</div>` : '');

        return `
          <div class="rule-item ${isTriggered ? 'is-triggered' : ''}">
            <div>
              <div>
                <span class="rule-badge">${isTriggered ? t.badgeTriggered : t.badgeStandby}</span>
                <span class="rule-cond">
                  ${t.condLabel}: ${m.name} ${rule.operator} ${rule.threshold}${m.unit} <span style="color:#646B66;font-weight:400;">(${t.liveLabel}: ${liveValue}${m.unit})</span>
                </span>
              </div>
              <p class="rule-act">→ ${actionText}</p>
              ${safeWebhookNote}
            </div>
            <button onclick="deleteRule(${rule.id})" class="btn-del no-print" title="${t.delRuleTitle}">
              <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;">
                <path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="m19 6-1 14H6L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path>
              </svg>
            </button>
          </div>
        `;
      }).join('');
      for (const rule of customRules) {
        const st = ruleWebhookStatus.get(rule.id);
        if (st) {
          const el = document.getElementById(`ruleWebhookStatus-${rule.id}`);
          if (el) el.textContent = st.message;
        }
      }
    }

    function addCustomRule() {
      const t = uiTranslations[currentLang];
      const metric = document.getElementById('ruleMetric').value;
      const operator = document.getElementById('ruleOperator').value;
      const threshold = parseFloat(document.getElementById('ruleThreshold').value);
      const action = document.getElementById('ruleAction').value.trim();
      const webhookInput = document.getElementById('ruleWebhookUrl');
      const webhookUrl = webhookInput ? webhookInput.value.trim() : '';

      if (isNaN(threshold) || !action) {
        alert(t.alertInvalidRule);
        return;
      }
      if (webhookUrl && !/^https?:\/\//i.test(webhookUrl)) {
        alert('Webhook URL http:// veya https:// ile başlamalıdır.');
        return;
      }

      customRules.unshift({
        id: Date.now(),
        metric,
        operator,
        threshold,
        actionTr: action,
        actionEn: action,
        webhookUrl
      });
      document.getElementById('ruleAction').value = '';
      if (webhookInput) webhookInput.value = '';
      evaluateAndRenderRules();
    }

    function deleteRule(id) {
      customRules = customRules.filter(r => r.id !== id);
      evaluateAndRenderRules();
    }

    function formatAgriNumber(value, decimals = 1) {
      return Number.isFinite(value)
        ? value.toLocaleString(currentLang === 'tr' ? 'tr-TR' : 'en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        })
        : '--';
    }

    function normalizeGeojson(geojson) {
      if (typeof geojson !== 'string') return geojson;
      try {
        return JSON.parse(geojson);
      } catch (error) {
        console.error('Could not parse saved parcel GeoJSON:', error);
        return null;
      }
    }

    function parcelMeasurement(geojson) {
      const normalized = normalizeGeojson(geojson);
      if (!normalized) return null;
      try {
        return MECMuaAgriData.measureParcel(normalized);
      } catch (error) {
        console.error('Could not measure parcel geometry:', error);
        return null;
      }
    }

    function getAdminCadastralProperties() {
      const inputs = {
        il: 'adminIl',
        ilce: 'adminIlce',
        mahalle: 'adminMahalle',
        ada_no: 'adminAdaNo',
        parsel_no: 'adminParselNo'
      };
      return Object.fromEntries(Object.entries(inputs)
        .map(([key, id]) => [key, document.getElementById(id).value.trim()])
        .filter(([, value]) => value));
    }

    function fillAdminCadastralForm(properties = {}) {
      const normalized = MECMuaAgriData.normalizeCadastralProperties(properties);
      const inputs = {
        il: 'adminIl',
        ilce: 'adminIlce',
        mahalle: 'adminMahalle',
        ada_no: 'adminAdaNo',
        parsel_no: 'adminParselNo'
      };
      Object.entries(inputs).forEach(([key, id]) => {
        document.getElementById(id).value = normalized[key] || '';
      });
    }

    function cadastralSummary(geojson) {
      if (!geojson) return '';
      const feature = normalizeGeojson(geojson);
      const properties = MECMuaAgriData.normalizeCadastralProperties(feature?.properties || {});
      const ada = properties.ada_no || '';
      const parsel = properties.parsel_no || '';
      if (!ada && !parsel) return '';

      const t = uiTranslations[currentLang];
      const locality = [properties.il, properties.ilce, properties.mahalle]
        .filter(Boolean)
        .join(' / ');
      const parcelDetails = [
        ada ? `${t.cadastreBlockLabel} ${ada}` : '',
        parsel ? `${t.cadastreParcelLabel} ${parsel}` : ''
      ].filter(Boolean).join(' • ');
      return `${t.cadastrePrefix} ${locality ? `${locality} • ` : ''}${parcelDetails}`;
    }

    function getCurrentParcelMeasurement() {
      if (activeAssignedField?.geojson_data) {
        return parcelMeasurement(activeAssignedField.geojson_data);
      }
      return null;
    }

    function getActiveDroneAreaGeojson() {
      const candidates = [
        manualDroneAreaGeojson,
        activeCustomPolygon,
        droneAreaLayer?.toGeoJSON?.(),
        activeAssignedField?.geojson_data,
        fieldPolygon?.toGeoJSON?.()
      ];
      for (const candidate of candidates) {
        const geojson = normalizeGeojson(candidate);
        if (!geojson) continue;
        try {
          if (getPolygonParts(geojson).length) return geojson;
        } catch (error) {
          console.warn('Skipping invalid drone area geometry:', error);
        }
      }
      return null;
    }

    function updateDroneModelOptions() {
      const select = document.getElementById('droneModelSelect');
      const selectedModelKey = select.value || 'dji_t50';
      select.replaceChildren(...Object.entries(MECMuaAgriData.DRONE_MODELS).map(([key, model]) => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = model.name;
        return option;
      }));
      select.value = MECMuaAgriData.DRONE_MODELS[selectedModelKey]
        ? selectedModelKey
        : 'dji_t50';
    }

    function getSelectedDroneModel() {
      return MECMuaAgriData.DRONE_MODELS[
        document.getElementById('droneModelSelect').value
      ];
    }

    function getSelectedDroneMode() {
      return document.getElementById('droneOperationMode').value;
    }

    function getSelectedDroneSwathWidth() {
      const model = getSelectedDroneModel();
      return getSelectedDroneMode() === 'liquid'
        ? model.sprayWidthMeters
        : model.spreadWidthMeters;
    }

    function updateDroneModelSpecs() {
      const model = getSelectedDroneModel();
      const mode = getSelectedDroneMode();
      const t = uiTranslations[currentLang];
      document.getElementById('droneTankSpec').textContent =
        `${model.liquidTankLiters} L • ${model.solidTankKg} kg / ${model.solidHopperLiters} L`;
      document.getElementById('droneFlowSpec').textContent = model.maxFlowDescription;
      document.getElementById('droneWidthSpec').textContent = [
        t.droneWidthLiquid
          .replace('{width}', formatAgriNumber(model.sprayWidthMeters, 1))
          .replace('{range}', model.sprayWidthRange),
        t.droneWidthSolid.replace('{width}', formatAgriNumber(model.spreadWidthMeters, 1))
      ].join(' • ');
      document.getElementById('droneRadarSpec').textContent = model.radar;
      document.getElementById('droneCapacityNote').textContent =
        t.droneCapacityNote.replace(
          '{capacity}',
          formatAgriNumber(model.capacityDecaresPerHour, 0)
        );
      document.getElementById('droneDoseInput').setAttribute(
        'aria-label',
          `${t.droneDoseLabel} (${mode === 'liquid' ? 'L/da' : 'kg/da'})`
      );
      document.getElementById('droneDoseLabel').textContent =
          `${t.droneDoseLabel} (${mode === 'liquid' ? 'L/da' : 'kg/da'})`;
      document.getElementById('hudFlowVal').textContent =
          `${formatAgriNumber(model.maxFlowLpm, 0)} ${currentLang === 'tr' ? 'L/dk' : 'L/min'}`;
    }

    function handleDroneModelChange() {
      updateDroneModelSpecs();
      renderDroneOperationSummary();
      const geojson = getActiveDroneAreaGeojson();
      if (geojson) renderDroneRoute(geojson);
    }

    function handleDroneModeChange() {
      document.getElementById('droneDoseInput').value =
        getSelectedDroneMode() === 'liquid' ? '2' : '10';
      updateDroneModelSpecs();
      renderDroneOperationSummary();
      const geojson = getActiveDroneAreaGeojson();
      if (geojson) renderDroneRoute(geojson);
    }

    function renderDroneOperationSummary(geojsonOverride) {
      const t = uiTranslations[currentLang];
      const geojson = geojsonOverride || getActiveDroneAreaGeojson();
      const measurement = geojson ? parcelMeasurement(geojson) : null;
      const areaValue = document.getElementById('droneAreaValue');
      const totalValue = document.getElementById('droneTotalValue');
      const sortieValue = document.getElementById('droneSortieValue');
      const durationValue = document.getElementById('droneDurationValue');
      const printSummary = document.getElementById('printDjiOperation');
      const doseInput = document.getElementById('droneDoseInput');

      if (!measurement) {
        areaValue.textContent = t.droneAreaUnavailable;
        totalValue.textContent = '--';
        sortieValue.textContent = '--';
        durationValue.textContent = '--';
        printSummary.textContent = '';
        printSummary.hidden = true;
        return;
      }

      const mode = getSelectedDroneMode();
      const modelKey = document.getElementById('droneModelSelect').value;
      const dose = Number(doseInput.value);
      try {
        if (!Number.isFinite(dose) || dose <= 0) {
          throw new RangeError(t.droneDoseInvalid);
        }
        const operation = MECMuaAgriData.calculateDroneOperation(
          modelKey,
          measurement.areaDecares,
          mode,
          dose
        );
        const area = formatAgriNumber(operation.areaDecares, 2);
        const isLiquid = operation.mode === 'liquid';
        const total = isLiquid
          ? `${formatAgriNumber(operation.totalLiters, 1)} L`
          : `${formatAgriNumber(operation.totalKilograms, 1)} kg`;
        const tank = `${formatAgriNumber(operation.tankCount, 0)} × ${operation.tankCapacity} ${operation.tankUnit}`;
        const durationUnit = currentLang === 'tr' ? 'dk' : 'min';

        areaValue.textContent = `${area} da`;
        totalValue.textContent = total;
        sortieValue.textContent = tank;
        durationValue.textContent = `${formatAgriNumber(operation.flightMinutes, 1)} ${durationUnit}`;
        doseInput.setAttribute('aria-invalid', 'false');
        const operationLabel = isLiquid ? t.droneLiquidMode : t.droneSolidMode;
        const doseUnit = isLiquid ? 'L/da' : 'kg/da';
        const doseSummary = `${formatAgriNumber(operation.dose, 2)} ${doseUnit}`;
        printSummary.textContent = `${t.dronePrintSummary} (${operation.modelName}): ${area} da • ${t.dronePrintMode}: ${operationLabel} • ${t.dronePrintDose}: ${doseSummary} • ${t.dronePrintTotal}: ${total} • ${t.dronePrintSorties}: ${tank} • ${t.dronePrintDuration}: ${formatAgriNumber(operation.flightMinutes, 1)} ${durationUnit}`;
        printSummary.hidden = false;
      } catch (error) {
        if (!(error instanceof RangeError)) {
          console.error('Could not calculate drone operation:', error);
        }
        doseInput.setAttribute('aria-invalid', 'true');
        totalValue.textContent = error.message || String(error);
        sortieValue.textContent = '--';
        durationValue.textContent = '--';
        printSummary.textContent = '';
        printSummary.hidden = true;
      }
    }

    function exportCurrentDroneKml() {
      const status = document.getElementById('droneAreaStatus');
      const t = uiTranslations[currentLang];
      const geojson = getActiveDroneAreaGeojson();
      if (!geojson) {
        status.className = 'drone-area-status is-error';
        status.textContent = t.droneAreaUnavailable;
        return;
      }

      const measurement = parcelMeasurement(geojson);
      if (!measurement) {
        status.className = 'drone-area-status is-error';
        status.textContent = t.droneKmlError;
        return;
      }

      try {
        const modelKey = document.getElementById('droneModelSelect').value;
        const mode = getSelectedDroneMode();
        const dose = Number(document.getElementById('droneDoseInput').value);
        const operation = MECMuaAgriData.calculateDroneOperation(
          modelKey,
          measurement.areaDecares,
          mode,
          dose
        );
        const assignedGeometry = normalizeGeojson(activeAssignedField?.geojson_data);
        const selectedProperties = geojson.properties
          || geojson.features?.[0]?.properties
          || {};
        const assignedProperties = assignedGeometry?.properties
          || assignedGeometry?.features?.[0]?.properties
          || {};
        const cadastral = MECMuaAgriData.normalizeCadastralProperties({
          ...assignedProperties,
          ...selectedProperties
        });
        const fieldName = activeAssignedField?.field_name
          || (!isCustomLocation ? regionsData[currentRegionKey]?.name : '')
          || '';
        const doseUnit = mode === 'liquid' ? 'L/da' : 'kg/da';
        const filename = MECMuaAgriData.downloadDroneKml(geojson, {
          modelKey,
          fieldName,
          latitude: measurement.latitude,
          longitude: measurement.longitude,
          areaDecares: measurement.areaDecares,
          cadastral,
          doseDescription: `${dose} ${doseUnit}`,
          sortieCount: operation.tankCount
        });
        status.className = 'drone-area-status is-success';
        status.textContent = t.droneKmlSuccess.replace('{filename}', filename);
      } catch (error) {
        console.error('Could not export drone KML:', error);
        status.className = 'drone-area-status is-error';
        status.textContent = `${t.droneKmlError} ${error.message || String(error)}`;
      }
    }

    function renderAdminParcelArea() {
      const status = document.getElementById('adminParcelArea');
      if (!status) return;
      const t = uiTranslations[currentLang];
      if (adminParcelMeasurement) {
        status.textContent = t.parcelAreaSummary
          .replace('{decares}', formatAgriNumber(adminParcelMeasurement.areaDecares, 2))
          .replace('{squareMeters}', formatAgriNumber(adminParcelMeasurement.areaM2, 1));
      } else {
        status.textContent = parcelDrawingActive ? t.parcelDrawActive : t.parcelDrawHint;
      }
    }

    function getNdviGeojson() {
      if (activeAssignedField?.geojson_data) {
        return normalizeGeojson(activeAssignedField.geojson_data);
      }
      return fieldPolygon?.toGeoJSON() || null;
    }

    function ndviColor(value) {
      if (value < 0.3) return '#C62828';
      if (value < 0.45) return '#EF6C00';
      if (value < 0.6) return '#F9A825';
      if (value < 0.72) return '#558B2F';
      return '#1B5E20';
    }

    function renderNdviLayer() {
      if (ndviLayer && map.hasLayer(ndviLayer)) map.removeLayer(ndviLayer);
      ndviLayer = null;
      if (!ndviLayerEnabled || !latestNdvi) return;
      const geojson = getNdviGeojson();
      if (!geojson) return;
      const color = ndviColor(latestNdvi.value);
      ndviLayer = L.geoJSON(geojson, {
        style: {
          color,
          weight: 3,
          fillColor: color,
          fillOpacity: 0.58,
          opacity: 0.95
        }
      }).addTo(map);
    }

    function toggleNdviLayer() {
      ndviLayerEnabled = !ndviLayerEnabled;
      const t = uiTranslations[currentLang];
      const button = document.getElementById('ndviToggleButton');
      button.setAttribute('aria-pressed', String(ndviLayerEnabled));
      document.getElementById('ndviToggleLabel').textContent =
        ndviLayerEnabled ? t.ndviToggleOff : t.ndviToggleOn;
      document.getElementById('ndviLegend').classList.toggle('hidden', !ndviLayerEnabled);
      renderNdviLayer();
    }

    function buildLiveRecommendations(forecast) {
      const isTr = currentLang === 'tr';
      if (!forecast) {
        return [{
          title: latestAgronomyData.loading
            ? (isTr ? 'Veriler yükleniyor' : 'Loading data')
            : (isTr ? 'Canlı hava verisi alınamadı' : 'Live weather data unavailable'),
          detail: latestAgronomyData.loading
            ? (isTr ? 'Open-Meteo tahmin verisi bekleniyor.' : 'Waiting for the Open-Meteo forecast.')
            : (isTr ? 'Sulama ve ilaçlama önerileri için konum seçimini yenileyin.' : 'Reselect a location to retry irrigation and spraying advice.')
        }];
      }

      const entries = [];
      if (Number.isFinite(forecast.waterBalanceMm)) {
        const balance = forecast.waterBalanceMm;
        const deficit = Math.max(0, -balance);
        // A 1 mm water layer over 1,000 m² is 1 m³, approximately 1 tonne.
        const deficitTonPerDecare = deficit;
        const parcel = getCurrentParcelMeasurement();
        const parcelWaterTonnes = parcel ? deficitTonPerDecare * parcel.areaDecares : null;
        const parcelWaterDetail = Number.isFinite(parcelWaterTonnes)
          ? (isTr
            ? ` Parsel alanı ${formatAgriNumber(parcel.areaDecares, 2)} dekar; tahmini toplam ihtiyaç ${formatAgriNumber(parcelWaterTonnes, 1)} ton.`
            : ` Parcel area is ${formatAgriNumber(parcel.areaDecares, 2)} decares; estimated total need is ${formatAgriNumber(parcelWaterTonnes, 1)} tonnes.`)
          : '';
        entries.push({
          title: deficit > 0
            ? (isTr ? 'Sulama açığı' : 'Irrigation deficit')
            : (isTr ? 'Günlük su bilançosu' : 'Daily water balance'),
          detail: isTr
            ? `Bugün yağış ${formatAgriNumber(forecast.precipitationMm)} mm − ET₀ ${formatAgriNumber(forecast.evapotranspirationMm)} mm = ${formatAgriNumber(balance)} mm. ${deficit > 0 ? `Açık: ${formatAgriNumber(deficit)} mm (yaklaşık ${formatAgriNumber(deficitTonPerDecare)} ton/dekar).${parcelWaterDetail}` : 'Bugünkü bilanço yağış açığı göstermiyor.'}`
            : `Today: precipitation ${formatAgriNumber(forecast.precipitationMm)} mm − ET₀ ${formatAgriNumber(forecast.evapotranspirationMm)} mm = ${formatAgriNumber(balance)} mm. ${deficit > 0 ? `Deficit: ${formatAgriNumber(deficit)} mm (about ${formatAgriNumber(deficitTonPerDecare)} tonnes/decare).${parcelWaterDetail}` : 'Today’s balance shows no rainfall deficit.'}`
        });
      } else {
        entries.push({
          title: isTr ? 'Su bilançosu hesaplanamadı' : 'Water balance unavailable',
          detail: isTr ? 'Bugünün yağış veya ET₀ verisi eksik.' : 'Today’s precipitation or ET₀ observation is missing.'
        });
      }

      if (Number.isFinite(forecast.temperatureMax) && forecast.temperatureMax > 26) {
        entries.push({
          title: isTr ? 'Gece damla sulama' : 'Night-time drip irrigation',
          detail: isTr
            ? `Günlük en yüksek sıcaklık ${formatAgriNumber(forecast.temperatureMax)}°C; buharlaşma kaybını azaltmak için sulamayı geceye planlayın.`
            : `Daily maximum temperature is ${formatAgriNumber(forecast.temperatureMax)}°C; schedule irrigation at night to reduce evaporative loss.`
        });
      }

      if (Number.isFinite(forecast.windSpeedKmh)) {
        const unsafe = forecast.windSpeedKmh > 15;
        entries.push({
          title: unsafe
            ? (isTr ? 'Drone ilaçlama ertelendi' : 'Drone spraying postponed')
            : (isTr ? 'Otonom ilaçlama uçuşuna uygun' : 'Suitable for autonomous spraying'),
          detail: isTr
            ? `Rüzgâr ${formatAgriNumber(forecast.windSpeedKmh)} km/sa; ${unsafe ? '15 km/sa sınırı aşıldı, sürüklenme riski var.' : '15 km/sa sınırının altında.'}`
            : `Wind is ${formatAgriNumber(forecast.windSpeedKmh)} km/h; ${unsafe ? 'the 15 km/h limit is exceeded, creating drift risk.' : 'below the 15 km/h limit.'}`
        });
      }

      return entries;
    }

    function renderLiveDiagnostics() {
      const t = uiTranslations[currentLang];
      const { temp, moisture, wind, humidity } = latestLiveMetrics;
      const speedUnit = currentLang === 'tr' ? 'km/sa' : 'km/h';

      document.getElementById('statSolar').textContent = Number.isFinite(latestAgronomyData.forecast?.radiation)
        ? `${formatAgriNumber(latestAgronomyData.forecast.radiation, 0)} W/m²`
        : '--';
      document.getElementById('statMoisture').textContent = Number.isFinite(moisture)
        ? (currentLang === 'tr' ? `%${formatAgriNumber(moisture)}` : `${formatAgriNumber(moisture)}%`)
        : '--';
      document.getElementById('statWeather').textContent = Number.isFinite(temp) && Number.isFinite(wind)
        ? `${formatAgriNumber(wind)} ${speedUnit} • ${formatAgriNumber(temp)}°C`
        : '--';
      document.getElementById('statHumidityNote').textContent = Number.isFinite(humidity)
        ? (currentLang === 'tr'
          ? `${t.humidityPrefix}: %${formatAgriNumber(humidity, 0)}`
          : `${t.humidityPrefix}: ${formatAgriNumber(humidity, 0)}%`)
        : `${t.humidityPrefix}: --`;
      const forecast = latestAgronomyData.forecast;
      latestNdvi = forecast
        ? MECMuaAgriData.estimateNdvi(forecast, selectedCoordinates[0], selectedCoordinates[1])
        : null;
      document.getElementById('statNdvi').textContent = latestNdvi
        ? latestNdvi.value.toFixed(2)
        : '--';
      document.getElementById('noteNdvi').textContent = latestNdvi
        ? t[`ndviStress${latestNdvi.stress[0].toUpperCase()}${latestNdvi.stress.slice(1)}`]
        : (latestAgronomyData.loading ? t.ndviPending : t.ndviUnavailable);
      renderNdviLayer();

      document.getElementById('statMoistureNote').textContent = Number.isFinite(moisture)
        ? (moisture < 20 ? t.moistureLow : (moisture > 36 ? t.moistureHigh : t.moistureOpt))
        : t.measuring;

      const windUnsafe = Number.isFinite(forecast?.windSpeedKmh) && forecast.windSpeedKmh > 15;
      document.getElementById('sprayAdvice').textContent = !Number.isFinite(forecast?.windSpeedKmh)
        ? (latestAgronomyData.loading ? t.measuring : t.telemetryError)
        : (windUnsafe
          ? (currentLang === 'tr' ? 'Drone İlaçlama Ertelendi (Sürüklenme Riski)' : 'Drone Spraying Postponed (Drift Risk)')
          : (currentLang === 'tr' ? 'Otonom İlaçlama Uçuşuna Uygun' : 'Suitable for Autonomous Spraying'));

      const recommendations = buildLiveRecommendations(forecast);
      document.getElementById('aiSummaryNote').textContent = recommendations
        .map(item => `${item.title}: ${item.detail}`)
        .join(' ');
    }

    function renderAdviceList(recommendations) {
      document.getElementById('regionalAdviceList').innerHTML = recommendations.map(item => `
        <div class="advice-item">
          <h4 class="advice-title">${mecmuaIconMarkup(adviceIconType(item.title, item.detail), 'mecmua-icon--button')}<span>${item.title}</span></h4>
          <p class="advice-desc">${item.detail}</p>
        </div>
      `).join('');
    }

    function adviceIconType(title, detail) {
      const description = `${title} ${detail}`.toLocaleLowerCase();
      if (description.includes('rüzgar') || description.includes('wind')) return 'wind';
      if (description.includes('su ') || description.includes('water') || description.includes('sulama')) return 'water';
      return 'leaf';
    }

    function regionalSoilProfileText(soil, regionKey) {
      const isTr = currentLang === 'tr';
      const profile = regionsData[regionKey][currentLang].soilPhOrganic;
      if (!soil || soil.fallback) {
        const note = latestAgronomyData.soilError
          ? (isTr ? 'bölge profili yedeği; N ve tekstür ölçümü yok' : 'regional profile fallback; N and texture unavailable')
          : (isTr ? 'SoilGrids verisi bekleniyor' : 'Waiting for SoilGrids');
        return `${profile} • ${note}`;
      }

      const parts = [`pH ${formatAgriNumber(soil.ph)}`];
      if (Number.isFinite(soil.nitrogenGPerKg)) {
        parts.push(`N ${formatAgriNumber(soil.nitrogenGPerKg, 2)} g/kg`);
      }
      if (Number.isFinite(soil.clayPercent) && Number.isFinite(soil.sandPercent)) {
        parts.push(isTr
          ? `Kil ${formatAgriNumber(soil.clayPercent)}% / Kum ${formatAgriNumber(soil.sandPercent)}%`
          : `Clay ${formatAgriNumber(soil.clayPercent)}% / Sand ${formatAgriNumber(soil.sandPercent)}%`);
      }
      return `${parts.join(' • ')} • SoilGrids (0–5 cm)`;
    }

    function renderRotationCards(data) {
      const container = document.getElementById('rotationCards');
      const isTr = currentLang === 'tr';
      if (!data.climate) {
        const message = data.loading
          ? (isTr ? '2021–2025 iklim geçmişi yükleniyor…' : 'Loading 2021–2025 climate history…')
          : (isTr ? 'Ekim nöbeti oluşturulamadı: 5 yıllık ERA5-Land yağış verisi alınamadı.' : 'Crop rotation unavailable: 5-year ERA5-Land rainfall data could not be loaded.');
        container.innerHTML = `<div class="rotation-card" style="grid-column:1/-1;"><h4 class="rot-crop">${isTr ? 'İklim verisi bekleniyor' : 'Climate data unavailable'}</h4><p class="rot-desc">${message}</p></div>`;
        document.getElementById('rotationYieldBoost').textContent = data.loading
          ? (isTr ? 'Yükleniyor…' : 'Loading…')
          : '--';
        return;
      }

      const soil = data.soil;
      const pH = Number.isFinite(soil?.ph) ? soil.ph : null;
      if (pH === null) {
        const message = data.loading
          ? (isTr ? 'SoilGrids toprak pH verisi yükleniyor…' : 'Loading SoilGrids soil pH…')
          : (isTr ? 'ISRIC SoilGrids ve bölge profili yedeğinden geçerli pH alınamadığı için ürün rotasyonu hesaplanmadı.' : 'No valid pH was available from SoilGrids or the regional profile fallback, so a crop rotation was not calculated.');
        container.innerHTML = `<div class="rotation-card" style="grid-column:1/-1;"><h4 class="rot-crop">${isTr ? 'Toprak pH verisi bekleniyor' : 'Soil pH unavailable'}</h4><p class="rot-desc">${message}</p></div>`;
        document.getElementById('rotationYieldBoost').textContent =
          `${formatAgriNumber(data.climate.annualRainfallMm)} ${isTr ? 'mm/yıl' : 'mm/yr'}`;
        return;
      }

      const rainfall = data.climate.annualRainfallMm;
      const pHSuitable = pH >= 5.5 && pH <= 8;
      const dryRotation = rainfall < 450 || !pHSuitable;
      const frostDays = data.climate.annualFrostDays;
      const waterBalance = Number.isFinite(data.forecast?.waterBalanceMm)
        ? data.forecast.waterBalanceMm
        : null;
      const waterReference = waterBalance === null
        ? (isTr ? 'günlük su bilançosu alınamadı' : 'daily water balance unavailable')
        : (waterBalance < 0
          ? (isTr
            ? `günlük su bilançosu ${formatAgriNumber(waterBalance)} mm; açık ${formatAgriNumber(-waterBalance)} ton/dekar`
            : `daily water balance ${formatAgriNumber(waterBalance)} mm; deficit ${formatAgriNumber(-waterBalance)} tonnes/decare`)
          : (isTr
            ? `günlük su bilançosu ${formatAgriNumber(waterBalance)} mm`
            : `daily water balance ${formatAgriNumber(waterBalance)} mm`));
      const nitrogenReference = Number.isFinite(soil.nitrogenGPerKg)
        ? (isTr ? `SoilGrids N ${formatAgriNumber(soil.nitrogenGPerKg, 2)} g/kg` : `SoilGrids N ${formatAgriNumber(soil.nitrogenGPerKg, 2)} g/kg`)
        : (isTr ? 'toprak azotu ölçümü yok' : 'soil nitrogen measurement unavailable');
      const textureReference = Number.isFinite(soil.clayPercent) && Number.isFinite(soil.sandPercent)
        ? (isTr
          ? `kil ${formatAgriNumber(soil.clayPercent)}%, kum ${formatAgriNumber(soil.sandPercent)}%`
          : `clay ${formatAgriNumber(soil.clayPercent)}%, sand ${formatAgriNumber(soil.sandPercent)}%`)
        : '';
      const frostReference = isTr
        ? `5 yıllık ortalama ${formatAgriNumber(frostDays)} don günü/yıl`
        : `5-year average ${formatAgriNumber(frostDays)} frost days/year`;
      const reference = isTr
        ? `Veriler: pH ${formatAgriNumber(pH)}, yıllık yağış ${formatAgriNumber(rainfall)} mm, ${frostReference}, ${waterReference}; ${nitrogenReference}${textureReference ? `, ${textureReference}` : ''}.`
        : `Data: pH ${formatAgriNumber(pH)}, annual rainfall ${formatAgriNumber(rainfall)} mm, ${frostReference}, ${waterReference}; ${nitrogenReference}${textureReference ? `, ${textureReference}` : ''}.`;
      const frostNote = frostDays > 0
        ? (isTr ? ' Tarihsel don günleri kaydedildi; çeşidi ve ekim zamanını yerel don penceresine göre seçin.' : 'Historical frost days were recorded; choose cultivars and planting dates for the local frost window.')
        : '';
      const nitrogenNote = Number.isFinite(soil.nitrogenGPerKg) && soil.nitrogenGPerKg < 1
        ? (isTr ? ' SoilGrids azotu 1 g/kg altında; baklagil rotasyonunu koruyun ve gübre kararını laboratuvar analiziyle doğrulayın.' : ' SoilGrids nitrogen is below 1 g/kg; retain a legume in the rotation and confirm fertilizer decisions with a laboratory test.')
        : '';
      const crops = dryRotation
        ? (pH < 5.5
          ? [
            { crop: isTr ? 'Kışlık Çavdar / Arpa' : 'Winter Rye / Barley', type: isTr ? 'Kuraklığa dayanıklı tahıl' : 'Drought-tolerant cereal', reason: isTr ? 'Düşük yağış veya uygun olmayan pH koşullarında dayanıklı tahıl rotasyonu seçildi.' : 'A resilient cereal rotation is selected for low rainfall or unsuitable pH.' },
            { crop: isTr ? 'Fiğ / Yem Bezelyesi' : 'Vetch / Forage Pea', type: isTr ? 'Azot fikse eden baklagil' : 'Nitrogen-fixing legume', reason: isTr ? 'Tahıl sonrası baklagil, azot döngüsünü ve münavebeyi destekler.' : 'A legume after cereal supports nitrogen cycling and rotation.' },
            { crop: isTr ? 'Yulaf / Kışlık Çavdar' : 'Oats / Winter Rye', type: isTr ? 'Soğuğa dayanıklı tahıl' : 'Cold-tolerant cereal', reason: isTr ? 'Asitli toprak ve don koşullarına daha dayanıklı üçüncü yıl seçeneği.' : 'A more acid- and frost-tolerant third-year option.' }
          ]
          : [
            { crop: isTr ? 'Buğday / Arpa' : 'Wheat / Barley', type: isTr ? 'Kuraklığa dayanıklı tahıl' : 'Drought-tolerant cereal', reason: isTr ? 'Yıllık yağış 450 mm altındaysa veya pH uygun değilse tahıl su riskini azaltır.' : 'Cereals reduce water risk when annual rainfall is below 450 mm or pH is unsuitable.' },
            { crop: isTr ? 'Nohut / Mercimek' : 'Chickpea / Lentil', type: isTr ? 'Azot fikse eden baklagil' : 'Nitrogen-fixing legume', reason: isTr ? 'Tahıl sonrası baklagil azot döngüsünü destekler ve münavebeyi çeşitlendirir.' : 'A legume after cereal supports nitrogen cycling and diversifies the rotation.' },
            { crop: isTr ? 'Ayçiçeği / Münavebeli Nadas' : 'Sunflower / Rotational Fallow', type: isTr ? 'Yağlı tohum / su koruma' : 'Oilseed / water conservation', reason: isTr ? 'Yağlı tohum veya münavebeli nadas, düşük yağışta su kullanımını dengelemeye yardımcı olur.' : 'An oilseed or rotational fallow helps balance water use under low rainfall.' }
          ])
        : [
          { crop: isTr ? 'Mısır / Domates / Pamuk' : 'Maize / Tomato / Cotton', type: isTr ? 'Endüstriyel / sulu tarım' : 'Industrial / irrigated crop', reason: isTr ? 'Yıllık yağış en az 450 mm ve pH 5,5–8,0 aralığında; sulama planı su bilançosuna göre yapılmalı.' : 'Annual rainfall is at least 450 mm and pH is within 5.5–8.0; irrigation should follow the water balance.' },
          { crop: isTr ? 'Fiğ / Fasulye / Soya' : 'Vetch / Bean / Soybean', type: isTr ? 'Azot fikse eden baklagil' : 'Nitrogen-fixing legume', reason: isTr ? 'Endüstriyel bitki sonrası baklagil azot dengesini ve ürün çeşitliliğini destekler.' : 'A legume after the industrial crop supports nitrogen balance and diversity.' },
          { crop: isTr ? 'Kışlık Buğday / Arpa' : 'Winter Wheat / Barley', type: isTr ? 'Kışlık tahıl' : 'Winter cereal', reason: isTr ? 'Üçüncü yılda kış yağışından yararlanan tahıla dönerek münavebe tamamlanır.' : 'Return to a winter-rainfall cereal in year three to complete the rotation.' }
        ];

      const years = isTr
        ? ['1. Yıl', '2. Yıl', '3. Yıl']
        : ['Year 1', 'Year 2', 'Year 3'];
      container.innerHTML = crops.map((item, index) => `
        <div class="rotation-card ${index === 1 ? 'is-recommended' : ''}">
          <div class="rot-top">
            <span class="rot-year">${years[index]}</span>
            <span style="font-size:12px;font-weight:600;color:#646B66;">${item.type}</span>
          </div>
          <h4 class="rot-crop">${item.crop}</h4>
          <p class="rot-nitrogen">${nitrogenReference}</p>
          <p class="rot-desc">${item.reason}${nitrogenNote}${frostNote} ${reference}</p>
        </div>
      `).join('');

      const frostLabel = isTr ? 'don gün/yıl' : 'frost days/year';
      const rainfallUnit = isTr ? 'mm/yıl' : 'mm/yr';
      document.getElementById('rotationYieldBoost').textContent =
        `${formatAgriNumber(rainfall)} ${rainfallUnit} • ${formatAgriNumber(frostDays, 0)} ${frostLabel}`;
    }

    function renderSavedRotationCards(rotation, data) {
      const container = document.getElementById('rotationCards');
      container.replaceChildren();
      rotation.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = `rotation-card ${index === 1 ? 'is-recommended' : ''}`;
        const top = document.createElement('div');
        top.className = 'rot-top';
        const year = document.createElement('span');
        year.className = 'rot-year';
        year.textContent = item.year;
        const type = document.createElement('span');
        type.style.cssText = 'font-size:12px;font-weight:600;color:#646B66;';
        type.textContent = item.type;
        top.append(year, type);

        const crop = document.createElement('h4');
        crop.className = 'rot-crop';
        crop.textContent = item.crop;
        const nitrogen = document.createElement('p');
        nitrogen.className = 'rot-nitrogen';
        nitrogen.textContent = item.nitrogen;
        const reason = document.createElement('p');
        reason.className = 'rot-desc';
        reason.textContent = item.reason;
        card.append(top, crop, nitrogen, reason);
        container.append(card);
      });

      const isTr = currentLang === 'tr';
      const frostLabel = isTr ? 'don gün/yıl' : 'frost days/year';
      const rainfallUnit = isTr ? 'mm/yıl' : 'mm/yr';
      document.getElementById('rotationYieldBoost').textContent =
        `${formatAgriNumber(data.climate.annualRainfallMm)} ${rainfallUnit} • ${formatAgriNumber(data.climate.annualFrostDays, 0)} ${frostLabel}`;
    }

    function renderDataPanels() {
      if (activeAssignedField?.rotation_plan?.analysis) {
        const savedPlan = activeAssignedField.rotation_plan;
        const savedAnalysis = savedPlan.analysis;
        const savedData = { ...savedAnalysis, loading: false };
        const recommendations = savedPlan.locale === currentLang && Array.isArray(savedPlan.recommendations)
          ? savedPlan.recommendations
          : buildLiveRecommendations(savedData.forecast);
        renderAdviceList(recommendations);
        document.getElementById('soilPhOrganic').textContent =
          regionalSoilProfileText(savedData.soil, currentRegionKey);
        if (savedPlan.locale === currentLang && Array.isArray(savedPlan.rotation) && savedPlan.rotation.length === 3) {
          renderSavedRotationCards(savedPlan.rotation, savedData);
        } else {
          renderRotationCards(savedData);
        }
        return;
      }

      const data = latestAgronomyData;
      renderAdviceList(buildLiveRecommendations(data.forecast));
      document.getElementById('soilPhOrganic').textContent = regionalSoilProfileText(data.soil, currentRegionKey);
      renderRotationCards(data);
    }

    function regionalSoilFallback(regionKey) {
      const profile = regionsData[regionKey].tr.soilPhOrganic;
      const match = profile.match(/pH\s*([0-9]+(?:[.,][0-9]+)?)/i);
      return {
        ph: match ? Number(match[1].replace(',', '.')) : null,
        nitrogenGPerKg: null,
        clayPercent: null,
        sandPercent: null,
        source: 'regional profile',
        fallback: true
      };
    }

    async function fetchLiveTelemetryAndAnalyze(lat, lon, regionKey, broadcastMeasurements = true) {
      const requestId = ++locationRequestId;
      latestLiveMetrics = { temp: null, moisture: null, wind: null, humidity: null };
      currentLiveFieldAlerts = [];
      latestAgronomyData = {
        forecast: null,
        climate: null,
        soil: null,
        forecastError: null,
        climateError: null,
        soilError: null,
        loading: true
      };
      renderLiveDiagnostics();
      renderDataPanels();
      evaluateAndRenderRules();

      const liveSnapshotKey = `live-data:${window.MECMuaAuth?.user?.id || 'guest'}:${activeAssignedField?.id || regionKey}`;
      if (!navigator.onLine) {
        const snapshot = await window.MECMuaOfflineStore?.getSnapshot(liveSnapshotKey);
        if (snapshot) {
          latestAgronomyData = { ...latestAgronomyData, ...snapshot, loading: false };
          latestLiveMetrics = { ...latestLiveMetrics, ...(snapshot.metrics || {}) };
        }
        renderLiveDiagnostics();
        renderDataPanels();
        evaluateAndRenderRules();
        await recordAndRenderFieldSignals();
        return;
      }

      const requests = [
        { key: 'forecast', load: () => MECMuaAgriData.fetchForecast(lat, lon) },
        { key: 'climate', load: () => MECMuaAgriData.fetchHistoricalClimate(lat, lon) },
        { key: 'soil', load: () => MECMuaAgriData.fetchSoil(lat, lon) }
      ];
      let pending = requests.length;

      await Promise.all(requests.map(async ({ key, load }) => {
        try {
          const value = await load();
          if (requestId !== locationRequestId) return;
          latestAgronomyData[key] = value;
          if (key === 'forecast') {
            latestLiveMetrics = {
              temp: value.temperature,
              moisture: value.soilMoisturePercent,
              wind: value.windSpeedKmh,
              humidity: value.humidity
            };
          }
        } catch (error) {
          if (requestId !== locationRequestId) return;
          latestAgronomyData[`${key}Error`] = error;
          console.error(`${key} data unavailable:`, error);
          if (key === 'soil') {
            latestAgronomyData.soil = regionalSoilFallback(regionKey);
          }
        } finally {
          if (requestId === locationRequestId) {
            pending--;
            latestAgronomyData.loading = pending > 0;
            renderLiveDiagnostics();
            renderDataPanels();
            evaluateAndRenderRules();
          }
        }
      }));

      if (broadcastMeasurements && requestId === locationRequestId
        && (latestAgronomyData.forecast || latestAgronomyData.climate || latestAgronomyData.soil)) {
        publishDuoSyncEvent('measurements', {
          fieldId: activeAssignedField?.id || null,
          regionKey,
          coordinates: [lat, lon],
          metrics: { ...latestLiveMetrics },
          forecast: latestAgronomyData.forecast,
          climate: latestAgronomyData.climate,
          soil: latestAgronomyData.soil
        });
      }

      if (requestId === locationRequestId) {
        const snapshot = {
          forecast: latestAgronomyData.forecast,
          climate: latestAgronomyData.climate,
          soil: latestAgronomyData.soil,
          metrics: { ...latestLiveMetrics }
        };
        try {
          await window.MECMuaOfflineStore?.putSnapshot(liveSnapshotKey, snapshot);
        } catch (error) {
          console.error('Could not cache live field telemetry:', error);
        }

        if (activeAssignedField?.id && window.MECMuaAuth?.user) {
          const sample = {
            field_id: activeAssignedField.id,
            field_name: activeAssignedField.field_name,
            ndvi: Number.isFinite(latestNdvi?.value) ? latestNdvi.value : null,
            soil_moisture: Number.isFinite(latestLiveMetrics.moisture) ? latestLiveMetrics.moisture : null,
            temperature: Number.isFinite(latestLiveMetrics.temp) ? latestLiveMetrics.temp : null,
            wind_speed: Number.isFinite(latestLiveMetrics.wind) ? latestLiveMetrics.wind : null
          };
          try {
            await window.MECMuaAuth.recordFieldTelemetry(sample);
          } catch (error) {
            console.error('Could not save field telemetry history:', error);
          }
          if (document.querySelector('main.main-content')?.dataset.activeTab === 'telemetry') {
            await refreshTelemetryHistory();
          }
        }
        await recordAndRenderFieldSignals();
      }
    }

    function normalizePlantedCrops(crops) {
      if (!Array.isArray(crops)) return [];
      const seen = new Set();
      return crops.reduce((normalized, crop) => {
        if (typeof crop !== 'string') return normalized;
        const value = crop.trim();
        const key = value.toLocaleLowerCase();
        if (value && !seen.has(key)) {
          seen.add(key);
          normalized.push(value);
        }
        return normalized;
      }, []);
    }

    function plantedCropsStorageKey(field, regionKey) {
      const userId = window.MECMuaAuth?.user?.id || 'local';
      const target = field?.id || `region-${regionKey}`;
      return `mecmua-planted-crops:${userId}:${target}`;
    }

    function readLocalPlantedCrops(field, regionKey) {
      try {
        const value = localStorage.getItem(plantedCropsStorageKey(field, regionKey));
        if (value === null) return null;
        const record = JSON.parse(value);
        if (!record || !Array.isArray(record.crops)) {
          throw new Error('Stored planted crop data is invalid.');
        }
        return { crops: normalizePlantedCrops(record.crops), pending: record.pending === true };
      } catch (error) {
        console.error('Could not read locally saved planted crops:', error);
        const status = document.getElementById('plantedCropsStatus');
        if (status) {
          status.textContent = error.message || String(error);
          status.className = 'planted-crops-status error';
        }
        return null;
      }
    }

    function getPlantedCrops(field = activeAssignedField, regionKey = currentRegionKey) {
      const localRecord = readLocalPlantedCrops(field, regionKey);
      if (localRecord && (localRecord.pending || !field?.id)) return localRecord.crops;
      return normalizePlantedCrops(field?.planted_crops);
    }

    function getCurrentCropText(location, regionKey = currentRegionKey) {
      const crops = getPlantedCrops(activeAssignedField, regionKey);
      return crops.length ? crops.join(', ') : (location?.currentCrop || '--');
    }

    function updatePlantedCropsDisplay(regionKey = currentRegionKey) {
      const location = regionsData[regionKey]?.[currentLang];
      const crops = getPlantedCrops(activeAssignedField, regionKey);
      document.getElementById('currentCrop').textContent =
        crops.length ? crops.join(', ') : (location?.currentCrop || '--');
      const editor = document.getElementById('plantedCropsEditor');
      if (editor.classList.contains('hidden')) {
        document.getElementById('plantedCropsInput').value =
          crops.length ? crops.join(', ') : (location?.currentCrop || '');
      }
    }

    function setPlantedCropsStatus(message, state = '') {
      const status = document.getElementById('plantedCropsStatus');
      status.textContent = message;
      status.className = `planted-crops-status${state ? ` ${state}` : ''}`;
    }

    function updatePlantedCropsInMemory(fieldId, crops) {
      assignedFields = assignedFields.map(field => field.id === fieldId
        ? { ...field, planted_crops: crops }
        : field);
      if (activeAssignedField?.id === fieldId) {
        activeAssignedField = { ...activeAssignedField, planted_crops: crops };
      }
    }

    async function syncPendingPlantedCrops(field) {
      const user = window.MECMuaAuth?.user;
      if (!user || !field?.id || !navigator.onLine) return;
      const userId = user.id;
      const key = plantedCropsStorageKey(field, currentRegionKey);
      const localRecord = readLocalPlantedCrops(field, currentRegionKey);
      if (!localRecord?.pending) return;
      let updated;
      try {
        updated = await window.MECMuaAuth.updateFieldCrops(field.id, localRecord.crops);
      } catch (error) {
        console.error('Could not sync planted crops:', error);
        setPlantedCropsStatus(
          `${currentLang === 'tr' ? 'Ürünler yerel olarak kaydedildi; sunucu eşitlemesi başarısız:' : 'Crops were saved locally; server sync failed:'} ${error.message || String(error)}`,
          'error'
        );
        return;
      }
      if (window.MECMuaAuth.user?.id !== userId) return;
      updatePlantedCropsInMemory(field.id, normalizePlantedCrops(updated.planted_crops));
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.error('Could not clear the synced planted crop cache:', error);
        setPlantedCropsStatus(
          currentLang === 'tr'
            ? 'Ürünler sunucuya eşitlendi ancak yerel eşitleme kaydı temizlenemedi.'
            : 'Crops synced, but the local pending record could not be cleared.',
          'error'
        );
        return;
      }
      updatePlantedCropsDisplay(currentRegionKey);
      setPlantedCropsStatus(
        currentLang === 'tr' ? 'Ürünler sunucuya eşitlendi.' : 'Crops synced to the server.',
        'success'
      );
    }

    document.getElementById('editPlantedCropsButton').addEventListener('click', () => {
      updatePlantedCropsDisplay(currentRegionKey);
      document.getElementById('plantedCropsEditor').classList.remove('hidden');
      document.getElementById('plantedCropsInput').focus();
      setPlantedCropsStatus('');
    });

    document.getElementById('cancelPlantedCropsButton').addEventListener('click', () => {
      document.getElementById('plantedCropsEditor').classList.add('hidden');
      updatePlantedCropsDisplay(currentRegionKey);
      setPlantedCropsStatus('');
    });

    document.getElementById('plantedCropsEditor').addEventListener('submit', async event => {
      event.preventDefault();
      const saveButton = document.getElementById('savePlantedCropsButton');
      const crops = normalizePlantedCrops(
        document.getElementById('plantedCropsInput').value.split(/[,\n]/)
      );
      const field = activeAssignedField;
      const user = window.MECMuaAuth?.user;
      const pending = Boolean(user && field?.id);
      const key = plantedCropsStorageKey(field, currentRegionKey);
      saveButton.disabled = true;
      setPlantedCropsStatus('');
      try {
        localStorage.setItem(key, JSON.stringify({ crops, pending }));
      } catch (error) {
        console.error('Could not save planted crops locally:', error);
        setPlantedCropsStatus(error.message || String(error), 'error');
        saveButton.disabled = false;
        return;
      }

      if (field?.id && user) updatePlantedCropsInMemory(field.id, crops);
      updatePlantedCropsDisplay(currentRegionKey);
      if (!pending) {
        document.getElementById('plantedCropsEditor').classList.add('hidden');
        setPlantedCropsStatus(
          currentLang === 'tr' ? 'Ürünler bu cihazda kaydedildi.' : 'Crops saved on this device.',
          'success'
        );
        saveButton.disabled = false;
        return;
      }

      if (!navigator.onLine) {
        document.getElementById('plantedCropsEditor').classList.add('hidden');
        setPlantedCropsStatus(
          currentLang === 'tr'
            ? 'Ürünler çevrimdışı kaydedildi; bağlantı kurulunca eşitlenecek.'
            : 'Crops saved offline; they will sync when a connection is available.',
          'success'
        );
        saveButton.disabled = false;
        return;
      }

      let updated;
      try {
        updated = await window.MECMuaAuth.updateFieldCrops(field.id, crops);
      } catch (error) {
        console.error('Could not save planted crops to the account:', error);
        setPlantedCropsStatus(
          `${currentLang === 'tr' ? 'Yerel kayıt korundu; sunucuya kaydedilemedi:' : 'Local copy kept; could not save to the server:'} ${error.message || String(error)}`,
          'error'
        );
        saveButton.disabled = false;
        return;
      }
      if (window.MECMuaAuth.user?.id !== user.id || activeAssignedField?.id !== field.id) {
        saveButton.disabled = false;
        return;
      }
      updatePlantedCropsInMemory(field.id, normalizePlantedCrops(updated.planted_crops));
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.error('Could not clear the synced planted crop cache:', error);
        setPlantedCropsStatus(
          currentLang === 'tr'
            ? 'Ürünler sunucuya kaydedildi ancak yerel eşitleme kaydı temizlenemedi.'
            : 'Crops saved to the server, but the local pending record could not be cleared.',
          'error'
        );
        saveButton.disabled = false;
        return;
      }
      updatePlantedCropsDisplay(currentRegionKey);
      document.getElementById('plantedCropsEditor').classList.add('hidden');
      setPlantedCropsStatus(
        currentLang === 'tr' ? 'Ürünler kaydedildi.' : 'Crops saved.',
        'success'
      );
      saveButton.disabled = false;
    });

    window.addEventListener('online', () => {
      if (activeAssignedField) void syncPendingPlantedCrops(activeAssignedField);
    });

    function renderRegionUI(regionKey) {
      const baseData = regionsData[regionKey];
      const locData = baseData[currentLang];
      const t = uiTranslations[currentLang];
      const [latitude, longitude] = selectedCoordinates;
      const parcel = getCurrentParcelMeasurement();
      const parcelAreaText = parcel
        ? ` • ${t.areaLabel}: ${formatAgriNumber(parcel.areaDecares, 2)} ${t.areaUnit}`
        : '';
      const cadastralText = cadastralSummary(activeAssignedField?.geojson_data);

      document.getElementById('mapTitle').textContent = isCustomLocation
        ? `${activeAssignedField?.field_name || t.selectedLocation} - ${locData.name} - ${t.mapSuffix}`
        : `${locData.name} - ${t.mapSuffix}`;
      const mapCadastre = document.getElementById('mapCadastre');
      mapCadastre.textContent = cadastralText;
      mapCadastre.classList.toggle('hidden', !cadastralText);
      const locationText = `${t.coordsLabel}: ${latitude.toFixed(5)}° ${t.north}, ${longitude.toFixed(5)}° ${t.east}`;
      const locationSummary = isCustomLocation
        ? `${locationText} • ${activeAssignedField?.field_name || t.selectedLocation}${parcelAreaText} • ${t.selectOnMap}`
        : `${locationText} • ${t.areaLabel}: ${baseData.areaNum} ${t.areaUnit} • ${t.selectOnMap}`;
      const mapCoords = document.getElementById('mapCoords');
      const interactionHint = ` • ${t.selectOnMap}`;
      const locationSummaryText = locationSummary.endsWith(interactionHint)
        ? locationSummary.slice(0, -interactionHint.length)
        : locationSummary;
      const coordinateSummary = document.createElement('span');
      coordinateSummary.textContent = locationSummaryText;
      const mapInteractionHint = document.createElement('span');
      mapInteractionHint.className = 'map-interaction-hint';
      mapInteractionHint.textContent = interactionHint;
      mapCoords.replaceChildren(coordinateSummary, mapInteractionHint);
      document.getElementById('latitudeInput').value = latitude.toFixed(5);
      document.getElementById('longitudeInput').value = longitude.toFixed(5);
      document.getElementById('printRegionSubtitle').textContent = isCustomLocation
        ? `${activeAssignedField?.field_name || locData.name}${parcelAreaText} | ${locationText}`
        : `${locData.name} | ${t.areaLabel}: ${baseData.areaNum} ${t.areaUnit}`;
      const printCadastre = document.getElementById('printCadastre');
      printCadastre.textContent = cadastralText;
      printCadastre.hidden = !cadastralText;

      document.getElementById('soilBadge').textContent = locData.soilBadge;
      updatePlantedCropsDisplay(regionKey);
      document.getElementById('soilPhOrganic').textContent = locData.soilPhOrganic;
      document.getElementById('adviceRegionTag').textContent = activeAssignedField?.field_name || locData.tag;
      updateCameraTrigger();

      document.getElementById('regionalCropsList').innerHTML = locData.cropsVariety.map(crop => `
        <span class="crop-chip">${crop}</span>
      `).join('');

      renderDataPanels();
    }

    function renderDroneRoute(geojson) {
      renderDroneOperationSummary(geojson);
      resetDrone();
      if (flightPathLine) map.removeLayer(flightPathLine);
      if (droneMarker) map.removeLayer(droneMarker);

      currentWaypoints = [];
      const route = generateFlightWaypoints(geojson);
      if (!route.smooth.length) {
        document.getElementById('droneAreaStatus').textContent =
          uiTranslations[currentLang].droneRouteUnavailable;
        return false;
      }
      currentWaypoints = route.smooth;
      flightPathLine = L.polyline(route.raw, {
        color: '#F6F5F0',
        weight: 2,
        dashArray: '6, 8',
        opacity: 0.85
      }).addTo(map);
      droneMarker = L.marker(currentWaypoints[0], { icon: droneIcon }).addTo(map);
      return true;
    }

    function removeManualDroneAreaLayer() {
      if (droneAreaLayer && map.hasLayer(droneAreaLayer)) map.removeLayer(droneAreaLayer);
      droneAreaLayer = null;
      manualDroneAreaGeojson = null;
      activeCustomPolygon = null;
    }

    function stopDroneAreaDrawing() {
      if (droneAreaDrawHandler) {
        droneAreaDrawHandler.disable();
        droneAreaDrawHandler = null;
      }
      droneAreaDrawingActive = false;
      document.getElementById('droneAreaMenu').classList.add('hidden');
      document.getElementById('btnSelectDroneArea').setAttribute('aria-expanded', 'false');
    }

    function toggleDroneAreaMenu() {
      const menu = document.getElementById('droneAreaMenu');
      const button = document.getElementById('btnSelectDroneArea');
      const willOpen = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
    }

    function setMagicSelectionActive(active) {
      magicSelectionActive = active;
      const button = document.getElementById('btnMagicSelection');
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
      map.getContainer().classList.toggle('magic-selection-active', active);
    }

    function toggleMagicSelection() {
      const status = document.getElementById('droneAreaStatus');
      if (magicSelectionActive) {
        setMagicSelectionActive(false);
        status.className = 'drone-area-status';
        status.textContent = '';
        return;
      }

      stopParcelDrawing();
      stopDroneAreaDrawing();
      setMagicSelectionActive(true);
      status.className = 'drone-area-status';
      status.textContent = uiTranslations[currentLang].magicSelectHint;
    }

    function captureVisibleSatelliteImage() {
      const container = map.getContainer();
      const bounds = container.getBoundingClientRect();
      const width = Math.floor(container.clientWidth);
      const height = Math.floor(container.clientHeight);
      if (!width || !height) throw new Error('Map viewport is not available.');

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      if (!context) throw new Error('Could not create an image canvas.');

      const tilePane = map.getPane('tilePane');
      const tiles = tilePane ? tilePane.querySelectorAll('img.leaflet-tile') : [];
      let drawnTiles = 0;
      tiles.forEach(tile => {
        if (!tile.complete || !tile.naturalWidth) return;
        const tileBounds = tile.getBoundingClientRect();
        const x = tileBounds.left - bounds.left;
        const y = tileBounds.top - bounds.top;
        if (x + tileBounds.width <= 0 || y + tileBounds.height <= 0
          || x >= width || y >= height) return;
        context.drawImage(tile, x, y, tileBounds.width, tileBounds.height);
        drawnTiles++;
      });

      if (!drawnTiles) {
        const error = new Error('No visible satellite tiles are ready.');
        error.name = 'TileUnavailableError';
        throw error;
      }
      return context.getImageData(0, 0, width, height);
    }

    function setMagicSelectionError(message, error = null) {
      if (error) console.error('Magic field selection failed:', error);
      setMagicSelectionActive(false);
      const status = document.getElementById('droneAreaStatus');
      status.className = 'drone-area-status is-error';
      status.textContent = message;
      document.getElementById('droneAreaMenu').classList.remove('hidden');
      document.getElementById('btnSelectDroneArea').setAttribute('aria-expanded', 'true');
    }

    function enableCustomPolygonEditing(layer, feature) {
      const polygon = layer.getLayers()[0];
      if (!polygon) throw new Error('Detected parcel layer is missing.');
      if (!polygon.editing && window.L?.Edit?.Poly) {
        polygon.editing = new L.Edit.Poly(polygon);
      }
      if (typeof polygon.editing?.enable !== 'function') {
        throw new Error('Polygon vertex editing is unavailable.');
      }

      polygon.on('edit', () => {
        const edited = polygon.toGeoJSON();
        edited.properties = { ...feature.properties };
        activeCustomPolygon = edited;
        manualDroneAreaGeojson = edited;
        const measurement = MECMuaAgriData.measureParcel(edited);
        const status = document.getElementById('droneAreaStatus');
        const area = formatAgriNumber(measurement.areaDecares, 2);
        status.className = 'drone-area-status is-success';
        status.textContent = uiTranslations[currentLang].magicSelectSuccess.replace('{area}', area);
        renderDroneRoute(edited);
      });
      polygon.editing.enable();
    }

    async function selectMagicParcel(latlng) {
      setMagicSelectionActive(false);
      const status = document.getElementById('droneAreaStatus');
      status.className = 'drone-area-status';
      status.textContent = uiTranslations[currentLang].magicSelectRunning;
      let candidateLayer = null;

      try {
        await new Promise(resolve => requestAnimationFrame(resolve));
        const imageData = captureVisibleSatelliteImage();
        const seed = map.latLngToContainerPoint(latlng);
        const result = MECMuaAgriData.detectSatelliteRegion(
          imageData,
          seed.x,
          seed.y,
          { tolerance: 32, maxPixels: 45000, maxRadius: 180 }
        );

        if (!result.ok) {
          const messages = uiTranslations[currentLang];
          const message = result.reason === 'region-too-large'
            ? messages.magicSelectLarge
            : result.reason === 'boundary-too-complex'
              ? messages.magicSelectComplex
              : messages.magicSelectFailure;
          setMagicSelectionError(message);
          return;
        }

        const ring = result.points.map(([x, y]) => {
          const point = map.containerPointToLatLng(L.point(x, y));
          return [point.lng, point.lat];
        });
        if (ring.length < 3) {
          setMagicSelectionError(uiTranslations[currentLang].magicSelectFailure);
          return;
        }
        ring.push([...ring[0]]);
        const feature = {
          type: 'Feature',
          properties: {
            detection_method: 'satellite-region-growing',
            detected_pixel_count: result.pixelCount
          },
          geometry: { type: 'Polygon', coordinates: [ring] }
        };
        const measurement = MECMuaAgriData.measureParcel(feature);
        if (!turkeyBounds.contains([measurement.latitude, measurement.longitude])) {
          setMagicSelectionError(uiTranslations[currentLang].magicSelectFailure);
          return;
        }
        if (!generateFlightWaypoints(feature).smooth.length) {
          setMagicSelectionError(uiTranslations[currentLang].droneRouteUnavailable);
          return;
        }

        candidateLayer = L.geoJSON(feature, {
          style: {
            color: '#E07835',
            weight: 3,
            fillColor: '#E07835',
            fillOpacity: 0.22
          }
        }).addTo(map);
        enableCustomPolygonEditing(candidateLayer, feature);
        removeManualDroneAreaLayer();
        droneAreaLayer = candidateLayer;
        activeCustomPolygon = feature;
        manualDroneAreaGeojson = feature;
        if (!renderDroneRoute(feature)) {
          map.removeLayer(candidateLayer);
          droneAreaLayer = null;
          activeCustomPolygon = null;
          manualDroneAreaGeojson = null;
          setMagicSelectionError(uiTranslations[currentLang].droneRouteUnavailable);
          return;
        }
        map.fitBounds(candidateLayer.getBounds(), {
          padding: [24, 24],
          maxZoom: 18,
          animate: true,
          duration: 0.8
        });
        status.className = 'drone-area-status is-success';
        status.textContent = uiTranslations[currentLang].magicSelectSuccess
          .replace('{area}', formatAgriNumber(measurement.areaDecares, 2));
      } catch (error) {
        const message = error?.name === 'SecurityError' || error?.name === 'TileUnavailableError'
          || /taint|cross-origin|cross origin|security/i.test(error?.message || '')
          ? uiTranslations[currentLang].magicSelectTileFailure
          : uiTranslations[currentLang].magicSelectFailure;
        if (candidateLayer && map.hasLayer(candidateLayer) && candidateLayer !== droneAreaLayer) {
          map.removeLayer(candidateLayer);
        }
        setMagicSelectionError(message, error);
      }
    }

    function beginDroneAreaDrawing(shape) {
      const status = document.getElementById('droneAreaStatus');
      const DrawTool = shape === 'rectangle' ? L.Draw?.Rectangle : L.Draw?.Polygon;
      if (!DrawTool) {
        status.textContent = uiTranslations[currentLang].droneDrawUnavailable;
        return;
      }
      setMagicSelectionActive(false);
      if (parcelDrawingActive) stopParcelDrawing();
      stopDroneAreaDrawing();
      resetDrone();

      droneAreaDrawHandler = shape === 'rectangle'
        ? new DrawTool(map, {
          shapeOptions: { color: '#E07835', weight: 3, fillColor: '#E07835', fillOpacity: 0.18 }
        })
        : new DrawTool(map, {
          allowIntersection: false,
          showArea: true,
          shapeOptions: { color: '#E07835', weight: 3, fillColor: '#E07835', fillOpacity: 0.18 }
        });
      droneAreaDrawingActive = true;
      document.getElementById('droneAreaMenu').classList.add('hidden');
      document.getElementById('btnSelectDroneArea').setAttribute('aria-expanded', 'false');
      status.textContent = uiTranslations[currentLang].droneDrawHint;
      droneAreaDrawHandler.enable();
    }

    function restoreDefaultDroneArea() {
      stopDroneAreaDrawing();
      removeManualDroneAreaLayer();
      document.getElementById('droneAreaMenu').classList.add('hidden');
      document.getElementById('btnSelectDroneArea').setAttribute('aria-expanded', 'false');
      document.getElementById('droneAreaStatus').textContent = '';
      if (fieldPolygon) renderDroneRoute(fieldPolygon.toGeoJSON());
    }

    function selectLocation(regionKey, coordinates, moveMap, customLocation = !moveMap, preserveSavedAnalysis = false, fromDuoSync = false) {
      const baseData = regionsData[regionKey];
      if (!baseData || !Array.isArray(coordinates) || coordinates.length !== 2
        || !coordinates.every(Number.isFinite)) {
        console.error('Cannot select invalid map location:', regionKey, coordinates);
        return;
      }

      document.getElementById('plantedCropsEditor').classList.add('hidden');
      setPlantedCropsStatus('');
      if (!fromDuoSync) {
        publishDuoSyncEvent('location', {
          regionKey,
          coordinates: [...coordinates],
          customLocation,
          fieldId: preserveSavedAnalysis ? activeAssignedField?.id || null : null
        });
      }

      aiReportRequestId += 1;
      document.getElementById('aiReportResult').classList.add('hidden');
      document.getElementById('aiReportStatus').textContent = '';
      document.getElementById('aiReportButton').disabled = false;
      document.getElementById('aiReportButton').removeAttribute('aria-busy');
      setMagicSelectionActive(false);
      if (!preserveSavedAnalysis) {
        activeAssignedField = null;
        window.dispatchEvent(new CustomEvent('mecmua-field-selected'));
        if (savedFieldMarker) {
          map.removeLayer(savedFieldMarker);
          savedFieldMarker = null;
        }
      }
      stopDroneAreaDrawing();
      removeManualDroneAreaLayer();
      document.getElementById('droneAreaStatus').textContent = '';

      currentRegionKey = regionKey;
      selectedCoordinates = [...coordinates];
      isCustomLocation = customLocation;
      document.getElementById('regionSelect').value = customLocation ? 'custom' : regionKey;
      document.getElementById('coordinateError').textContent = '';
      resetDrone();
      renderRegionUI(regionKey);

      if (moveMap) {
        map.flyTo(selectedCoordinates, baseData.zoom, { duration: 1.2 });
      }

      if (fieldPolygon) map.removeLayer(fieldPolygon);
      const savedGeometry = activeAssignedField?.geojson_data
        ? normalizeGeojson(activeAssignedField.geojson_data)
        : null;
      let routeGeometry;

      if (savedGeometry && getPolygonParts(savedGeometry).length) {
        fieldPolygon = L.geoJSON(savedGeometry, {
          style: {
            color: '#E5B97B',
            weight: 3,
            fillColor: '#3D6B4F',
            fillOpacity: 0.25
          }
        }).addTo(map);
        routeGeometry = savedGeometry;
        map.fitBounds(fieldPolygon.getBounds(), {
          padding: [24, 24],
          maxZoom: 17,
          animate: true,
          duration: 1.2
        });
      } else {
        const offset = customLocation ? 0.0005 : undefined;
        const polygonCoordinates = offset
          ? createFieldPolygonFromCenter(selectedCoordinates, offset, offset)
          : createFieldPolygonFromCenter(selectedCoordinates);
        fieldPolygon = L.polygon(polygonCoordinates, {
          color: '#E5B97B',
          weight: 3,
          fillColor: '#3D6B4F',
          fillOpacity: 0.25
        }).addTo(map);
        routeGeometry = fieldPolygon.toGeoJSON();
      }

      renderDroneRoute(routeGeometry);

      return fetchLiveTelemetryAndAnalyze(
        selectedCoordinates[0],
        selectedCoordinates[1],
        regionKey,
        !fromDuoSync
      );
    }

    function nearestRegionKey(latitude, longitude) {
      return Object.keys(regionsData).reduce((nearest, key) => {
        const [regionLatitude, regionLongitude] = regionsData[key].coords;
        const distance = Math.hypot(latitude - regionLatitude, (longitude - regionLongitude) * Math.cos(latitude * Math.PI / 180));
        return distance < nearest.distance ? { key, distance } : nearest;
      }, { key: 'icanadolu', distance: Infinity }).key;
    }

    async function changeRegion(regionKey) {
      if (regionKey === 'custom') {
        return selectLocation(currentRegionKey, selectedCoordinates, true, true);
      }

      const region = regionsData[regionKey];
      if (!region) {
        console.error('Unknown region selected:', regionKey);
        return;
      }
      return selectLocation(regionKey, region.coords, true, false);
    }

    function submitCoordinates(event) {
      event.preventDefault();
      const latitudeValue = document.getElementById('latitudeInput').value.trim();
      const longitudeValue = document.getElementById('longitudeInput').value.trim();
      const latitude = Number(latitudeValue);
      const longitude = Number(longitudeValue);
      const coordinates = [latitude, longitude];

      if (!latitudeValue || !longitudeValue
        || !coordinates.every(Number.isFinite)
        || !turkeyBounds.contains(coordinates)) {
        document.getElementById('coordinateError').textContent =
          uiTranslations[currentLang].coordinateError;
        return;
      }

      return selectLocation(nearestRegionKey(latitude, longitude), coordinates, true, true);
    }

    map.on('click', event => {
      if (magicSelectionActive) {
        void selectMagicParcel(event.latlng);
        return;
      }
      if (parcelDrawingActive || droneAreaDrawingActive || Date.now() < suppressMapClickUntil) return;
      const coordinates = [event.latlng.lat, event.latlng.lng];
      lastMapClickCoordinates = coordinates;
      if (authUserIsAdmin) {
        document.getElementById('adminLatitude').value = coordinates[0].toFixed(6);
        document.getElementById('adminLongitude').value = coordinates[1].toFixed(6);
      }
      const regionKey = nearestRegionKey(...coordinates);
      selectLocation(regionKey, coordinates, false, true);
    });

    function setAuthMessage(elementId, message, success = false) {
      const element = document.getElementById(elementId);
      element.textContent = message;
      element.classList.toggle('success', success);
    }

    function setAuthMode(mode, clearMessage = true) {
      authMode = mode === 'signup' ? 'signup' : 'signin';
      const isSignup = authMode === 'signup';
      const t = uiTranslations[currentLang].auth;
      document.getElementById('authLoginTab').textContent = t.login;
      document.getElementById('authSignupTab').textContent = t.signup;
      document.getElementById('authLoginTab').classList.toggle('active', !isSignup);
      document.getElementById('authSignupTab').classList.toggle('active', isSignup);
      document.getElementById('authLoginTab').setAttribute('aria-selected', String(!isSignup));
      document.getElementById('authSignupTab').setAttribute('aria-selected', String(isSignup));
      document.getElementById('authSubmitButton').textContent = isSignup ? t.signup : t.login;
      const usernameInput = document.getElementById('authUsername');
      usernameInput.classList.toggle('hidden', !isSignup);
      document.getElementById('authUsernameLabel').classList.toggle('hidden', !isSignup);
      usernameInput.required = isSignup;
      const identifierInput = document.getElementById('authEmail');
      identifierInput.type = 'email';
      identifierInput.autocomplete = 'username';
      identifierInput.placeholder = isSignup ? t.email : t.loginIdentifier;
      document.getElementById('authEmailLabel').textContent =
        isSignup ? t.email : t.loginIdentifier;
      const passwordInput = document.getElementById('authPassword');
      passwordInput.name = isSignup ? 'new-password' : 'password';
      passwordInput.autocomplete = isSignup ? 'new-password' : 'current-password';
      if (clearMessage) setAuthMessage('authMessage', '');
    }

    let pendingDuoSyncEvents = new Map();

    function updateDuoSyncBadge() {
      const badge = document.getElementById('duoSyncBadge');
      if (!badge) return;

      let state = 'signed-out';
      let label = 'Duo Sync: Giriş yapın';
      let description = 'Senkronizasyon için aynı hesapla giriş yapın.';
      if (window.MECMuaAuth?.user) {
        if (!navigator.onLine) {
          state = 'offline';
          label = 'Duo Sync: Çevrimdışı';
          description = 'İnternet bağlantısı bekleniyor.';
        } else if (duoRealtimeStatus === 'SUBSCRIBED') {
          state = 'active';
          label = 'Duo Sync: Aktif';
          description = 'Aynı hesapla giriş yapan cihazlar senkronize.';
        } else if (['CHANNEL_ERROR', 'TIMED_OUT', 'CLOSED'].includes(duoRealtimeStatus)) {
          state = 'error';
          label = 'Duo Sync: Bağlantı yok';
          description = 'Senkronizasyon kanalı bağlanamadı.';
        } else {
          state = 'connecting';
          label = 'Duo Sync: Bağlanıyor';
          description = 'Senkronizasyon kanalı kuruluyor.';
        }
      }

      badge.dataset.state = state;
      badge.querySelector('.duo-sync-label').textContent = label;
      badge.title = description;
    }

    function sendDuoSyncEvent(type, payload) {
      window.MECMuaAuth.sendDuoSync(type, payload).catch(error => {
        console.error(`Duo Sync event '${type}' could not be sent:`, error);
      });
    }

    function publishDuoSyncEvent(type, payload) {
      if (!window.MECMuaAuth?.user) return;

      if (duoRealtimeStatus === 'SUBSCRIBED') {
        sendDuoSyncEvent(type, payload);
      } else {
        pendingDuoSyncEvents.set(type, payload);
      }
    }

    function connectDuoSync(user) {
      const nextUserId = user?.id || null;
      if (nextUserId && duoSyncUserId === nextUserId && duoSyncDisconnect) return;

      duoSyncDisconnect?.();
      duoSyncDisconnect = null;
      pendingDuoSyncEvents.clear();
      duoSyncUserId = nextUserId;
      duoRealtimeStatus = nextUserId ? 'CONNECTING' : 'CLOSED';
      updateDuoSyncBadge();
      if (!user) return;

      try {
        duoSyncDisconnect = window.MECMuaAuth.subscribeDuoSync(
          user.id,
          message => {
            handleDuoSyncEvent(message).catch(error => {
              console.error('Could not apply Duo Sync update:', error);
            });
          },
          (status, error) => {
            if (duoSyncUserId !== user.id) return;
            duoRealtimeStatus = status;
            if (error) console.error('Duo Sync channel error:', error);
            updateDuoSyncBadge();
            if (status === 'SUBSCRIBED') {
              const queuedEvents = [...pendingDuoSyncEvents.entries()];
              pendingDuoSyncEvents.clear();
              queuedEvents.forEach(([type, payload]) => sendDuoSyncEvent(type, payload));
            }
          }
        );
      } catch (error) {
        duoRealtimeStatus = 'CHANNEL_ERROR';
        console.error('Could not start Duo Sync:', error);
        updateDuoSyncBadge();
      }
    }

    async function refreshDuoAssignedFields() {
      const user = window.MECMuaAuth?.user;
      if (!user) return;
      const activeFieldId = activeAssignedField?.id;
      await refreshAssignedFields(user);
      if (window.MECMuaAuth.user?.id !== user.id || assignedFieldsError || !activeFieldId) return;

      const updatedField = assignedFields.find(field => field.id === activeFieldId);
      if (!updatedField) {
        activeAssignedField = null;
        if (savedFieldMarker) {
          map.removeLayer(savedFieldMarker);
          savedFieldMarker = null;
        }
        updateCameraTrigger();
        await selectLocation('icanadolu', [...regionsData.icanadolu.coords], true, false, false, true);
        return;
      }

      activeAssignedField = {
        ...updatedField,
        geojson_data: normalizeGeojson(updatedField.geojson_data)
      };
      await syncPendingPlantedCrops(activeAssignedField);
      renderRegionUI(currentRegionKey);
      updateCameraTrigger();
    }

    async function applyDuoLocation(payload) {
      if (!payload || !regionsData[payload.regionKey]
        || !Array.isArray(payload.coordinates)
        || payload.coordinates.length !== 2
        || !payload.coordinates.every(Number.isFinite)
        || !turkeyBounds.contains(payload.coordinates)) {
        console.warn('Ignoring invalid Duo Sync location:', payload);
        return;
      }

      if (payload.fieldId) {
        if (!assignedFieldsLoaded) await refreshAssignedFields();
        let field = assignedFields.find(item => item.id === payload.fieldId);
        if (!field) {
          await refreshAssignedFields();
          field = assignedFields.find(item => item.id === payload.fieldId);
        }
        if (!field) {
          console.warn('Duo Sync field is not assigned to this account:', payload.fieldId);
          return;
        }
        await loadAssignedField(field, true);
        return;
      }

      activeAssignedField = null;
      if (savedFieldMarker) {
        map.removeLayer(savedFieldMarker);
        savedFieldMarker = null;
      }
      updateCameraTrigger();
      await selectLocation(
        payload.regionKey,
        payload.coordinates,
        true,
        Boolean(payload.customLocation),
        false,
        true
      );
    }

    function duoContextMatches(payload) {
      if (!payload || typeof payload.text !== 'string' || payload.text.length > 20000) return false;
      if (payload.fieldId) return activeAssignedField?.id === payload.fieldId;
      if (activeAssignedField || payload.regionKey !== currentRegionKey
        || Boolean(payload.customLocation) !== isCustomLocation
        || !Array.isArray(payload.coordinates) || payload.coordinates.length !== 2) {
        return false;
      }
      return payload.coordinates.every((coordinate, index) =>
        Number.isFinite(coordinate) && Math.abs(coordinate - selectedCoordinates[index]) < 0.00001
      );
    }

    function applyDuoMeasurements(payload) {
      if (!payload || payload.regionKey !== currentRegionKey
        || !Array.isArray(payload.coordinates) || payload.coordinates.length !== 2
        || !payload.coordinates.every((coordinate, index) =>
          Number.isFinite(coordinate) && Math.abs(coordinate - selectedCoordinates[index]) < 0.00001
        )
        || (payload.fieldId
          ? activeAssignedField?.id !== payload.fieldId
          : Boolean(activeAssignedField))
        || !payload.metrics || typeof payload.metrics !== 'object') {
        return;
      }

      const metricKeys = ['temp', 'moisture', 'wind', 'humidity'];
      if (!metricKeys.every(key =>
        payload.metrics[key] === null || Number.isFinite(payload.metrics[key])
      )) {
        console.warn('Ignoring invalid Duo Sync measurements:', payload);
        return;
      }

      const isRecord = value => value === null
        || (typeof value === 'object' && !Array.isArray(value));
      if (!isRecord(payload.forecast) || !isRecord(payload.climate) || !isRecord(payload.soil)) {
        console.warn('Ignoring invalid Duo Sync agronomy data:', payload);
        return;
      }

      latestLiveMetrics = Object.fromEntries(
        metricKeys.map(key => [key, payload.metrics[key]])
      );
      latestAgronomyData = {
        forecast: payload.forecast,
        climate: payload.climate,
        soil: payload.soil,
        forecastError: null,
        climateError: null,
        soilError: null,
        loading: false
      };
      renderLiveDiagnostics();
      renderDataPanels();
      evaluateAndRenderRules();
    }

    async function handleDuoSyncEvent(message) {
      if (!message || typeof message !== 'object') return;

      if (message.type === 'fields') {
        await refreshDuoAssignedFields();
        return;
      }

      if (message.type === 'field_logs') {
        const modalOpen = !document.getElementById('fieldLogModal').classList.contains('hidden');
        if (modalOpen && (!message.fieldId || message.fieldId === activeAssignedField?.id)) {
          await refreshFieldLogs();
        }
        return;
      }

      if (message.type === 'location') {
        await applyDuoLocation(message.payload);
        return;
      }

      if (message.type === 'measurements') {
        applyDuoMeasurements(message.payload);
        return;
      }

      if (message.type === 'ai-report' && duoContextMatches(message.payload)) {
        document.getElementById('aiReportText').textContent = message.payload.text;
        document.getElementById('aiReportResult').classList.remove('hidden');
        setAiStatus(
          'aiReportStatus',
          currentLang === 'tr' ? 'Diğer iPhone’dan senkronize edildi.' : 'Synced from the other iPhone.'
        );
        return;
      }

      if (message.type === 'photo-ai' && duoContextMatches(message.payload)) {
        document.getElementById('photoAiText').textContent = message.payload.text;
        document.getElementById('photoAiResult').classList.remove('hidden');
        setAiStatus(
          'photoAiStatus',
          currentLang === 'tr' ? 'Diğer iPhone’dan senkronize edildi.' : 'Synced from the other iPhone.'
        );
      }
    }

    function updateAuthControls(user) {
      const signedIn = Boolean(user);
      document.getElementById('authOpenButton').classList.toggle('hidden', signedIn);
      document.getElementById('authUserArea').classList.toggle('hidden', !signedIn);
      document.getElementById('authUserEmail').textContent = user?.email || '';
      const canUseAdminPanel = signedIn && authUserIsAdmin;
      document.getElementById('adminPanelLink').classList.toggle('hidden', !canUseAdminPanel);
      if (!signedIn) {
        document.getElementById('assignedFieldsMenu').classList.add('hidden');
        document.getElementById('assignedFieldsButton').setAttribute('aria-expanded', 'false');
        closeCameraModal();
      }
      updateCameraTrigger();
    }

    function renderAssignedFieldsList() {
      const menu = document.getElementById('assignedFieldsMenu');
      const t = uiTranslations[currentLang].auth;
      menu.replaceChildren();

      if (assignedFieldsLoading) {
        const status = document.createElement('p');
        status.className = 'saved-fields-empty';
        status.textContent = t.assignedFieldsLoading;
        menu.append(status);
        return;
      }

      if (assignedFieldsError) {
        const status = document.createElement('p');
        status.className = 'saved-fields-empty';
        status.textContent = `${t.assignedFieldsUnavailable} ${assignedFieldsError}`;
        menu.append(status);
        return;
      }

      if (assignedFields.length === 0) {
        const status = document.createElement('p');
        status.className = 'saved-fields-empty';
        status.textContent = t.assignedFieldsEmpty;
        menu.append(status);
        return;
      }

      assignedFields.forEach(field => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'saved-field-item';
        button.setAttribute('role', 'menuitem');
        const name = document.createElement('strong');
        name.textContent = field.field_name;
        const coordinates = document.createElement('span');
        coordinates.textContent = `${Number(field.latitude).toFixed(5)}, ${Number(field.longitude).toFixed(5)}`;
        button.append(name, coordinates);
        button.addEventListener('click', () => {
          loadAssignedField(field).catch(error => {
            console.error('Could not load assigned field:', error);
            assignedFieldsError = error.message || String(error);
            renderAssignedFieldsList();
          });
          menu.classList.add('hidden');
          document.getElementById('assignedFieldsButton').setAttribute('aria-expanded', 'false');
        });
        menu.append(button);
      });
    }

    async function refreshAssignedFields(user = window.MECMuaAuth?.user) {
      if (!user) return;
      assignedFieldsLoading = true;
      assignedFieldsError = null;
      renderAssignedFieldsList();
      try {
        const fields = await window.MECMuaAuth.listAssignedFields();
        if (window.MECMuaAuth.user?.id !== user.id) return;
        assignedFields = fields;
        assignedFieldsLoaded = true;
        let savedFieldId = null;
        try {
          savedFieldId = localStorage.getItem(`mecmua-active-field:${user.id}`);
        } catch (error) {
          console.warn('Could not restore the last selected field:', error);
        }
        const savedField = fields.find(field => field.id === savedFieldId);
        if (savedField && activeAssignedField?.id !== savedField.id) {
          await loadAssignedField(savedField);
        }
      } catch (error) {
        if (window.MECMuaAuth.user?.id !== user.id) return;
        assignedFieldsError = error.message || String(error);
        console.error('Could not load assigned fields:', error);
      } finally {
        if (window.MECMuaAuth.user?.id === user.id) {
          assignedFieldsLoading = false;
          renderAssignedFieldsList();
        }
      }
    }

    function toggleAssignedFieldsMenu() {
      const menu = document.getElementById('assignedFieldsMenu');
      const shouldOpen = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !shouldOpen);
      document.getElementById('assignedFieldsButton').setAttribute('aria-expanded', String(shouldOpen));
      if (shouldOpen && !assignedFieldsLoaded && !assignedFieldsLoading) {
        refreshAssignedFields();
      }
    }

    function renderAdminProfiles() {
      const select = document.getElementById('adminUserSelect');
      const selectedId = select.value;
      const t = uiTranslations[currentLang].auth;
      select.replaceChildren();

      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = t.selectUser;
      placeholder.disabled = true;
      placeholder.selected = true;
      select.append(placeholder);

      adminProfiles.forEach(profile => {
        const option = document.createElement('option');
        option.value = profile.id;
        option.textContent = `${profile.username || '—'} (${profile.email || profile.id})`;
        select.append(option);
      });

      if (adminProfiles.some(profile => profile.id === selectedId)) {
        select.value = selectedId;
      }
    }

    function renderAdminAssignments() {
      const list = document.getElementById('adminAssignmentsList');
      const t = uiTranslations[currentLang].auth;
      list.replaceChildren();

      if (adminAssignments.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'saved-fields-empty';
        empty.textContent = t.noAssignments;
        list.append(empty);
        return;
      }

      const profilesById = new Map(adminProfiles.map(profile => [profile.id, profile]));
      adminAssignments.forEach(field => {
        const row = document.createElement('div');
        row.className = 'admin-assignment-row';

        const fieldName = document.createElement('strong');
        fieldName.textContent = field.field_name;

        const email = document.createElement('span');
        email.className = 'admin-assignment-email';
        email.textContent = profilesById.get(field.user_id)?.email || field.user_id;

        const coordinates = document.createElement('span');
        coordinates.className = 'admin-assignment-coordinates';
        coordinates.textContent =
          `${Number(field.latitude).toFixed(5)}, ${Number(field.longitude).toFixed(5)}`;

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'btn-admin-delete';
        deleteButton.textContent = t.delete;
        deleteButton.addEventListener('click', () => deleteAssignedField(field));

        const camerasButton = document.createElement('button');
        camerasButton.type = 'button';
        camerasButton.className = 'btn-auth-secondary';
        camerasButton.textContent = uiTranslations[currentLang].camera.open;
        camerasButton.addEventListener('click', () => openCameraModal(field));

        row.append(fieldName, email, coordinates, camerasButton, deleteButton);
        list.append(row);
      });
    }

    async function refreshAdminPanelData() {
      const user = window.MECMuaAuth?.user;
      if (!user || !authUserIsAdmin) return null;
      const t = uiTranslations[currentLang].auth;
      const message = document.getElementById('adminAssignmentMessage');
      message.className = 'admin-panel-message';
      message.textContent = t.loadingAdminData;

      try {
        const [profiles, fields] = await Promise.all([
          window.MECMuaAuth.listProfiles(),
          window.MECMuaAuth.listAllFields()
        ]);
        if (window.MECMuaAuth.user?.id !== user.id || !authUserIsAdmin) return;
        adminProfiles = profiles;
        adminAssignments = fields;
        renderAdminProfiles();
        message.textContent = '';
        if (profiles.length === 0) {
          const empty = document.createElement('option');
          empty.value = '';
          empty.textContent = t.noProfiles;
          empty.disabled = true;
          empty.selected = true;
          document.getElementById('adminUserSelect').replaceChildren(empty);
        }
        return null;
      } catch (error) {
        if (window.MECMuaAuth.user?.id !== user.id) return error;
        console.error('Could not load admin panel data:', error);
        message.className = 'admin-panel-message error';
        message.textContent = `${t.adminDataError} ${error.message || String(error)}`;
        return error;
      }
    }

    function stopParcelDrawing() {
      if (parcelDrawHandler) {
        parcelDrawHandler.disable();
        parcelDrawHandler = null;
      }
      parcelDrawingActive = false;
      renderAdminParcelArea();
    }

    function clearAdminParcel(clearMetadata = true) {
      stopParcelDrawing();
      stopDroneAreaDrawing();
      if (adminParcelLayer && map.hasLayer(adminParcelLayer)) {
        map.removeLayer(adminParcelLayer);
      }
      adminParcelLayer = null;
      adminParcelGeojson = null;
      adminParcelMeasurement = null;
      adminTkgmSource = false;
      if (clearMetadata) {
        fillAdminCadastralForm();
        const status = document.getElementById('tkgmUploadStatus');
        status.className = 'admin-tkgm-status';
        status.textContent = '';
        document.getElementById('tkgmParcelFile').value = '';
      }
      renderAdminParcelArea();
    }

    async function importTkgmParcelFile(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      const status = document.getElementById('tkgmUploadStatus');
      const t = uiTranslations[currentLang].auth;
      status.className = 'admin-tkgm-status';
      status.textContent = '';

      try {
        const feature = MECMuaAgriData.parseParcelFile(await file.text(), file.name);
        const measurement = MECMuaAgriData.measureParcel(feature);
        if (!turkeyBounds.contains([measurement.latitude, measurement.longitude])) {
          throw new Error(uiTranslations[currentLang].auth.invalidCoordinates);
        }

        stopParcelDrawing();
        stopDroneAreaDrawing();
        if (adminParcelLayer && map.hasLayer(adminParcelLayer)) {
          map.removeLayer(adminParcelLayer);
        }
        fillAdminCadastralForm(feature.properties);
        const properties = {
          ...feature.properties,
          ...getAdminCadastralProperties(),
          area_m2: measurement.areaM2,
          area_decare: measurement.areaDecares,
          tkgm_source: true
        };
        feature.properties = properties;
        const layer = L.geoJSON(feature, {
          style: {
            color: '#E5B97B',
            weight: 3,
            fillColor: '#3D6B4F',
            fillOpacity: 0.25
          }
        }).addTo(map);
        adminParcelLayer = layer;
        adminParcelGeojson = feature;
        adminParcelMeasurement = measurement;
        adminTkgmSource = true;
        document.getElementById('adminLatitude').value = measurement.latitude.toFixed(6);
        document.getElementById('adminLongitude').value = measurement.longitude.toFixed(6);
        lastMapClickCoordinates = [measurement.latitude, measurement.longitude];
        if (!document.getElementById('adminFieldName').value.trim() && properties.name) {
          document.getElementById('adminFieldName').value = String(properties.name).slice(0, 120);
        }
        map.fitBounds(layer.getBounds(), {
          padding: [24, 24],
          maxZoom: 17,
          animate: true,
          duration: 1.2
        });
        renderAdminParcelArea();
        status.textContent =
          `${t.tkgmImportSuccess} ${file.name} • ${formatAgriNumber(measurement.areaDecares, 2)} ${uiTranslations[currentLang].areaUnit}`;
      } catch (error) {
        console.error('Could not import TKGM parcel file:', error);
        status.className = 'admin-tkgm-status error';
        status.textContent = `${t.tkgmImportError} ${error.message || String(error)}`;
      } finally {
        event.target.value = '';
      }
    }

    function activateParcelDrawing() {
      if (!authUserIsAdmin || document.getElementById('adminPanel').classList.contains('hidden')) return;
      setMagicSelectionActive(false);
      const message = document.getElementById('adminAssignmentMessage');
      if (!window.L?.Draw?.Polygon) {
        message.className = 'admin-panel-message error';
        message.textContent = uiTranslations[currentLang].parcelDrawUnavailable;
        return;
      }

      stopDroneAreaDrawing();
      adminTkgmSource = false;
      clearAdminParcel(false);
      message.className = 'admin-panel-message';
      message.textContent = '';
      parcelDrawHandler = new L.Draw.Polygon(map, {
        allowIntersection: false,
        showArea: true,
        shapeOptions: {
          color: '#E5B97B',
          weight: 3,
          fillColor: '#3D6B4F',
          fillOpacity: 0.25
        }
      });
      parcelDrawingActive = true;
      renderAdminParcelArea();
      parcelDrawHandler.enable();
    }

    map.on(L.Draw?.Event?.CREATED || 'draw:created', event => {
      if (!droneAreaDrawingActive) return;
      stopDroneAreaDrawing();
      suppressMapClickUntil = Date.now() + 250;
      const status = document.getElementById('droneAreaStatus');
      const geojson = event.layer.toGeoJSON();

      try {
        const measurement = parcelMeasurement(geojson);
        const route = generateFlightWaypoints(geojson);
        if (!measurement || !getPolygonParts(geojson).length || !route.smooth.length) {
          throw new Error(uiTranslations[currentLang].droneAreaInvalid);
        }

        removeManualDroneAreaLayer();
        event.layer.addTo(map);
        droneAreaLayer = event.layer;
        manualDroneAreaGeojson = geojson;
        activeCustomPolygon = geojson;
        renderDroneRoute(manualDroneAreaGeojson);
        map.fitBounds(droneAreaLayer.getBounds(), {
          padding: [24, 24],
          maxZoom: 17,
          animate: true,
          duration: 0.8
        });
        status.textContent = uiTranslations[currentLang].droneAreaReady;
      } catch (error) {
        if (map.hasLayer(event.layer)) map.removeLayer(event.layer);
        status.textContent = `${uiTranslations[currentLang].droneAreaInvalid} ${error.message || String(error)}`;
        document.getElementById('droneAreaMenu').classList.remove('hidden');
        document.getElementById('btnSelectDroneArea').setAttribute('aria-expanded', 'true');
      }
    });

    map.on(L.Draw?.Event?.CREATED || 'draw:created', event => {
      if (!authUserIsAdmin || !parcelDrawingActive) return;
      stopParcelDrawing();
      suppressMapClickUntil = Date.now() + 250;
      const geojson = event.layer.toGeoJSON();

      try {
        const measurement = MECMuaAgriData.measureParcel(geojson);
        if (!turkeyBounds.contains([measurement.latitude, measurement.longitude])) {
          throw new Error(uiTranslations[currentLang].parcelOutsideBounds);
        }
        geojson.properties = {
          ...(geojson.properties || {}),
          ...getAdminCadastralProperties(),
          area_m2: measurement.areaM2,
          area_decare: measurement.areaDecares,
          ...(adminTkgmSource ? { tkgm_source: true } : {})
        };
        if (adminParcelLayer && map.hasLayer(adminParcelLayer)) {
          map.removeLayer(adminParcelLayer);
        }
        event.layer.addTo(map);
        adminParcelLayer = event.layer;
        adminParcelGeojson = geojson;
        adminParcelMeasurement = measurement;
        document.getElementById('adminLatitude').value = measurement.latitude.toFixed(6);
        document.getElementById('adminLongitude').value = measurement.longitude.toFixed(6);
        lastMapClickCoordinates = [measurement.latitude, measurement.longitude];
        renderAdminParcelArea();
        document.getElementById('adminAssignmentMessage').className = 'admin-panel-message';
        document.getElementById('adminAssignmentMessage').textContent = '';
      } catch (error) {
        console.error('Could not measure the drawn parcel:', error);
        if (map.hasLayer(event.layer)) map.removeLayer(event.layer);
        adminParcelLayer = null;
        adminParcelGeojson = null;
        adminParcelMeasurement = null;
        renderAdminParcelArea();
        const status = document.getElementById('adminAssignmentMessage');
        status.className = 'admin-panel-message error';
        status.textContent = `${uiTranslations[currentLang].parcelDrawError} ${error.message || String(error)}`;
      }
    });

    function toggleAdminPanel(forceOpen) {
      if (!authUserIsAdmin) return;
      const panel = document.getElementById('adminPanel');
      const button = document.getElementById('adminPanelButton');
      const shouldOpen = typeof forceOpen === 'boolean'
        ? forceOpen
        : panel.classList.contains('hidden');
      panel.classList.toggle('hidden', !shouldOpen);
      button.setAttribute('aria-expanded', String(shouldOpen));
      if (shouldOpen) {
        refreshAdminPanelData();
        activateParcelDrawing();
      } else {
        stopParcelDrawing();
      }
    }

    function fillAdminCoordinatesFromMap() {
      const t = uiTranslations[currentLang].auth;
      const [latitude, longitude] = lastMapClickCoordinates || [];
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        const message = document.getElementById('adminAssignmentMessage');
        message.className = 'admin-panel-message error';
        message.textContent = t.mapCoordinatesMissing;
        return;
      }
      document.getElementById('adminLatitude').value = latitude.toFixed(6);
      document.getElementById('adminLongitude').value = longitude.toFixed(6);
      const message = document.getElementById('adminAssignmentMessage');
      message.className = 'admin-panel-message';
      message.textContent = '';
    }

    async function assignFieldToUser(event) {
      event.preventDefault();
      if (!authUserIsAdmin) return;
      const t = uiTranslations[currentLang].auth;
      const button = document.getElementById('assignFieldButton');
      const fieldName = document.getElementById('adminFieldName').value.trim();
      const userId = document.getElementById('adminUserSelect').value;
      const message = document.getElementById('adminAssignmentMessage');

      if (!adminParcelGeojson || !adminParcelMeasurement) {
        message.className = 'admin-panel-message error';
        message.textContent = uiTranslations[currentLang].parcelRequired;
        return;
      }
      const coordinates = [adminParcelMeasurement.latitude, adminParcelMeasurement.longitude];
      if (!fieldName || !userId || !coordinates.every(Number.isFinite) || !turkeyBounds.contains(coordinates)) {
        message.className = 'admin-panel-message error';
        message.textContent = t.invalidCoordinates;
        return;
      }

      const savedProperties = { ...(adminParcelGeojson.properties || {}) };
      ['il', 'ilce', 'mahalle', 'ada_no', 'parsel_no'].forEach(key => delete savedProperties[key]);
      const geojsonData = {
        ...adminParcelGeojson,
        properties: {
          ...savedProperties,
          ...getAdminCadastralProperties(),
          area_m2: adminParcelMeasurement.areaM2,
          area_decare: adminParcelMeasurement.areaDecares,
          ...(adminTkgmSource ? { tkgm_source: true } : {})
        }
      };
      document.getElementById('adminLatitude').value = coordinates[0].toFixed(6);
      document.getElementById('adminLongitude').value = coordinates[1].toFixed(6);
      button.disabled = true;
      message.className = 'admin-panel-message';
      message.textContent = '';
      try {
        await window.MECMuaAuth.assignField({
          user_id: userId,
          field_name: fieldName,
          latitude: coordinates[0],
          longitude: coordinates[1],
          geojson_data: geojsonData,
          rotation_plan: null
        });
        document.getElementById('adminFieldName').value = '';
        clearAdminParcel();
        const refreshError = await refreshAdminPanelData();
        if (userId === window.MECMuaAuth.user?.id) {
          await refreshAssignedFields();
        }
        message.className = refreshError
          ? 'admin-panel-message error'
          : 'admin-panel-message success';
        message.textContent = refreshError
          ? `${t.assignmentRefreshError} ${refreshError.message || String(refreshError)}`
          : t.assignmentSuccess;
      } catch (error) {
        console.error('Could not assign field:', error);
        message.className = 'admin-panel-message error';
        message.textContent = `${t.assignmentError} ${error.message || String(error)}`;
      } finally {
        button.disabled = false;
      }
    }

    async function deleteAssignedField(field) {
      if (!authUserIsAdmin) return;
      const t = uiTranslations[currentLang].auth;
      if (!window.confirm(t.assignmentDeleteConfirm)) return;
      try {
        await window.MECMuaAuth.deleteField(field.id);
        adminAssignments = adminAssignments.filter(item => item.id !== field.id);
        const message = document.getElementById('adminAssignmentMessage');
        message.className = 'admin-panel-message success';
        message.textContent = t.assignmentDeleted;
        if (field.user_id === window.MECMuaAuth.user?.id) {
          await refreshAssignedFields();
        }
      } catch (error) {
        console.error('Could not delete assigned field:', error);
        const message = document.getElementById('adminAssignmentMessage');
        message.className = 'admin-panel-message error';
        message.textContent = error.message || String(error);
      }
    }

    function formatFieldLogDate(value) {
      if (!value) return '';
      const date = new Date(`${value}T12:00:00`);
      if (Number.isNaN(date.valueOf())) return value;
      return date.toLocaleDateString(currentLang === 'tr' ? 'tr-TR' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }

    function openFieldLogModal() {
      if (!window.MECMuaAuth?.user || !activeAssignedField?.id) return;
      const modal = document.getElementById('fieldLogModal');
      modal.classList.remove('hidden');
      document.getElementById('fieldLogFieldName').textContent = activeAssignedField.field_name || '';
      cancelFieldLogEdit();
      refreshFieldLogs();
    }

    function closeFieldLogModal() {
      document.getElementById('fieldLogModal').classList.add('hidden');
      document.getElementById('fieldLogStatus').textContent = '';
    }

    function handleFieldLogBackdrop(event) {
      if (event.target === event.currentTarget) closeFieldLogModal();
    }

    function cancelFieldLogEdit() {
      const t = uiTranslations[currentLang].fieldLog;
      document.getElementById('fieldLogId').value = '';
      document.getElementById('fieldLogType').value = 'irrigation';
      document.getElementById('fieldLogDate').value = new Date().toISOString().slice(0, 10);
      document.getElementById('fieldLogAmount').value = '';
      document.getElementById('fieldLogUnit').value = '';
      document.getElementById('fieldLogNote').value = '';
      document.getElementById('cancelFieldLogEditButton').classList.add('hidden');
      document.getElementById('saveFieldLogButton').textContent = t.add;
      document.getElementById('fieldLogStatus').textContent = '';
    }

    async function refreshFieldLogs() {
      if (!activeAssignedField?.id || !window.MECMuaAuth?.user) return;
      const t = uiTranslations[currentLang].fieldLog;
      fieldLogLoading = true;
      renderFieldLogList();
      try {
        fieldLogEntries = await window.MECMuaAuth.listFieldLogs(activeAssignedField.id);
        document.getElementById('fieldLogStatus').textContent = !navigator.onLine
          ? (currentLang === 'tr' ? 'Çevrimdışı kayıtlar ve önbellek gösteriliyor.' : 'Showing offline entries and cached records.')
          : '';
      } catch (error) {
        console.error('Could not load field logs:', error);
        document.getElementById('fieldLogStatus').textContent =
          `${t.unavailable} ${error.message || String(error)}`;
      } finally {
        fieldLogLoading = false;
        renderFieldLogList();
      }
    }

    function renderFieldLogList() {
      const t = uiTranslations[currentLang].fieldLog;
      const list = document.getElementById('fieldLogList');
      const count = document.getElementById('fieldLogCount');
      list.replaceChildren();
      count.textContent = fieldLogLoading
        ? t.loading
        : `${fieldLogEntries.length}`;

      if (fieldLogLoading) return;
      if (fieldLogEntries.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'field-log-status';
        empty.textContent = navigator.onLine ? t.empty : t.offline;
        list.append(empty);
        return;
      }

      fieldLogEntries.forEach(entry => {
        const item = document.createElement('article');
        item.className = 'field-log-entry';
        const details = document.createElement('div');
        const type = document.createElement('strong');
        type.textContent = t.operations[entry.operation_type] || entry.operation_type;
        if (entry.queued) {
          type.textContent += currentLang === 'tr' ? ' · Senkronizasyon bekliyor' : ' · Awaiting sync';
        }
        const date = document.createElement('small');
        date.textContent = formatFieldLogDate(entry.log_date);
        details.append(type, document.createElement('br'), date);

        const content = document.createElement('div');
        if (entry.amount !== null && entry.amount !== undefined) {
          const amount = document.createElement('strong');
          amount.textContent = `${Number(entry.amount).toLocaleString(currentLang === 'tr' ? 'tr-TR' : 'en-US')} ${entry.unit || ''}`.trim();
          content.append(amount);
        }
        if (entry.note) {
          const note = document.createElement('p');
          note.textContent = entry.note;
          content.append(note);
        }

        const actions = document.createElement('div');
        actions.className = 'field-log-entry-actions';
        const edit = document.createElement('button');
        edit.type = 'button';
        edit.className = 'btn-auth-secondary';
        edit.textContent = t.edit;
        edit.addEventListener('click', () => editFieldLog(entry));
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'btn-admin-delete';
        remove.textContent = t.remove;
        remove.addEventListener('click', () => deleteFieldLog(entry));
        actions.append(edit, remove);
        item.append(details, content, actions);
        list.append(item);
      });
    }

    function editFieldLog(entry) {
      const t = uiTranslations[currentLang].fieldLog;
      document.getElementById('fieldLogId').value = entry.id;
      document.getElementById('fieldLogType').value = entry.operation_type;
      document.getElementById('fieldLogDate').value = entry.log_date;
      document.getElementById('fieldLogAmount').value =
        entry.amount === null || entry.amount === undefined ? '' : String(entry.amount);
      document.getElementById('fieldLogUnit').value = entry.unit || '';
      document.getElementById('fieldLogNote').value = entry.note || '';
      document.getElementById('cancelFieldLogEditButton').classList.remove('hidden');
      document.getElementById('saveFieldLogButton').textContent = t.save;
      document.getElementById('fieldLogStatus').textContent = '';
    }

    async function saveFieldLog(event) {
      event.preventDefault();
      const t = uiTranslations[currentLang].fieldLog;
      if (!activeAssignedField?.id || !window.MECMuaAuth?.user) return;
      const logId = document.getElementById('fieldLogId').value;
      if (logId && !navigator.onLine) {
        document.getElementById('fieldLogStatus').textContent = t.offline;
        return;
      }
      const amountValue = document.getElementById('fieldLogAmount').value;
      const payload = {
        operation_type: document.getElementById('fieldLogType').value,
        log_date: document.getElementById('fieldLogDate').value,
        amount: amountValue === '' ? null : Number(amountValue),
        unit: document.getElementById('fieldLogUnit').value,
        note: document.getElementById('fieldLogNote').value
      };
      const submit = document.getElementById('saveFieldLogButton');
      submit.disabled = true;
      try {
        if (logId) {
          await window.MECMuaAuth.updateFieldLog(logId, payload);
          document.getElementById('fieldLogStatus').textContent = t.updated;
        } else {
          await window.MECMuaAuth.createFieldLog(activeAssignedField.id, payload);
          document.getElementById('fieldLogStatus').textContent = navigator.onLine
            ? t.saved
            : (currentLang === 'tr' ? 'Çevrimdışı kaydedildi · Senkronizasyon bekliyor' : 'Saved offline · Waiting to sync');
        }
        cancelFieldLogEdit();
        await refreshFieldLogs();
      } catch (error) {
        console.error('Could not save field log:', error);
        document.getElementById('fieldLogStatus').textContent =
          `${t.saveError} ${error.message || String(error)}`;
      } finally {
        submit.disabled = false;
      }
    }

    async function deleteFieldLog(entry) {
      const t = uiTranslations[currentLang].fieldLog;
      if (!navigator.onLine) {
        document.getElementById('fieldLogStatus').textContent = t.offline;
        return;
      }
      if (!window.confirm(t.deleteConfirm)) return;
      try {
        await window.MECMuaAuth.deleteFieldLog(entry.id);
        fieldLogEntries = fieldLogEntries.filter(item => item.id !== entry.id);
        document.getElementById('fieldLogStatus').textContent = t.deleted;
        renderFieldLogList();
      } catch (error) {
        console.error('Could not delete field log:', error);
        document.getElementById('fieldLogStatus').textContent =
          `${t.deleteError} ${error.message || String(error)}`;
      }
    }

    function updateCameraTrigger() {
      const button = document.getElementById('openCameraModalButton');
      if (!button) return;
      button.classList.toggle(
        'hidden',
        !window.MECMuaAuth?.user || !activeAssignedField?.id
      );
      const fieldLogButton = document.getElementById('openFieldLogModalButton');
      if (fieldLogButton) {
        fieldLogButton.classList.toggle(
          'hidden',
          !window.MECMuaAuth?.user || !activeAssignedField?.id
        );
      }
    }

    function createLocalId(prefix) {
      const suffix = window.crypto?.randomUUID?.()
        || `${Date.now()}_${Math.random().toString(36).slice(2)}`;
      return `${prefix}_${suffix}`;
    }

    function getValidFieldCameras(field) {
      if (!Array.isArray(field?.cameras)) return [];
      return field.cameras.flatMap(camera => {
        try {
          return [MECMuaAgriData.validateCamera(camera)];
        } catch (error) {
          console.error('Skipping invalid saved camera entry:', error);
          return [];
        }
      });
    }

    function setCameraStatus(message, isError = false) {
      const status = document.getElementById('cameraStatus');
      status.textContent = message;
      status.classList.toggle('error', isError);
    }

    function stopLiveCamera() {
      if (activeHlsPlayer) {
        activeHlsPlayer.destroy();
        activeHlsPlayer = null;
      }
      const video = document.getElementById('cameraVideo');
      video.onloadeddata = null;
      video.onerror = null;
      video.pause();
      video.removeAttribute('src');
      video.load();
      const image = document.getElementById('cameraMjpeg');
      image.onload = null;
      image.onerror = null;
      image.removeAttribute('src');
      document.getElementById('downloadCameraFrameButton').disabled = true;
    }

    function renderCameraList(selectedId = '') {
      const select = document.getElementById('cameraSelect');
      const t = uiTranslations[currentLang].camera;
      const cameras = getValidFieldCameras(cameraTargetField);
      const removeButton = document.getElementById('removeCameraButton');
      select.replaceChildren();
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = cameras.length ? t.selectCamera : t.noCameras;
      placeholder.disabled = true;
      placeholder.selected = !selectedId;
      select.append(placeholder);
      cameras.forEach(camera => {
        const option = document.createElement('option');
        option.value = camera.id;
        option.textContent = `${camera.name} (${camera.type.toUpperCase()})`;
        select.append(option);
      });
      if (selectedId && cameras.some(camera => camera.id === selectedId)) {
        select.value = selectedId;
      }
      select.onchange = () => {
        removeButton.disabled = !select.value;
        const selected = cameras.find(camera => camera.id === select.value);
        if (selected) startLiveCamera(selected);
      };
      if (cameras.length && !selectedId) {
        select.value = cameras[0].id;
        startLiveCamera(cameras[0]);
      } else if (!cameras.length) {
        stopLiveCamera();
        setCameraStatus(t.noCameras);
      }
      removeButton.disabled = !select.value;
    }

    async function removeSelectedCamera() {
      if (!cameraTargetField?.id || !window.MECMuaAuth?.user) return;
      const cameraId = document.getElementById('cameraSelect').value;
      const t = uiTranslations[currentLang].camera;
      if (!cameraId || !window.confirm(t.confirmCameraDelete)) return;

      const button = document.getElementById('removeCameraButton');
      button.disabled = true;
      try {
        const cameras = getValidFieldCameras(cameraTargetField)
          .filter(camera => camera.id !== cameraId);
        await window.MECMuaAuth.updateFieldCameras(cameraTargetField.id, cameras);
        cameraTargetField.cameras = cameras;
        assignedFields = assignedFields.map(field => field.id === cameraTargetField.id
          ? { ...field, cameras }
          : field);
        adminAssignments = adminAssignments.map(field => field.id === cameraTargetField.id
          ? { ...field, cameras }
          : field);
        renderCameraList();
        setCameraStatus(t.cameraDeleted);
      } catch (error) {
        console.error('Could not delete field camera:', error);
        setCameraStatus(`${t.cameraDeleteError} ${error.message || String(error)}`, true);
        button.disabled = false;
      }
    }

    function startLiveCamera(camera) {
      stopLiveCamera();
      setCameraStatus('');
      const video = document.getElementById('cameraVideo');
      const image = document.getElementById('cameraMjpeg');
      const snapshotButton = document.getElementById('downloadCameraFrameButton');

      if (camera.type === 'mjpeg') {
        image.classList.remove('hidden');
        video.classList.add('hidden');
        image.crossOrigin = 'anonymous';
        image.onload = () => {
          snapshotButton.disabled = false;
          setCameraStatus(camera.name);
        };
        image.onerror = () => {
          snapshotButton.disabled = true;
          setCameraStatus(`${uiTranslations[currentLang].camera.cameraLoadError} ${camera.name}`, true);
        };
        image.src = camera.url;
        return;
      }

      image.classList.add('hidden');
      video.classList.remove('hidden');
      video.crossOrigin = 'anonymous';
      video.onloadeddata = () => {
        snapshotButton.disabled = false;
        setCameraStatus(camera.name);
      };
      video.onerror = () => {
        snapshotButton.disabled = true;
        setCameraStatus(`${uiTranslations[currentLang].camera.cameraLoadError} ${camera.name}`, true);
      };

      if (window.Hls?.isSupported()) {
        activeHlsPlayer = new window.Hls();
        activeHlsPlayer.loadSource(camera.url);
        activeHlsPlayer.attachMedia(video);
        activeHlsPlayer.on(window.Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) {
            snapshotButton.disabled = true;
            setCameraStatus(
              `${uiTranslations[currentLang].camera.cameraLoadError} ${data.details || data.type}`,
              true
            );
            stopLiveCamera();
          }
        });
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = camera.url;
      } else {
        setCameraStatus(uiTranslations[currentLang].camera.cameraUnavailable, true);
        return;
      }
      video.play().catch(error => {
        console.warn('Camera playback requires user interaction:', error);
      });
    }

    function openCameraModal(field = activeAssignedField) {
      if (!window.MECMuaAuth?.user || !field?.id) return;
      cameraTargetField = { ...field, cameras: Array.isArray(field.cameras) ? field.cameras : [] };
      document.getElementById('cameraFieldName').textContent = field.field_name || '';
      document.getElementById('cameraModal').classList.remove('hidden');
      setCameraTab('live');
      renderCameraList();
    }

    function setCameraTab(tab) {
      const photoTab = tab === 'photo';
      document.getElementById('cameraTabLive').classList.toggle('active', !photoTab);
      document.getElementById('cameraTabLive').setAttribute('aria-selected', String(!photoTab));
      document.getElementById('cameraTabPhoto').classList.toggle('active', photoTab);
      document.getElementById('cameraTabPhoto').setAttribute('aria-selected', String(photoTab));
      document.getElementById('cameraLivePanel').classList.toggle('hidden', photoTab);
      document.getElementById('cameraPhotoPanel').classList.toggle('hidden', !photoTab);
      if (photoTab) stopLiveCamera();
      else stopPhotoCamera();
    }

    function handleCameraBackdrop(event) {
      if (event.target.id === 'cameraModal') closeCameraModal();
    }

    function closeCameraModal() {
      document.getElementById('cameraModal').classList.add('hidden');
      stopLiveCamera();
      stopPhotoCamera();
      clearCapturedPhoto();
      cameraTargetField = null;
      if (photoSourceObjectUrl) URL.revokeObjectURL(photoSourceObjectUrl);
      photoSourceObjectUrl = null;
      photoSource = null;
    }

    async function addFieldCamera(event) {
      event.preventDefault();
      if (!cameraTargetField?.id || !window.MECMuaAuth?.user) return;
      const submit = document.getElementById('addCameraButton');
      const t = uiTranslations[currentLang].camera;
      try {
        const camera = MECMuaAgriData.validateCamera({
          id: createLocalId('cam'),
          name: document.getElementById('cameraNameInput').value,
          type: document.getElementById('cameraTypeInput').value,
          url: document.getElementById('cameraUrlInput').value
        });
        const savedCameras = getValidFieldCameras(cameraTargetField);
        if (savedCameras.length >= 25) {
          setCameraStatus(t.cameraLimit, true);
          return;
        }
        const cameras = [...savedCameras, camera];
        submit.disabled = true;
        await window.MECMuaAuth.updateFieldCameras(cameraTargetField.id, cameras);
        cameraTargetField.cameras = cameras;
        assignedFields = assignedFields.map(field => field.id === cameraTargetField.id
          ? { ...field, cameras }
          : field);
        adminAssignments = adminAssignments.map(field => field.id === cameraTargetField.id
          ? { ...field, cameras }
          : field);
        document.getElementById('cameraAddForm').reset();
        setCameraStatus(t.cameraAdded);
        renderCameraList(camera.id);
      } catch (error) {
        console.error('Could not save field camera:', error);
        setCameraStatus(`${t.cameraAddError} ${error.message || String(error)}`, true);
      } finally {
        submit.disabled = false;
      }
    }

    function downloadBlob(blob, filename) {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function safeFilePart(value) {
      return String(value || 'field')
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60) || 'field';
    }

    async function downloadCameraFrame() {
      const video = document.getElementById('cameraVideo');
      const image = document.getElementById('cameraMjpeg');
      const source = !video.classList.contains('hidden') ? video : image;
      try {
        const blob = await MECMuaAgriData.createWatermarkedImage(source, {
          fieldName: cameraTargetField?.field_name,
          latitude: Number(cameraTargetField?.latitude),
          longitude: Number(cameraTargetField?.longitude),
          locale: currentLang === 'tr' ? 'tr-TR' : 'en-US'
        });
        downloadBlob(blob, `${safeFilePart(cameraTargetField?.field_name)}-kamera-${Date.now()}.png`);
        setCameraStatus('');
      } catch (error) {
        console.error('Could not export camera frame:', error);
        setCameraStatus(
          error.message.includes('cross-origin')
            ? uiTranslations[currentLang].camera.cameraCanvasBlocked
            : `${uiTranslations[currentLang].camera.cameraLoadError} ${error.message || String(error)}`,
          true
        );
      }
    }

    function stopPhotoCamera() {
      if (photoCameraStream) {
        photoCameraStream.getTracks().forEach(track => track.stop());
        photoCameraStream = null;
      }
      const video = document.getElementById('photoVideo');
      video.pause();
      video.srcObject = null;
      video.classList.add('hidden');
      document.getElementById('capturePhotoButton').disabled = true;
    }

    function clearCapturedPhoto() {
      if (currentWatermarkedPhotoUrl) URL.revokeObjectURL(currentWatermarkedPhotoUrl);
      currentWatermarkedPhotoUrl = null;
      currentWatermarkedPhoto = null;
      photoAiRequestId += 1;
      const preview = document.getElementById('photoPreview');
      preview.removeAttribute('src');
      preview.classList.add('hidden');
      document.getElementById('downloadPhotoButton').disabled = true;
      document.getElementById('savePhotoNoteButton').disabled = true;
      document.getElementById('analyzePhotoButton').disabled = true;
      document.getElementById('analyzePhotoButton').removeAttribute('aria-busy');
      document.getElementById('photoAiResult').classList.add('hidden');
      document.getElementById('photoAiStatus').textContent = '';
    }

    async function startPhotoCamera() {
      const t = uiTranslations[currentLang].camera;
      document.getElementById('photoStatus').textContent = '';
      clearCapturedPhoto();
      if (!navigator.mediaDevices?.getUserMedia) {
        document.getElementById('photoStatus').textContent = t.cameraPermissionError;
        document.getElementById('photoFileInput').click();
        return;
      }
      try {
        stopPhotoCamera();
        if (photoSourceObjectUrl) URL.revokeObjectURL(photoSourceObjectUrl);
        photoSourceObjectUrl = null;
        photoSource = null;
        photoCameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false
        });
        const video = document.getElementById('photoVideo');
        video.srcObject = photoCameraStream;
        video.classList.remove('hidden');
        document.getElementById('photoPreview').classList.add('hidden');
        await video.play();
        photoSource = video;
        document.getElementById('capturePhotoButton').disabled = false;
      } catch (error) {
        console.warn('Could not access device camera:', error);
        stopPhotoCamera();
        document.getElementById('photoStatus').textContent = t.cameraPermissionError;
        document.getElementById('photoFileInput').click();
      }
    }

    function loadPhotoFile(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        document.getElementById('photoStatus').textContent =
          uiTranslations[currentLang].camera.photoError + ' Unsupported file type.';
        return;
      }
      clearCapturedPhoto();
      stopPhotoCamera();
      if (photoSourceObjectUrl) URL.revokeObjectURL(photoSourceObjectUrl);
      photoSourceObjectUrl = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        photoSource = image;
        document.getElementById('photoPreview').classList.add('hidden');
        document.getElementById('capturePhotoButton').disabled = false;
        document.getElementById('photoStatus').textContent = '';
      };
      image.onerror = () => {
        document.getElementById('photoStatus').textContent =
          uiTranslations[currentLang].camera.photoError + ' Could not read selected image.';
      };
      image.src = photoSourceObjectUrl;
      event.target.value = '';
    }

    function setAiStatus(elementId, message, loading = false, isError = false) {
      const status = document.getElementById(elementId);
      status.replaceChildren();
      status.classList.toggle('error', isError);
      if (loading) {
        const spinner = document.createElement('span');
        spinner.className = 'ai-spinner';
        spinner.setAttribute('aria-hidden', 'true');
        status.append(spinner);
      }
      status.append(document.createTextNode(message));
    }

    function formatCurrency(amount) {
      return new Intl.NumberFormat(currentLang === 'tr' ? 'tr-TR' : 'en-US', {
        style: 'currency',
        currency: 'TRY',
        maximumFractionDigits: 2
      }).format(Number(amount) || 0);
    }

    function fieldAreaInDecares() {
      const measurement = activeAssignedField?.geojson_data
        ? parcelMeasurement(activeAssignedField.geojson_data)
        : null;
      const area = measurement?.areaDecares ??
        Number(activeAssignedField?.geojson_data?.properties?.area_decare);
      return Number.isFinite(area) && area > 0 ? area : null;
    }

    const loadedWorkspaceTabs = new Set(['map']);
    const loadingWorkspaceTabs = new Map();

    function loadWorkspaceTabData(name, force = false) {
      const hasSelectedField = Boolean(window.MECMuaAuth?.user && activeAssignedField?.id);
      const loaders = {
        ai: () => Promise.all([
          window.refreshAiUsageSummary?.(),
          window.refreshMonthlyReportHistory?.(),
          hasSelectedField ? refreshDiagnosisTimeline() : Promise.resolve()
        ]),
        telemetry: () => Promise.all([
          hasSelectedField ? refreshTelemetryHistory() : Promise.resolve(),
          hasSelectedField ? refreshFieldAlerts() : Promise.resolve(),
          refreshCarbonEvidence(),
          window.refreshSeasonalForecast?.()
        ]),
        finance: () => hasSelectedField ? refreshFieldFinances() : Promise.resolve(),
        settings: () => window.refreshFieldMembers?.(),
        support: () => window.refreshMecmuaSupportMessages?.()
      };
      const load = loaders[name];
      if (!load || (!force && loadedWorkspaceTabs.has(name))) return Promise.resolve();
      if (loadingWorkspaceTabs.has(name)) return loadingWorkspaceTabs.get(name);

      const request = Promise.resolve()
        .then(load)
        .then(() => loadedWorkspaceTabs.add(name))
        .finally(() => loadingWorkspaceTabs.delete(name));
      loadingWorkspaceTabs.set(name, request);
      return request;
    }

    window.loadWorkspaceTabData = loadWorkspaceTabData;

    async function refreshAdvancedWorkspace() {
      updateOfflineQueueBadge();
      if (!window.MECMuaAuth?.user || !activeAssignedField?.id) {
        fieldFinanceRecords = [];
        fieldDiagnosisRecords = [];
        fieldTelemetryRecords = [];
        fieldAlertRecords = [];
        fieldCarbonEvidenceRecords = [];
        document.getElementById('financeStatus').textContent = currentLang === 'tr'
          ? 'Finans, teşhis ve geçmiş kayıtları için bir tarla seçin.'
          : 'Select a field to view finance, diagnosis and history records.';
        document.getElementById('diagnosisTimelineStatus').textContent = '';
        document.getElementById('telemetryHistoryStatus').textContent = '';
        document.getElementById('fieldAlertList').textContent = currentLang === 'tr'
          ? 'Uyarılar seçili tarla için gösterilir.'
          : 'Alerts are shown for the selected field.';
        window.updateWorkspacePermissions?.();
        document.getElementById('carbonEvidenceStatus').textContent = currentLang === 'tr'
          ? 'Kanıt defteri için bir tarla seçin.'
          : 'Select a field to view the evidence log.';
      }

      window.updateWorkspacePermissions?.();
      const activeTab = document.querySelector('main.main-content')?.dataset.activeTab;
      if (loadedWorkspaceTabs.has(activeTab)) {
        await loadWorkspaceTabData(activeTab, true);
      }
    }

    async function refreshFieldFinances() {
      const status = document.getElementById('financeStatus');
      if (activeAssignedField?.user_id !== window.MECMuaAuth?.user?.id) {
        fieldFinanceRecords = [];
        status.textContent = currentLang === 'tr'
          ? 'Finans kayıtları yalnızca parsel sahibi tarafından görüntülenebilir.'
          : 'Only the field owner can view finance records.';
        return;
      }
      try {
        const entries = await window.MECMuaAuth.listFieldFinances(activeAssignedField.id);
        renderFinanceEntries(entries);
        status.textContent = !navigator.onLine
          ? (currentLang === 'tr' ? 'Çevrimdışı önbellek ve bekleyen kayıtlar gösteriliyor.' : 'Showing cached and queued records.')
          : '';
      } catch (error) {
        console.error('Could not load field finance records:', error);
        status.textContent = error.message || String(error);
      }
    }

    async function refreshCarbonEvidence() {
      const status = document.getElementById('carbonEvidenceStatus');
      const list = document.getElementById('carbonEvidenceList');
      const fieldId = activeAssignedField?.id;
      const userId = window.MECMuaAuth?.user?.id;
      if (!userId || !fieldId) {
        fieldCarbonEvidenceRecords = [];
        list.replaceChildren();
        return;
      }
      try {
        const records = await window.MECMuaAuth.listCarbonEvidence(fieldId);
        if (window.MECMuaAuth.user?.id !== userId || activeAssignedField?.id !== fieldId) return;
        fieldCarbonEvidenceRecords = records;
        list.replaceChildren();
        if (!fieldCarbonEvidenceRecords.length) {
          list.textContent = currentLang === 'tr'
            ? 'Bu parsel için henüz karbon kanıtı kaydı yok.'
            : 'No carbon evidence has been recorded for this field.';
          status.textContent = '';
          return;
        }
        const activityLabels = {
          stubble_retention: currentLang === 'tr' ? 'Anız koruma' : 'Stubble retention',
          minimum_tillage: currentLang === 'tr' ? 'Minimum toprak işleme' : 'Minimum tillage',
          green_manure: currentLang === 'tr' ? 'Yeşil gübreleme' : 'Green manure'
        };
        for (const record of fieldCarbonEvidenceRecords) {
          const item = document.createElement('article');
          item.className = 'telemetry-history-item';
          const heading = document.createElement('strong');
          heading.textContent = `${record.evidence_date} · ${activityLabels[record.activity_type] || record.activity_type}`;
          const source = document.createElement('small');
          source.textContent = record.source === 'satellite'
            ? (currentLang === 'tr' ? 'Uydu ölçümü' : 'Satellite measurement')
            : (currentLang === 'tr' ? 'Model / Tahmin' : 'Model / Forecast');
          const values = document.createElement('p');
          values.textContent = `NDTI ${record.ndti_value ?? '—'} · CRC ${record.crc_value === null ? '—' : `${record.crc_value}%`}`;
          item.append(heading, source, values);
          if (record.evidence_note) {
            const note = document.createElement('p');
            note.textContent = record.evidence_note;
            item.append(note);
          }
          if (record.photo_url) {
            const link = document.createElement('a');
            link.href = record.photo_url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = currentLang === 'tr' ? 'Kanıt fotoğrafını aç' : 'Open evidence photo';
            item.append(link);
          }
          list.append(item);
        }
        status.textContent = '';
      } catch (error) {
        console.error('Could not load carbon evidence:', error);
        status.textContent = error.message || String(error);
      }
    }

    function renderFinanceEntries(entries) {
      fieldFinanceRecords = entries;
      const expense = entries
        .filter(entry => entry.entry_type === 'expense')
        .reduce((sum, entry) => sum + Number(entry.amount), 0);
      const income = entries
        .filter(entry => entry.entry_type === 'income')
        .reduce((sum, entry) => sum + Number(entry.amount), 0);
      const area = fieldAreaInDecares() ||
        entries.reduce((largest, entry) => Math.max(largest, Number(entry.area_dekar) || 0), 0);
      const net = income - expense;
      document.getElementById('financeTotalExpense').textContent = formatCurrency(expense);
      document.getElementById('financeTotalIncome').textContent = formatCurrency(income);
      document.getElementById('financeNetTotal').textContent = formatCurrency(net);
      document.getElementById('financeCostPerDecare').textContent =
        area > 0 ? formatCurrency(expense / area) : '—';
      document.getElementById('financePerDecare').textContent =
        area > 0 ? formatCurrency(net / area) : '—';

      const list = document.getElementById('financeEntryList');
      list.replaceChildren();
      if (!entries.length) {
        list.textContent = currentLang === 'tr' ? 'Bu tarlada finans kaydı yok.' : 'No finance records for this field.';
        return;
      }

      for (const entry of entries) {
        const card = document.createElement('article');
        card.className = 'finance-entry';
        card.dataset.type = entry.entry_type;
        const header = document.createElement('header');
        const category = document.createElement('strong');
        category.textContent = `${entry.category} · ${entry.entry_type === 'income' ? 'Gelir' : 'Gider'}`;
        if (entry.queued) category.textContent += currentLang === 'tr' ? ' · Bekliyor' : ' · Queued';
        const amount = document.createElement('strong');
        amount.textContent = formatCurrency(entry.amount);
        header.append(category, amount);
        const meta = document.createElement('small');
        meta.textContent = `${entry.entry_date} · ${entry.area_dekar} da`;
        card.append(header, meta);
        if (entry.note) {
          const note = document.createElement('p');
          note.textContent = entry.note;
          card.append(note);
        }
        list.append(card);
      }
    }

    async function saveFinanceEntry(event) {
      event.preventDefault();
      const status = document.getElementById('financeStatus');
      const button = document.getElementById('financeSaveButton');
      if (!window.MECMuaAuth?.user || !activeAssignedField?.id) {
        status.textContent = currentLang === 'tr' ? 'Önce bir tarla seçin.' : 'Select a field first.';
        return;
      }
      const area = Number(document.getElementById('financeArea').value);
      const parcelArea = fieldAreaInDecares();
      const entry = {
        field_id: activeAssignedField.id,
        field_name: activeAssignedField.field_name,
        entry_type: document.getElementById('financeEntryType').value,
        category: document.getElementById('financeCategory').value,
        amount: Number(document.getElementById('financeAmount').value),
        area_dekar: area || parcelArea,
        entry_date: document.getElementById('financeDate').value,
        note: document.getElementById('financeNote').value
      };
      button.disabled = true;
      try {
        await window.MECMuaAuth.createFieldFinance(entry);
        event.currentTarget.reset();
        document.getElementById('financeDate').value = new Date().toISOString().slice(0, 10);
        if (parcelArea) document.getElementById('financeArea').value = String(parcelArea);
        status.textContent = navigator.onLine
          ? (currentLang === 'tr' ? 'Finans kaydı eklendi.' : 'Finance entry saved.')
          : (currentLang === 'tr' ? 'Çevrimdışı - Senkronize Edilmeyi Bekliyor' : 'Offline - waiting to sync');
        await refreshFieldFinances();
      } catch (error) {
        console.error('Could not save field finance entry:', error);
        status.textContent = error.message || String(error);
      } finally {
        button.disabled = false;
      }
    }

    async function refreshDiagnosisTimeline() {
      const status = document.getElementById('diagnosisTimelineStatus');
      try {
        const diagnoses = await window.MECMuaAuth.listFieldDiagnoses(activeAssignedField.id);
        renderDiagnosisTimeline(diagnoses);
        status.textContent = !navigator.onLine
          ? (currentLang === 'tr' ? 'Çevrimdışı kayıtlar ve önbellek gösteriliyor.' : 'Showing offline entries and cached records.')
          : '';
      } catch (error) {
        console.error('Could not load field diagnosis timeline:', error);
        status.textContent = error.message || String(error);
      }
    }

    function renderDiagnosisTimeline(diagnoses) {
      fieldDiagnosisRecords = diagnoses;
      const list = document.getElementById('diagnosisTimelineList');
      const comparison = document.getElementById('diagnosisComparison');
      list.replaceChildren();
      comparison.replaceChildren();
      const latest = diagnoses[0];
      const previous = diagnoses[1];
      if (latest) {
        for (const [label, entry] of [
          [currentLang === 'tr' ? 'Önceki Durum' : 'Previous status', previous],
          [currentLang === 'tr' ? 'Bugün / Son Analiz' : 'Today / latest analysis', latest]
        ]) {
          const card = document.createElement('article');
          const title = document.createElement('strong');
          title.textContent = label;
          card.append(title);
          if (entry) {
            const date = document.createElement('small');
            date.textContent = new Date(entry.created_at).toLocaleString();
            const text = document.createElement('p');
            text.textContent = entry.ai_diagnosis;
            card.append(date, text);
            if (entry.image_data_url) {
              const image = document.createElement('img');
              image.src = entry.image_data_url;
              image.alt = currentLang === 'tr' ? 'Teşhis fotoğrafı' : 'Diagnosis photo';
              image.loading = 'lazy';
              card.append(image);
            }
          } else {
            const empty = document.createElement('p');
            empty.textContent = currentLang === 'tr' ? 'Karşılaştırma kaydı yok.' : 'No comparison record.';
            card.append(empty);
          }
          comparison.append(card);
        }
      }

      for (const entry of diagnoses) {
        const card = document.createElement('article');
        card.className = 'diagnosis-entry';
        const header = document.createElement('header');
        const field = document.createElement('strong');
        field.textContent = `${entry.field_name} · ${entry.severity}`;
        if (entry.queued) field.textContent += currentLang === 'tr' ? ' · Senkronizasyon bekliyor' : ' · Awaiting sync';
        const time = document.createElement('time');
        time.dateTime = entry.created_at;
        time.textContent = new Date(entry.created_at).toLocaleString();
        header.append(field, time);
        const body = document.createElement('p');
        body.textContent = entry.analysis_pending
          ? (currentLang === 'tr' ? 'Fotoğraf internet bağlantısı geldiğinde analiz edilecek.' : 'Photo will be analyzed when the connection returns.')
          : entry.ai_diagnosis;
        card.append(header, body);
        if (entry.image_data_url) {
          const image = document.createElement('img');
          image.src = entry.image_data_url;
          image.alt = currentLang === 'tr' ? 'Saha teşhis fotoğrafı' : 'Field diagnosis photo';
          image.loading = 'lazy';
          card.append(image);
        }
        if (entry.notes) {
          const note = document.createElement('small');
          note.textContent = entry.notes;
          card.append(note);
        }
        list.append(card);
      }
      if (!diagnoses.length) {
        list.textContent = currentLang === 'tr' ? 'Henüz teşhis kaydı yok.' : 'No diagnosis records yet.';
      }
    }

    async function imageBlobToDataUrl(blob) {
      const objectUrl = URL.createObjectURL(blob);
      try {
        const image = new Image();
        await new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = () => reject(new Error('Could not decode the diagnosis photo.'));
          image.src = objectUrl;
        });
        let width = image.naturalWidth;
        let height = image.naturalHeight;
        const scale = Math.min(1, 1000 / Math.max(width, height));
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));

        for (let attempt = 0; attempt < 5; attempt += 1) {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext('2d');
          if (!context) throw new Error('Could not prepare the diagnosis photo.');
          context.drawImage(image, 0, 0, width, height);
          const compressed = await new Promise((resolve, reject) => {
            canvas.toBlob(result => result
              ? resolve(result)
              : reject(new Error('Could not compress the diagnosis photo.')), 'image/jpeg', 0.66 - attempt * 0.08);
          });
          if (compressed.size <= 1_500_000) {
            return await new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result);
              reader.onerror = () => reject(reader.error || new Error('Could not read the diagnosis photo.'));
              reader.readAsDataURL(compressed);
            });
          }
          width = Math.max(1, Math.round(width * 0.78));
          height = Math.max(1, Math.round(height * 0.78));
        }
        throw new RangeError('Photo is too large to save to the diagnosis timeline.');
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    }

    function diagnosisSeverity(text) {
      if (/(?:yüksek|acil|high)/i.test(text)) return 'high';
      if (/(?:orta|moderate|medium)/i.test(text)) return 'moderate';
      if (/(?:düşük|low)/i.test(text)) return 'low';
      return 'unknown';
    }

    async function savePhotoDiagnosis(text, photoBlob, analysisPending = false) {
      const field = cameraTargetField || activeAssignedField;
      if (!window.MECMuaAuth?.user || !field) return;
      const imageDataUrl = await imageBlobToDataUrl(photoBlob);
      const diagnosis = await window.MECMuaAuth.createFieldDiagnosis({
        field_id: field.id || null,
        field_name: field.field_name || regionsData[currentRegionKey][currentLang].name,
        image_data_url: imageDataUrl,
        ai_diagnosis: text,
        severity: diagnosisSeverity(text),
        notes: document.getElementById('photoNoteInput').value,
        ai_context: {
          ...buildGeminiFieldContext(),
          region: currentRegionKey,
          regionName: regionsData[currentRegionKey]?.[currentLang]?.name || currentRegionKey
        }
      }, undefined, analysisPending);
      await refreshDiagnosisTimeline();
      return diagnosis;
    }

    async function refreshTelemetryHistory() {
      const status = document.getElementById('telemetryHistoryStatus');
      try {
        const history = await window.MECMuaAuth.listFieldTelemetry(activeAssignedField.id);
        renderTelemetryHistory(history);
        status.textContent = !navigator.onLine
          ? (currentLang === 'tr' ? 'Çevrimdışı önbellek ve bekleyen ölçümler gösteriliyor.' : 'Showing cached and queued readings.')
          : '';
      } catch (error) {
        console.error('Could not load telemetry history:', error);
        status.textContent = error.message || String(error);
      }
    }

    function renderTelemetryHistory(history) {
      fieldTelemetryRecords = history;
      const chart = document.getElementById('telemetryHistoryChart');
      const list = document.getElementById('telemetryHistoryList');
      chart.replaceChildren();
      list.replaceChildren();
      const current = history[0] || {};
      const previous = history[1] || {};
      const metrics = [
        { key: 'ndvi', label: 'NDVI', color: '#10b981', unit: '' },
        { key: 'soil_moisture', label: currentLang === 'tr' ? 'Nem' : 'Moisture', color: '#2c91bd', unit: '%' },
        { key: 'temperature', label: currentLang === 'tr' ? 'Sıcaklık' : 'Temperature', color: '#d4af37', unit: '°C' },
        { key: 'wind_speed', label: currentLang === 'tr' ? 'Rüzgâr' : 'Wind', color: '#688bd1', unit: 'km/h' }
      ];

      for (const metric of metrics) {
        const numericValue = value => value === null || value === undefined || value === ''
          ? Number.NaN
          : Number(value);
        const currentValue = numericValue(current[metric.key]);
        const previousValue = numericValue(previous[metric.key]);
        const valid = Number.isFinite(currentValue) || Number.isFinite(previousValue);
        const scale = Math.max(1, Math.abs(currentValue) || 0, Math.abs(previousValue) || 0);
        const figure = document.createElement('figure');
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 120 90');
        svg.setAttribute('aria-hidden', 'true');
        const baseline = document.createElementNS(svg.namespaceURI, 'line');
        baseline.setAttribute('x1', '8');
        baseline.setAttribute('x2', '112');
        baseline.setAttribute('y1', '78');
        baseline.setAttribute('y2', '78');
        baseline.setAttribute('stroke', '#b6ab98');
        svg.append(baseline);
        for (const [index, value] of [previousValue, currentValue].entries()) {
          if (!Number.isFinite(value)) continue;
          const bar = document.createElementNS(svg.namespaceURI, 'rect');
          const height = Math.max(5, Math.abs(value / scale) * 58);
          bar.setAttribute('x', index === 0 ? '32' : '68');
          bar.setAttribute('y', String(78 - height));
          bar.setAttribute('width', '20');
          bar.setAttribute('height', String(height));
          bar.setAttribute('rx', '4');
          bar.setAttribute('fill', index === 0 ? '#d4af37' : metric.color);
          svg.append(bar);
        }
        const label = document.createElement('figcaption');
        label.textContent = valid
          ? `${metric.label} · ${Number.isFinite(previousValue) ? previousValue.toFixed(1) : '—'} → ${Number.isFinite(currentValue) ? currentValue.toFixed(1) : '—'}${metric.unit}`
          : `${metric.label} · —`;
        figure.append(svg, label);
        chart.append(figure);
      }

      for (const entry of history.slice(0, 12)) {
        const item = document.createElement('article');
        item.className = 'telemetry-history-item';
        const header = document.createElement('header');
        const date = document.createElement('strong');
        date.textContent = entry.sample_date || new Date(entry.recorded_at).toLocaleDateString();
        const values = document.createElement('small');
        values.textContent = entry.queued
          ? (currentLang === 'tr' ? 'Senkronizasyon bekliyor' : 'Awaiting sync')
          : `${entry.field_name}`;
        header.append(date, values);
        const summary = document.createElement('p');
        summary.textContent = `NDVI ${entry.ndvi ?? '—'} · Nem ${entry.soil_moisture ?? '—'}% · ${entry.temperature ?? '—'}°C · ${entry.wind_speed ?? '—'} km/sa`;
        item.append(header, summary);
        list.append(item);
      }
      if (!history.length) {
        list.textContent = currentLang === 'tr'
          ? 'Ölçümler günlük olarak telemetri güncellendiğinde kaydedilir.'
          : 'Readings are recorded daily when telemetry refreshes.';
      }
    }

    async function refreshFieldAlerts() {
      try {
        const alerts = await window.MECMuaAuth.listFieldAlerts(activeAssignedField.id);
        renderFieldAlertList(alerts);
      } catch (error) {
        console.error('Could not load field alerts:', error);
        document.getElementById('fieldAlertList').textContent = error.message || String(error);
      }
    }

    function renderFieldAlertList(alerts) {
      fieldAlertRecords = alerts;
      const list = document.getElementById('fieldAlertList');
      list.replaceChildren();
      if (!alerts.length) {
        list.textContent = currentLang === 'tr' ? 'Şu anda eşik aşımı bulunmuyor.' : 'No current threshold alerts.';
        return;
      }
      for (const alert of alerts) {
        const item = document.createElement('article');
        item.className = 'field-alert-item';
        item.dataset.severity = alert.severity;
        const title = document.createElement('strong');
        title.textContent = alert.alert_type === 'frost'
          ? (currentLang === 'tr' ? 'Don Tehlikesi' : 'Frost risk')
          : alert.alert_type === 'wind'
            ? (currentLang === 'tr' ? 'Aşırı Rüzgâr / İlaçlama Yapılamaz' : 'High wind / spraying unsafe')
            : (currentLang === 'tr' ? 'Kritik Nem Düşüşü / Sulama Önerisi' : 'Critical soil moisture / irrigation advised');
        if (alert.queued) title.textContent += currentLang === 'tr' ? ' · Senkronizasyon bekliyor' : ' · Awaiting sync';
        const message = document.createElement('p');
        message.textContent = alert.message;
        item.append(title, message);
        list.append(item);
      }
    }

    const sentFieldNotifications = new Set();
    async function recordAndRenderFieldSignals() {
      const readings = [
        Number.isFinite(latestLiveMetrics.temp) && latestLiveMetrics.temp <= 2
          ? {
            alert_type: 'frost',
            severity: latestLiveMetrics.temp <= 0 ? 'critical' : 'warning',
            message: `Sıcaklık ${latestLiveMetrics.temp}°C. Don riskine karşı hassas ürünleri koruyun.`
          }
          : null,
        Number.isFinite(latestLiveMetrics.wind) && latestLiveMetrics.wind >= 20
          ? {
            alert_type: 'wind',
            severity: latestLiveMetrics.wind >= 35 ? 'critical' : 'warning',
            message: `Rüzgâr ${latestLiveMetrics.wind} km/sa. Rüzgâr güvenli seviyeye inene kadar ilaçlama yapmayın.`
          }
          : null,
        Number.isFinite(latestLiveMetrics.moisture) && latestLiveMetrics.moisture <= 25
          ? {
            alert_type: 'moisture',
            severity: latestLiveMetrics.moisture <= 15 ? 'critical' : 'warning',
            message: `Toprak nemi %${latestLiveMetrics.moisture}. Sulama ihtiyacını ve kök bölgesi nemini kontrol edin.`
          }
          : null
      ].filter(Boolean);

      currentLiveFieldAlerts = readings;
      renderFieldAlertList(readings);
      if (!navigator.onLine || !window.MECMuaAuth?.user || !activeAssignedField?.id) return;
      const alertDate = new Date().toISOString().slice(0, 10);
      for (const alert of readings) {
        try {
          await window.MECMuaAuth.createFieldAlert({
            ...alert,
            field_id: activeAssignedField.id,
            alert_date: alertDate
          });
          const notificationKey = `${activeAssignedField.id}:${alert.alert_type}:${alertDate}`;
          if (
            window.Notification?.permission === 'granted' &&
            !sentFieldNotifications.has(notificationKey)
          ) {
            new Notification(alert.alert_type === 'frost' ? 'Don Tehlikesi' : 'MECMua Saha Uyarısı', {
              body: alert.message,
              icon: './icons/icon-192.png'
            });
            sentFieldNotifications.add(notificationKey);
            if (alert.alert_type === 'frost' || alert.alert_type === 'wind') {
              sendTelegramAlertProxy(alert);
            }
          }
        } catch (error) {
          console.error(`Could not persist ${alert.alert_type} field alert:`, error);
        }
      }
    }

    async function requestFieldNotifications() {
      const status = document.getElementById('fieldAlertList');
      if (!('Notification' in window)) {
        status.textContent = currentLang === 'tr'
          ? 'Bu cihaz yerel bildirimleri desteklemiyor.'
          : 'This device does not support local notifications.';
        return;
      }
      try {
        const permission = await Notification.requestPermission();
        status.textContent = permission === 'granted'
          ? (currentLang === 'tr' ? 'Yerel bildirimler etkinleştirildi.' : 'Local notifications enabled.')
          : (currentLang === 'tr' ? 'Bildirim izni verilmedi.' : 'Notification permission was not granted.');
      } catch (error) {
        console.error('Could not request notification permission:', error);
        status.textContent = error.message || String(error);
      }
    }

    function updateOfflineQueueBadge() {
      const banner = document.getElementById('offlineSyncBanner');
      const user = window.MECMuaAuth?.user;
      if (!banner || !user || !window.MECMuaOfflineStore) {
        if (banner) banner.hidden = true;
        return;
      }
      window.MECMuaOfflineStore.listQueue(user.id).then(entries => {
        if (window.MECMuaAuth?.user?.id !== user.id) return;
        const waiting = entries.length;
        banner.hidden = navigator.onLine && waiting === 0;
        banner.textContent = !navigator.onLine
          ? (currentLang === 'tr'
            ? `Çevrimdışı - ${waiting} kayıt senkronizasyon bekliyor`
            : `Offline - ${waiting} item(s) waiting to sync`)
          : (currentLang === 'tr'
            ? `${waiting} kayıt senkronizasyon bekliyor`
            : `${waiting} item(s) waiting to sync`);
      }).catch(error => {
        console.error('Could not read the offline queue status:', error);
        banner.hidden = false;
        banner.textContent = error.message || String(error);
      });
    }

    let offlineSyncInProgress = false;
    async function syncPendingOfflineChanges() {
      const user = window.MECMuaAuth?.user;
      if (!navigator.onLine || !user || offlineSyncInProgress) return;
      offlineSyncInProgress = true;
      try {
        const result = await window.MECMuaAuth.syncOfflineQueue(async entry => {
          const imageResponse = await fetch(entry.payload.image_data_url);
          if (!imageResponse.ok) throw new Error('Could not restore the queued diagnosis photo.');
          const image = await MECMuaAgriData.encodeImageForGemini(await imageResponse.blob());
          const fieldContext = {
            ...(entry.aiContext || buildGeminiFieldContext()),
            fieldName: entry.payload.field_name
          };
          return runGeminiAnalysis({ mode: 'photo', ...image, fieldContext });
        });
        if (result.failures.length) {
          console.warn('Some offline entries remain queued:', result.failures);
        }
        if (result.synced) {
          await Promise.all([
            activeAssignedField?.id ? refreshFieldLogs() : Promise.resolve(),
            activeAssignedField?.id ? refreshAdvancedWorkspace() : Promise.resolve()
          ]);
        }
      } catch (error) {
        console.error('Could not sync offline field data:', error);
      } finally {
        offlineSyncInProgress = false;
        updateOfflineQueueBadge();
        window.refreshAiUsageSummary?.();
      }
    }

    async function submitAiQuestion(event) {
      event.preventDefault();
      const input = document.getElementById('aiQuestionInput');
      const question = input.value.trim();
      const submit = document.getElementById('aiQuestionSubmit');
      const result = document.getElementById('aiQuestionResult');
      if (!question) return;
      submit.disabled = true;
      result.classList.add('hidden');
      setAiStatus('aiQuestionStatus', currentLang === 'tr' ? 'MECMuAİ yanıt hazırlıyor…' : 'MECMuAİ is preparing an answer…', true);
      const fieldContext = {
        ...buildGeminiFieldContext(),
        region: currentRegionKey,
        regionName: regionsData[currentRegionKey]?.[currentLang]?.name || currentRegionKey
      };
      try {
        const answer = await runGeminiAnalysis({ mode: 'question', question, fieldContext });
        document.getElementById('aiQuestionText').textContent = answer;
        result.classList.remove('hidden');
        setAiStatus('aiQuestionStatus', currentLang === 'tr' ? 'Yanıt hazır.' : 'Answer ready.');
        await saveGeminiConversation(question, answer, 'aiQuestionStatus');
        publishDuoSyncEvent('ai-question', {
          text: answer,
          fieldId: activeAssignedField?.id || null,
          regionKey: currentRegionKey,
          coordinates: [...selectedCoordinates]
        });
      } catch (error) {
        console.error('Could not answer MECMuAİ question:', error);
        setAiStatus('aiQuestionStatus', getGeminiErrorMessage(error, uiTranslations[currentLang].ai), false, true);
      } finally {
        submit.disabled = false;
        window.refreshAiUsageSummary?.();
      }
    }

    let activeSpeechRecognition = null;
    function startAiVoiceInput() {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const button = document.getElementById('aiQuestionMic');
      const statusId = 'aiQuestionStatus';
      if (!SpeechRecognition) {
        setAiStatus(statusId, currentLang === 'tr'
          ? 'Bu tarayıcı veya WebView sesli yazmayı desteklemiyor.'
          : 'Speech input is not supported by this browser or WebView.', false, true);
        return;
      }
      if (activeSpeechRecognition) {
        activeSpeechRecognition.stop();
        return;
      }

      const recognition = new SpeechRecognition();
      activeSpeechRecognition = recognition;
      recognition.lang = 'tr-TR';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      button.classList.add('is-listening');
      setAiStatus(statusId, currentLang === 'tr' ? 'Dinleniyor…' : 'Listening…');
      recognition.onresult = event => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (typeof transcript === 'string') {
          document.getElementById('aiQuestionInput').value = transcript.trim();
          setAiStatus(statusId, currentLang === 'tr'
            ? 'Sorunuz yazıldı. Göndermek için MECMuAİ’ye sor düğmesine basın.'
            : 'Question captured. Press Ask MECMuAİ to send it.');
        }
      };
      recognition.onerror = event => {
        const message = event.error === 'not-allowed' || event.error === 'service-not-allowed'
          ? (currentLang === 'tr' ? 'Mikrofon izni verilmedi.' : 'Microphone permission was denied.')
          : `${currentLang === 'tr' ? 'Ses tanıma başarısız:' : 'Speech recognition failed:'} ${event.error}`;
        setAiStatus(statusId, message, false, true);
      };
      recognition.onend = () => {
        activeSpeechRecognition = null;
        button.classList.remove('is-listening');
      };
      try {
        recognition.start();
      } catch (error) {
        activeSpeechRecognition = null;
        button.classList.remove('is-listening');
        console.error('Could not start Turkish speech recognition:', error);
        setAiStatus(statusId, error.message || String(error), false, true);
      }
    }

    function buildGeminiFieldContext() {
      const forecast = latestAgronomyData.forecast;
      const soil = latestAgronomyData.soil;
      const location = regionsData[currentRegionKey]?.[currentLang];
      const profile = location?.soilPhOrganic || '';
      const profilePh = profile.match(/pH\s*([0-9]+(?:[.,][0-9]+)?)/i)?.[1];
      const soilPh = Number.isFinite(soil?.ph)
        ? soil.ph
        : (profilePh ? Number(profilePh.replace(',', '.')) : null);
      const finiteOrNull = value => Number.isFinite(value) ? value : null;

      return {
        fieldName: activeAssignedField?.field_name || location?.name || null,
        region: currentRegionKey,
        regionName: location?.name || currentRegionKey,
        crop: location ? getCurrentCropText(location, currentRegionKey) : null,
        date: new Date().toISOString().slice(0, 10),
        temperatureC: finiteOrNull(latestLiveMetrics.temp ?? forecast?.temperature),
        humidityPercent: finiteOrNull(latestLiveMetrics.humidity ?? forecast?.humidity),
        soilMoisturePercent: finiteOrNull(latestLiveMetrics.moisture ?? forecast?.soilMoisturePercent),
        soilPh: finiteOrNull(soilPh),
        ndvi: finiteOrNull(latestNdvi?.value),
        windSpeedKmh: finiteOrNull(latestLiveMetrics.wind ?? forecast?.windSpeedKmh),
        waterBalanceMm: finiteOrNull(forecast?.waterBalanceMm)
      };
    }

    async function runGeminiAnalysis(payload) {
      const t = uiTranslations[currentLang].ai;
      if (!navigator.onLine) throw new Error(t.offline);
      let session;
      try {
        session = await window.MECMuaAuth?.getSession?.();
      } catch (error) {
        throw new Error(t.sessionError, { cause: error });
      }
      if (!session?.access_token) throw new Error(t.loginRequired);
      return MECMuaAgriData.analyzeWithGemini(session, payload);
    }

    async function saveGeminiConversation(prompt, response, statusId) {
      try {
        await window.MECMuaAuth.createAiChatLog(prompt, response);
      } catch (error) {
        console.error('Could not save Gemini conversation:', error);
        const t = uiTranslations[currentLang].ai;
        const detail = error.message || String(error);
        setAiStatus(statusId, `${t.logSaveWarning} ${detail}`, false, true);
      }
    }

    function getGeminiErrorMessage(error, translations) {
      const message = error instanceof Error ? error.message : String(error || '');
      if (error instanceof TypeError ||
        message === 'Gemini Edge Function configuration is unavailable.' ||
        message === 'Gemini analysis returned an unreadable response.' ||
        message === 'Gemini analysis returned no text.') {
        return translations.networkError;
      }
      return message || translations.networkError;
    }

    async function generateAiReport() {
      const t = uiTranslations[currentLang].ai;
      const requestId = ++aiReportRequestId;
      const button = document.getElementById('aiReportButton');
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      document.getElementById('aiReportResult').classList.add('hidden');
      setAiStatus('aiReportStatus', t.reportLoading, true);

      try {
        const fieldContext = buildGeminiFieldContext();
        const text = await runGeminiAnalysis({
          mode: 'report',
          fieldContext
        });
        if (requestId !== aiReportRequestId) return;
        document.getElementById('aiReportText').textContent = text;
        document.getElementById('aiReportResult').classList.remove('hidden');
        setAiStatus('aiReportStatus', t.reportReady);
        await saveGeminiConversation(JSON.stringify({ mode: 'report', fieldContext }), text, 'aiReportStatus');
        publishDuoSyncEvent('ai-report', {
          text,
          fieldId: activeAssignedField?.id || null,
          regionKey: currentRegionKey,
          coordinates: [...selectedCoordinates],
          customLocation: isCustomLocation
        });
      } catch (error) {
        if (requestId !== aiReportRequestId) return;
        console.error('Could not generate Gemini agronomy review:', error);
        setAiStatus('aiReportStatus', `${t.reportError} ${getGeminiErrorMessage(error, t)}`, false, true);
      } finally {
        if (requestId === aiReportRequestId) {
          button.disabled = false;
          button.removeAttribute('aria-busy');
        }
        window.refreshAiUsageSummary?.();
      }
    }

    async function analyzeFieldPhoto() {
      const t = uiTranslations[currentLang].ai;
      if (!currentWatermarkedPhoto || !cameraTargetField) {
        setAiStatus('photoAiStatus', t.photoUnavailable, false, true);
        return;
      }
      const requestId = ++photoAiRequestId;
      const button = document.getElementById('analyzePhotoButton');
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      document.getElementById('photoAiResult').classList.add('hidden');
      setAiStatus('photoAiStatus', t.photoLoading, true);

      try {
        if (!navigator.onLine) {
          await savePhotoDiagnosis(
            currentLang === 'tr'
              ? 'Çevrimdışı fotoğraf. İnternet bağlantısı geldiğinde MECMuAİ tarafından analiz edilecek.'
              : 'Photo queued offline. MECMuAİ will analyze it when the connection returns.',
            currentWatermarkedPhoto,
            true
          );
          setAiStatus('photoAiStatus', currentLang === 'tr'
            ? 'Fotoğraf çevrimdışı kuyruğa eklendi; bağlantı gelince analiz ve eşitleme yapılacak.'
            : 'Photo added to the offline queue; it will be analyzed and synced when online.');
          return;
        }
        let image;
        try {
          image = await MECMuaAgriData.encodeImageForGemini(currentWatermarkedPhoto);
        } catch (error) {
          throw new Error(t.photoPreparationError, { cause: error });
        }
        const fieldContext = buildGeminiFieldContext();
        const text = await runGeminiAnalysis({
          mode: 'photo',
          ...image,
          fieldContext
        });
        if (requestId !== photoAiRequestId) return;
        document.getElementById('photoAiText').textContent = text;
        document.getElementById('photoAiResult').classList.remove('hidden');
        setAiStatus('photoAiStatus', t.photoReady);
        try {
          await savePhotoDiagnosis(text, currentWatermarkedPhoto);
        } catch (error) {
          console.error('Could not save the photo diagnosis timeline entry:', error);
          setAiStatus('photoAiStatus', `${t.photoReady} ${error.message || String(error)}`, false, true);
        }
        await saveGeminiConversation(JSON.stringify({
          mode: 'photo',
          request: 'Analyze the uploaded field photo',
          fieldContext
        }), text, 'photoAiStatus');
        publishDuoSyncEvent('photo-ai', {
          text,
          fieldId: cameraTargetField?.id || activeAssignedField?.id || null,
          regionKey: currentRegionKey,
          coordinates: [...selectedCoordinates],
          customLocation: isCustomLocation
        });
      } catch (error) {
        if (requestId !== photoAiRequestId) return;
        console.error('Could not analyze field photo with Gemini:', error);
        setAiStatus('photoAiStatus', `${t.photoError} ${getGeminiErrorMessage(error, t)}`, false, true);
      } finally {
        if (requestId === photoAiRequestId) {
          button.disabled = false;
          button.removeAttribute('aria-busy');
        }
        window.refreshAiUsageSummary?.();
      }
    }

    async function captureFieldPhoto() {
      if (!photoSource || !cameraTargetField) return;
      const t = uiTranslations[currentLang].camera;
      clearCapturedPhoto();
      const latitude = Number(cameraTargetField.latitude);
      const longitude = Number(cameraTargetField.longitude);
      try {
        const blob = await MECMuaAgriData.createWatermarkedImage(photoSource, {
          fieldName: cameraTargetField.field_name,
          latitude,
          longitude,
          locale: currentLang === 'tr' ? 'tr-TR' : 'en-US'
        });
        currentWatermarkedPhoto = blob;
        if (currentWatermarkedPhotoUrl) URL.revokeObjectURL(currentWatermarkedPhotoUrl);
        currentWatermarkedPhotoUrl = URL.createObjectURL(blob);
        const preview = document.getElementById('photoPreview');
        preview.src = currentWatermarkedPhotoUrl;
        preview.classList.remove('hidden');
        document.getElementById('downloadPhotoButton').disabled = false;
        document.getElementById('savePhotoNoteButton').disabled = false;
        document.getElementById('analyzePhotoButton').disabled = false;
        document.getElementById('photoStatus').textContent = t.photoReady;
      } catch (error) {
        console.error('Could not create watermarked field photo:', error);
        document.getElementById('photoStatus').textContent =
          `${t.photoError} ${error.message || String(error)}`;
      }
    }

    function downloadFieldPhoto() {
      if (!currentWatermarkedPhoto) return;
      downloadBlob(
        currentWatermarkedPhoto,
        `${safeFilePart(cameraTargetField?.field_name)}-saha-${Date.now()}.png`
      );
    }

    function savePhotoRecord(record) {
      if (!window.indexedDB) {
        return Promise.reject(new Error('This browser does not support local photo storage.'));
      }
      return new Promise((resolve, reject) => {
        const request = indexedDB.open('mecmua-field-media', 1);
        request.onupgradeneeded = () => {
          const database = request.result;
          if (!database.objectStoreNames.contains('photos')) {
            database.createObjectStore('photos', { keyPath: 'id' });
          }
        };
        request.onerror = () => reject(request.error || new Error('Could not open local photo storage.'));
        request.onsuccess = () => {
          const database = request.result;
          const transaction = database.transaction('photos', 'readwrite');
          transaction.objectStore('photos').put(record);
          transaction.oncomplete = () => {
            database.close();
            resolve();
          };
          transaction.onerror = () => {
            const error = transaction.error || new Error('Could not save photo locally.');
            database.close();
            reject(error);
          };
          transaction.onabort = () => {
            const error = transaction.error || new Error('Local photo save was cancelled.');
            database.close();
            reject(error);
          };
        };
      });
    }

    async function saveFieldPhotoNote() {
      if (!currentWatermarkedPhoto || !cameraTargetField?.id) return;
      const button = document.getElementById('savePhotoNoteButton');
      const t = uiTranslations[currentLang].camera;
      button.disabled = true;
      button.textContent = t.saving;
      try {
        const createdAt = new Date().toISOString();
        await savePhotoRecord({
          id: createLocalId('photo'),
          fieldId: cameraTargetField.id,
          fieldName: cameraTargetField.field_name,
          note: document.getElementById('photoNoteInput').value.trim(),
          latitude: Number(cameraTargetField.latitude),
          longitude: Number(cameraTargetField.longitude),
          createdAt,
          image: currentWatermarkedPhoto
        });
        document.getElementById('photoStatus').textContent = t.photoSaved;
      } catch (error) {
        console.error('Could not save photo note locally:', error);
        document.getElementById('photoStatus').textContent =
          `${t.photoError} ${error.message || String(error)}`;
      } finally {
        button.disabled = false;
        button.textContent = t.saveNote;
      }
    }

    function openAuthModal() {
      setAuthMode('signin');
      document.getElementById('authModal').classList.remove('hidden');
      document.getElementById('authEmail').focus();
    }

    function setAuthGateMode(mode, clearMessage = true) {
      const signup = mode === 'signup';
      const loginTab = document.getElementById('authGateLoginTab');
      const signupTab = document.getElementById('authGateSignupTab');
      const username = document.getElementById('authGateUsername');
      const usernameLabel = document.getElementById('authGateUsernameLabel');
      const identifier = document.getElementById('authGateIdentifier');
      const identifierLabel = document.getElementById('authGateIdentifierLabel');
      const password = document.getElementById('authGatePassword');
      const submit = document.getElementById('authGateSubmit');
      const english = document.documentElement.lang === 'en';

      loginTab.textContent = english ? 'Sign in' : 'Giriş Yap';
      signupTab.textContent = english ? 'Create account' : 'Kayıt Ol';
      loginTab.classList.toggle('active', !signup);
      loginTab.setAttribute('aria-selected', String(!signup));
      signupTab.classList.toggle('active', signup);
      signupTab.setAttribute('aria-selected', String(signup));
      username.classList.toggle('hidden', !signup);
      usernameLabel.classList.toggle('hidden', !signup);
      username.required = signup;
      identifier.type = 'email';
      identifier.autocomplete = 'username';
      identifierLabel.textContent = signup
        ? (english ? 'Email' : 'E-posta')
        : (english ? 'Username or email' : 'Kullanıcı adı veya e-posta');
      password.name = signup ? 'new-password' : 'password';
      password.autocomplete = signup ? 'new-password' : 'current-password';
      submit.textContent = signup
        ? (english ? 'Create account' : 'Kayıt Ol')
        : (english ? 'Sign in' : 'Giriş Yap');
      document.getElementById('authGateUsernameLabel').textContent =
        english ? 'Username' : 'Kullanıcı adı';
      document.getElementById('authGateUsername').placeholder =
        english ? 'Choose a username' : 'Bir kullanıcı adı seçin';
      if (clearMessage) {
        const status = document.getElementById('authGateStatus');
        status.textContent = '';
        status.classList.remove('success', 'error');
      }
    }

    async function submitAuthGate(event) {
      event.preventDefault();
      const signup = document.getElementById('authGateSignupTab').getAttribute('aria-selected') === 'true';
      const identifier = document.getElementById('authGateIdentifier').value.trim();
      const username = document.getElementById('authGateUsername').value.trim().toLowerCase();
      const password = document.getElementById('authGatePassword').value;
      const submit = document.getElementById('authGateSubmit');
      const status = document.getElementById('authGateStatus');
      submit.disabled = true;
      status.textContent = '';
      status.classList.remove('success', 'error');

      try {
        if (!identifier || !password || (signup && document.getElementById('authGateIdentifier').validity.typeMismatch)) {
          throw new Error(document.documentElement.lang === 'en'
            ? 'Enter a valid email address and password.'
            : 'Geçerli bir e-posta adresi ve şifre girin.');
        }
        const result = signup
          ? await window.MECMuaAuth.signUp(identifier, password, username)
          : await window.MECMuaAuth.signIn(identifier, password);
        if (signup && !result.session) {
          status.textContent = document.documentElement.lang === 'en'
            ? 'Account created. Check your email to confirm it, then sign in.'
            : 'Hesabınız oluşturuldu. E-postanızı doğruladıktan sonra giriş yapın.';
          status.classList.add('success');
          setAuthGateMode('signin', false);
          return;
        }
        status.textContent = document.documentElement.lang === 'en'
          ? 'Signed in successfully.'
          : 'Başarıyla giriş yapıldı.';
        status.classList.add('success');
      } catch (error) {
        console.error('Authentication failed:', error);
        status.textContent = error.code === 'invalid_credentials'
          ? (document.documentElement.lang === 'en' ? 'Username/email or password is incorrect.' : 'Kullanıcı adı/e-posta veya şifre hatalı.')
          : (error.message || String(error));
        status.classList.add('error');
      } finally {
        submit.disabled = false;
      }
    }

    document.getElementById('authGateLoginTab').addEventListener('click', () => setAuthGateMode('signin'));
    document.getElementById('authGateSignupTab').addEventListener('click', () => setAuthGateMode('signup'));
    document.getElementById('authGateForm').addEventListener('submit', submitAuthGate);
    setAuthGateMode('signin', false);

    function closeAuthModal() {
      document.getElementById('authModal').classList.add('hidden');
    }

    function handleAuthBackdrop(event) {
      if (event.target.id === 'authModal') closeAuthModal();
    }

    async function submitAuth(event) {
      event.preventDefault();
      const identifier = document.getElementById('authEmail').value.trim();
      const username = document.getElementById('authUsername').value.trim().toLowerCase();
      const password = document.getElementById('authPassword').value;
      const submitButton = document.getElementById('authSubmitButton');
      submitButton.disabled = true;
      setAuthMessage('authMessage', '');

      try {
        if (!identifier || !password || (authMode === 'signup' && document.getElementById('authEmail').validity.typeMismatch)) {
          throw new Error(currentLang === 'en'
            ? 'Enter a valid email address and password.'
            : 'Geçerli bir e-posta adresi ve şifre girin.');
        }
        const result = authMode === 'signup'
          ? await window.MECMuaAuth.signUp(identifier, password, username)
          : await window.MECMuaAuth.signIn(identifier, password);
        if (authMode === 'signup' && !result.session) {
          setAuthMessage('authMessage', uiTranslations[currentLang].auth.signupSuccess, true);
          return;
        }
        setAuthMessage('authMessage', uiTranslations[currentLang].auth.authSuccess, true);
        closeAuthModal();
      } catch (error) {
        console.error('Authentication failed:', error);
        const message = error.code === 'invalid_credentials'
          ? uiTranslations[currentLang].auth.invalidLogin
          : (error.message || 'Authentication failed.');
        setAuthMessage('authMessage', message);
      } finally {
        submitButton.disabled = false;
      }
    }

    async function signOutUser() {
      try {
        await window.MECMuaAuth.signOut();
      } catch (error) {
        console.error('Sign-out failed:', error);
        document.getElementById('authStatus').textContent =
          error.message || uiTranslations[currentLang].auth.signOutFailed;
      }
    }

    async function loadAssignedField(field, fromDuoSync = false) {
      let latitude = Number(field.latitude);
      let longitude = Number(field.longitude);
      const savedGeojson = normalizeGeojson(field.geojson_data);
      const savedMeasurement = savedGeojson ? parcelMeasurement(savedGeojson) : null;
      if (savedMeasurement) {
        latitude = savedMeasurement.latitude;
        longitude = savedMeasurement.longitude;
      }
      const coordinates = [latitude, longitude];
      if (!coordinates.every(Number.isFinite) || !turkeyBounds.contains(coordinates)) {
        throw new Error(uiTranslations[currentLang].auth.invalidAssignedField);
      }

      const regionKey = nearestRegionKey(latitude, longitude);
      activeAssignedField = { ...field, geojson_data: savedGeojson };
      try {
        localStorage.setItem(`mecmua-active-field:${window.MECMuaAuth.user.id}`, field.id);
      } catch (error) {
        console.warn('Could not persist the last selected field:', error);
      }
      await syncPendingPlantedCrops(activeAssignedField);
      window.dispatchEvent(new CustomEvent('mecmua-field-selected'));
      const refreshPromise = selectLocation(regionKey, coordinates, true, true, true, fromDuoSync);

      if (savedFieldMarker) map.removeLayer(savedFieldMarker);
      savedFieldMarker = L.circleMarker(coordinates, {
        radius: 8,
        color: '#FFFFFF',
        weight: 2,
        fillColor: '#B87333',
        fillOpacity: 1
      }).addTo(map);
      const popupContent = document.createElement('span');
      popupContent.textContent = field.field_name;
      savedFieldMarker.bindPopup(popupContent);

      document.getElementById('assignedFieldsMenu').classList.add('hidden');
      document.getElementById('assignedFieldsButton').setAttribute('aria-expanded', 'false');
      updateCameraTrigger();
      renderRegionUI(regionKey);
      renderLiveDiagnostics();
      renderDataPanels();
      return refreshPromise;
    }

    function updateAuthGateAccess(user) {
      const signedIn = Boolean(user);
      document.body.classList.remove('auth-pending');
      document.body.classList.toggle('auth-locked', !signedIn);
      const gate = document.getElementById('authGate');
      gate.hidden = signedIn || !window.mecmuaSplashElapsed;
      if (signedIn) {
        document.getElementById('authGateStatus').textContent = '';
        window.requestAnimationFrame(() => map.invalidateSize({ pan: false }));
      }
      window.completeMecmuaSplash?.();
    }

    let authStateRequestId = 0;
    let initialRegionLoaded = false;
    async function handleAuthStateChange(user) {
      const requestId = ++authStateRequestId;
      document.getElementById('plantedCropsEditor').classList.add('hidden');
      setPlantedCropsStatus('');
      updateAuthGateAccess(user);
      connectDuoSync(user);
      const userId = user?.id || null;
      if (user && activeAssignedField && activeAssignedField.user_id !== userId) {
        selectLocation('icanadolu', [...regionsData.icanadolu.coords], true, false);
      }
      if (user && !initialRegionLoaded) {
        initialRegionLoaded = true;
        window.requestAnimationFrame(() => {
          if (document.body.classList.contains('auth-locked')) {
            initialRegionLoaded = false;
            return;
          }
          map.invalidateSize({ pan: false });
          changeRegion('icanadolu').catch(error => {
            console.error('Could not initialize the default field region:', error);
          });
        });
      }
      authUserIsAdmin = false;
      assignedFieldsLoaded = false;
      assignedFields = [];
      assignedFieldsError = null;
      assignedFieldsLoading = false;
      adminProfiles = [];
      adminAssignments = [];
      document.getElementById('authStatus').textContent = '';
      updateAuthControls(user);
      renderAssignedFieldsList();

      if (!user) {
        activeAssignedField = null;
        if (savedFieldMarker) {
          map.removeLayer(savedFieldMarker);
          savedFieldMarker = null;
        }
        renderRegionUI(currentRegionKey);
        renderDataPanels();
        updateOfflineQueueBadge();
        return;
      }

      try {
        authUserIsAdmin = await window.MECMuaAuth.isAdmin(user.id);
        if (requestId !== authStateRequestId || window.MECMuaAuth.user?.id !== user.id) return;
        updateAuthControls(user);
        window.refreshMecmuaSupportMessages?.();
        await refreshAssignedFields(user);
        window.dispatchEvent(new CustomEvent('mecmua-field-selected'));
        if (navigator.onLine) syncPendingOfflineChanges();
      } catch (error) {
        if (requestId !== authStateRequestId || window.MECMuaAuth.user?.id !== user.id) return;
        console.error('Could not check the user role:', error);
        document.getElementById('authStatus').textContent = error.message || String(error);
      }
    }

    let authStateRevision = 0;
    window.addEventListener('mecmua-auth-state', event => {
      authStateRevision++;
      handleAuthStateChange(event.detail.user);
    });

    const initialAuthUser = window.MECMuaAuth?.user;
    updateAuthControls(initialAuthUser);
    updateAuthLabels();
    updateAiLabels();
    if (initialAuthUser) updateAuthGateAccess(initialAuthUser);
    const authBootstrapRevision = authStateRevision;
    window.MECMuaAuth?.getSession?.().then(session => {
      if (authStateRevision !== authBootstrapRevision) return;
      handleAuthStateChange(session?.user || null);
    }).catch(error => {
      if (authStateRevision !== authBootstrapRevision) return;
      console.error('Could not restore the Supabase session:', error);
      const status = document.getElementById('authGateStatus');
      status.textContent = error.message || (document.documentElement.lang === 'en'
        ? 'Could not verify your session. Sign in to continue.'
        : 'Oturum doğrulanamadı. Devam etmek için giriş yapın.');
      status.classList.add('error');
      handleAuthStateChange(null);
    });
    function updateOfflineStatus() {
      const banner = document.getElementById('offlineBanner');
      banner.classList.toggle('hidden', navigator.onLine);
      updateDuoSyncBadge();
      if (!document.getElementById('fieldLogModal').classList.contains('hidden')) {
        refreshFieldLogs();
      }
      updateOfflineQueueBadge();
      refreshAdvancedWorkspace();
      if (navigator.onLine) syncPendingOfflineChanges();
    }
    window.addEventListener('online', updateOfflineStatus);
    window.addEventListener('offline', updateOfflineStatus);
    updateOfflineStatus();
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js').catch(error => {
          console.warn('Could not register service worker:', error);
        });
      });
    }
    window.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (!document.getElementById('cameraModal').classList.contains('hidden')) {
        closeCameraModal();
      }
      if (!document.getElementById('fieldLogModal').classList.contains('hidden')) {
        closeFieldLogModal();
      }
      if (!document.getElementById('authModal').classList.contains('hidden')) {
        closeAuthModal();
      }
    });

    function toggleDroneSimulation() {
      const btn = document.getElementById('btnStartDrone');
      const hud = document.getElementById('droneHud');
      const sprayRing = document.getElementById('sprayRing');

      if (!droneMarker || !currentWaypoints.length) {
        document.getElementById('droneAreaStatus').textContent =
          uiTranslations[currentLang].droneRouteUnavailable;
        return;
      }

      if (isDroneFlying) {
        clearInterval(droneInterval);
        isDroneFlying = false;
        btn.classList.remove('is-paused');
        if (sprayRing) sprayRing.classList.add('hidden');
        updateDroneButtonLabel();
        return;
      }

      if (isDroneCompleted) {
        currentStep = 0;
        isDroneCompleted = false;
        btn.classList.remove('is-done');
      }

      isDroneFlying = true;
      hud.classList.remove('hidden');
      if (sprayRing) sprayRing.classList.remove('hidden');
      btn.classList.add('is-paused');
      updateDroneButtonLabel();

      droneInterval = setInterval(() => {
        if (currentStep >= currentWaypoints.length) {
          clearInterval(droneInterval);
          isDroneFlying = false;
          isDroneCompleted = true;
          if (sprayRing) sprayRing.classList.add('hidden');
          btn.classList.remove('is-paused');
          btn.classList.add('is-done');
          updateDroneButtonLabel();
          return;
        }

        droneMarker.setLatLng(currentWaypoints[currentStep]);
        
        const pct = Math.round(((currentStep + 1) / currentWaypoints.length) * 100);
        document.getElementById('droneProgressText').textContent = currentLang === 'tr' ? `%${pct}` : `${pct}%`;
        document.getElementById('droneProgressBar').style.width = `${pct}%`;
        const batVal = Math.max(42, 98 - Math.floor(pct * 0.45));
        document.getElementById('droneBattery').textContent = currentLang === 'tr' ? `%${batVal}` : `${batVal}%`;

        currentStep++;
      }, 90);
    }

    function resetDrone() {
      clearInterval(droneInterval);
      isDroneFlying = false;
      isDroneCompleted = false;
      currentStep = 0;

      const btn = document.getElementById('btnStartDrone');
      const hud = document.getElementById('droneHud');
      const sprayRing = document.getElementById('sprayRing');

      if (hud) hud.classList.add('hidden');
      if (sprayRing) sprayRing.classList.add('hidden');
      if (btn) {
        btn.className = "btn-drone";
        updateDroneButtonLabel();
      }

      if (droneMarker && currentWaypoints.length > 0) {
        droneMarker.setLatLng(currentWaypoints[0]);
      }
      document.getElementById('droneProgressText').textContent = currentLang === 'tr' ? '%0' : '0%';
      document.getElementById('droneProgressBar').style.width = '0%';
    }

    function fitMapToPrintArea() {
      map.invalidateSize(false);
      const boundsLayer = activeAssignedField?.geojson_data && fieldPolygon
        ? fieldPolygon
        : (droneAreaLayer || fieldPolygon);
      if (boundsLayer && map.hasLayer(boundsLayer)) {
        map.fitBounds(boundsLayer.getBounds(), {
          padding: [16, 16],
          animate: false
        });
      }
      map.invalidateSize(false);
    }

    let mapPrintState = null;
    let printWorkspaceState = null;
    let professionalPrintCleanupTimer = null;
    let professionalPrintDataRefreshPending = false;

    function ensureProfessionalPrintReport() {
      let report = document.getElementById('professionalPrintReport');
      if (report) return report;

      report = document.createElement('article');
      report.id = 'professionalPrintReport';
      report.className = 'professional-print-report';
      report.hidden = true;
      report.innerHTML = `
        <header class="print-report-header">
          <div class="print-report-brand">
            <img class="print-report-logo" id="professionalPrintLogo" alt="MECMua">
            <div>
              <p class="print-report-kicker" id="professionalPrintKicker"></p>
              <h1 class="print-report-title" id="professionalPrintTitle"></h1>
            </div>
          </div>
          <time class="print-report-datetime" id="professionalPrintDate"></time>
        </header>
        <section class="print-report-field" id="professionalPrintField" aria-label="Tarla bilgileri"></section>
        <p class="print-report-muted" id="professionalPrintDataStatus"></p>
        <section class="print-report-section">
          <h2 id="professionalPrintKpiHeading"></h2>
          <div class="print-report-kpis" id="professionalPrintKpis"></div>
        </section>
        <section class="print-report-section" id="professionalPrintDerivedSection">
          <h2 id="professionalPrintDerivedHeading"></h2>
          <div class="print-report-derived-layout">
            <article class="print-report-analysis-card">
              <h3 id="professionalPrintHealthHeading"></h3>
              <div class="print-report-score-row">
                <strong class="print-report-score" id="professionalPrintHealthScore"></strong>
                <span class="print-report-risk-level" id="professionalPrintRiskLevel"></span>
              </div>
              <p class="print-report-method-note" id="professionalPrintHealthMethod"></p>
              <div id="professionalPrintHealthComponents"></div>
            </article>
            <article class="print-report-analysis-card">
              <h3 id="professionalPrintOperationsHeading"></h3>
              <p class="print-report-method-note" id="professionalPrintOperationsMethod"></p>
              <div id="professionalPrintOperationsTable"></div>
            </article>
          </div>
          <article class="print-report-analysis-card print-report-break-even">
            <h3 id="professionalPrintBreakEvenHeading"></h3>
            <div id="professionalPrintBreakEvenSummary"></div>
            <div id="professionalPrintCostDistribution"></div>
          </article>
          <article class="print-report-decision">
            <h3 id="professionalPrintDecisionHeading"></h3>
            <p id="professionalPrintDecisionNote"></p>
          </article>
        </section>
        <section class="print-report-section">
          <h2 id="professionalPrintAlertsHeading"></h2>
          <div id="professionalPrintAlerts"></div>
        </section>
        <section class="print-report-section">
          <h2 id="professionalPrintTelemetryHeading"></h2>
          <div class="print-report-chart" id="professionalPrintChart"></div>
          <div id="professionalPrintTelemetryTable"></div>
        </section>
        <section class="print-report-section">
          <h2 id="professionalPrintFinanceHeading"></h2>
          <div id="professionalPrintFinanceSummary"></div>
          <div id="professionalPrintFinanceTable"></div>
        </section>
        <section class="print-report-section">
          <h2 id="professionalPrintCarbonHeading"></h2>
          <div id="professionalPrintCarbonSummary"></div>
        </section>
        <section class="print-report-section">
          <h2 id="professionalPrintAiHeading"></h2>
          <div id="professionalPrintAiResults"></div>
        </section>
        <section class="print-report-section">
          <h2 id="professionalPrintDiagnosisHeading"></h2>
          <div id="professionalPrintDiagnoses"></div>
        </section>
        <footer class="print-report-footer">destekmecmua@gmail.com | MECMua Akıllı Tarım Sistemi</footer>
      `;
      document.body.append(report);
      return report;
    }

    function professionalPrintLabels() {
      return currentLang === 'en'
        ? {
          kicker: 'MECMUA · AGRICULTURAL OPERATIONS',
          title: 'Field & Farm Management Report',
          field: 'Selected field',
          coordinates: 'Coordinates',
          region: 'Region',
          crop: 'Crop',
          area: 'Area',
          kpis: 'Executive Summary',
          ndvi: 'NDVI',
          moisture: 'Soil moisture',
          temperature: 'Temperature',
          wind: 'Wind speed',
          derived: 'Derived field analysis',
          health: 'Field health & risk score',
          healthScore: 'Health index',
          riskLow: 'Low risk',
          riskModerate: 'Moderate risk',
          riskHigh: 'High risk',
          riskInsufficient: 'Insufficient data',
          healthMethod: 'Weighted score: NDVI 35%, soil moisture 30%, temperature 20%, wind 15%. NDVI is mapped from 0–1; 30% moisture and 15–25°C are reference optima; wind scores decline above 10 km/h. Missing inputs are excluded and remaining weights are normalized; at least two inputs are required.',
          component: 'Component',
          weight: 'Weight',
          score: 'Score',
          operations: '7-day operational calendar',
          operationsMethod: 'Only the current measurement is available. Day one uses the observed wind and moisture; later days are reserved for remeasurement and are not a weather forecast.',
          operationDate: 'Date',
          sprayWindow: 'Spraying window',
          irrigationNeed: 'Estimated irrigation (L/decare)',
          operationNote: 'Operational note',
          suitableCandidate: 'Suitable candidate',
          notSuitable: 'Not suitable',
          remeasure: 'Remeasure before operation',
          remeasureWind: 'Wind reading needed',
          remeasureMoisture: 'Moisture reading needed',
          noForecast: 'No forecast available',
          todayObserved: 'Current measurement; verify in field before treatment.',
          litersPerDecare: 'L/decare',
          noMoistureEstimate: 'Cannot calculate without soil moisture.',
          moistureFormula: 'Water estimate uses a 25% reference for the 0–7 cm sensor layer (700 L/decare per moisture percentage point). It is an indicative calculation, not an irrigation prescription.',
          breakEven: 'Break-even & cost distribution',
          breakEvenRevenue: 'Break-even revenue / decare',
          currentIncome: 'Recorded income / decare',
          revenueGap: 'Remaining break-even gap / decare',
          topCost: 'Largest expense category',
          costCategory: 'Expense category',
          costAmount: 'Expense amount',
          share: 'Share',
          noCostDistribution: 'Expense records and field area are required for per-decare break-even analysis.',
          noExpenseBreakdown: 'No expense categories are available for distribution analysis.',
          decision: 'Management decision note',
          noDecisionData: 'Available measurements or financial records are insufficient for a complete management assessment.',
          alerts: 'Active alerts & risk assessment',
          noAlerts: 'No active critical alerts.',
          alert: 'Alert',
          severity: 'Severity',
          detail: 'Details',
          telemetry: 'Telemetry & historical comparison',
          metric: 'Metric',
          current: 'Current',
          previous: 'Previous record',
          difference: 'Change',
          finance: 'Finance & cost summary',
          totalExpense: 'Total expenses',
          totalIncome: 'Total income',
          net: 'Net profit/loss',
          costPerDecare: 'Cost per decare',
          recentEntries: 'Recent entries',
          date: 'Date',
          type: 'Type',
          category: 'Category',
          amount: 'Amount (TRY)',
          note: 'Note',
          noFinance: 'No finance records for this field.',
          ai: 'MECMuAİ analysis & recommendations',
          noAi: 'No recent AI analysis is available.',
          diagnosis: 'Diagnosis history',
          urgency: 'Severity',
          summary: 'Summary',
          noDiagnosis: 'No diagnosis records for this field.',
          noField: 'No assigned field selected',
          noValue: '—',
          unavailable: 'Unavailable',
          pending: 'Awaiting sync',
          dateLabel: 'Report generated'
        }
        : {
          kicker: 'MECMUA · TARIMSAL SAHA YÖNETİMİ',
          title: 'Saha & Tarla Yönetim Raporu',
          field: 'Seçili tarla',
          coordinates: 'Koordinatlar',
          region: 'Bölge',
          crop: 'Ürün',
          area: 'Alan',
          kpis: 'Yönetici Özeti',
          ndvi: 'NDVI',
          moisture: 'Toprak nemi',
          temperature: 'Sıcaklık',
          wind: 'Rüzgâr hızı',
          derived: 'Türetilmiş saha analizi',
          health: 'Tarla sağlık ve risk skoru',
          healthScore: 'Sağlık endeksi',
          riskLow: 'Düşük risk',
          riskModerate: 'Orta risk',
          riskHigh: 'Yüksek risk',
          riskInsufficient: 'Yetersiz veri',
          healthMethod: 'Ağırlıklı skor: NDVI %35, toprak nemi %30, sıcaklık %20, rüzgâr %15. NDVI 0–1 aralığından puanlanır; %30 nem ve 15–25°C referans optimumdur; 10 km/sa üzeri rüzgâr puanı düşürür. Eksik girdiler dışlanıp kalan ağırlıklar normalize edilir; en az iki girdi gerekir.',
          component: 'Bileşen',
          weight: 'Ağırlık',
          score: 'Puan',
          operations: '7 günlük operasyonel takvim',
          operationsMethod: 'Yalnızca güncel ölçüm mevcut. İlk gün gözlenen rüzgâr ve nemi kullanır; sonraki günler yeniden ölçüm içindir, hava tahmini değildir.',
          operationDate: 'Tarih',
          sprayWindow: 'İlaçlama penceresi',
          irrigationNeed: 'Tahmini sulama (L/dekar)',
          operationNote: 'Operasyon notu',
          suitableCandidate: 'Uygunluk adayı',
          notSuitable: 'Uygun değil',
          remeasure: 'Operasyon öncesi yeniden ölçün',
          remeasureWind: 'Rüzgârı yeniden ölçün',
          remeasureMoisture: 'Nemi yeniden ölçün',
          noForecast: 'Hava tahmini mevcut değil',
          todayObserved: 'Güncel ölçüm; uygulama öncesi sahada doğrulayın.',
          litersPerDecare: 'L/dekar',
          noMoistureEstimate: 'Toprak nemi olmadan hesaplanamaz.',
          moistureFormula: 'Su hesabı, 0–7 cm sensör katmanı için %25 referans nem (nem puanı başına 700 L/dekar) varsayar. Gösterge niteliğindedir; sulama reçetesi değildir.',
          breakEven: 'Başabaş ve maliyet dağılımı',
          breakEvenRevenue: 'Başabaş geliri / dekar',
          currentIncome: 'Kayıtlı gelir / dekar',
          revenueGap: 'Kalan başabaş farkı / dekar',
          topCost: 'En yüksek gider kalemi',
          costCategory: 'Gider kategorisi',
          costAmount: 'Gider tutarı',
          share: 'Pay',
          noCostDistribution: 'Dekar başı başabaş hesabı için gider kaydı ve tarla alanı gerekir.',
          noExpenseBreakdown: 'Maliyet dağılımı için gider kategorisi bulunmuyor.',
          decision: 'Yönetici karar notu',
          noDecisionData: 'Mevcut ölçüm veya finans kayıtları kapsamlı bir yönetici değerlendirmesi için yetersiz.',
          alerts: 'Aktif saha uyarıları ve risk değerlendirmesi',
          noAlerts: 'Aktif kritik uyarı bulunmuyor.',
          alert: 'Uyarı',
          severity: 'Aciliyet',
          detail: 'Açıklama',
          telemetry: 'Telemetri ve geçmiş karşılaştırma özeti',
          metric: 'Gösterge',
          current: 'Güncel',
          previous: 'Önceki kayıt',
          difference: 'Değişim',
          finance: 'Finans ve maliyet özeti',
          totalExpense: 'Toplam gider',
          totalIncome: 'Toplam gelir',
          net: 'Net kâr/zarar',
          costPerDecare: 'Dekar başına maliyet',
          recentEntries: 'Son kayıtlar',
          date: 'Tarih',
          type: 'Tür',
          category: 'Kategori',
          amount: 'Tutar (TL)',
          note: 'Not',
          noFinance: 'Bu tarlada finans kaydı bulunmuyor.',
          ai: 'MECMuAİ analizi ve önerileri',
          noAi: 'Yakın tarihli bir yapay zekâ analizi bulunmuyor.',
          diagnosis: 'Teşhis geçmişi',
          urgency: 'Aciliyet',
          summary: 'Özet',
          noDiagnosis: 'Bu tarlada teşhis kaydı bulunmuyor.',
          noField: 'Atanmış bir tarla seçilmedi',
          noValue: '—',
          unavailable: 'Veri alınamadı',
          pending: 'Senkronizasyon bekliyor',
          dateLabel: 'Rapor oluşturma zamanı'
        };
    }

    function appendPrintFieldItem(container, label, value) {
      const item = document.createElement('div');
      item.className = 'print-report-field-item';
      const key = document.createElement('span');
      key.textContent = label;
      const content = document.createElement('strong');
      content.textContent = value || professionalPrintLabels().noValue;
      item.append(key, content);
      container.append(item);
    }

    function appendPrintKpi(container, label, value) {
      const card = document.createElement('article');
      card.className = 'print-report-kpi';
      const title = document.createElement('span');
      title.textContent = label;
      const content = document.createElement('strong');
      content.textContent = value;
      card.append(title, content);
      container.append(card);
    }

    function createPrintTable(headers, rows, emptyText) {
      if (!rows.length) {
        const empty = document.createElement('p');
        empty.className = 'print-report-muted';
        empty.textContent = emptyText;
        return empty;
      }
      const table = document.createElement('table');
      const head = document.createElement('thead');
      const headRow = document.createElement('tr');
      for (const headerText of headers) {
        const cell = document.createElement('th');
        cell.scope = 'col';
        cell.textContent = headerText;
        headRow.append(cell);
      }
      head.append(headRow);
      const body = document.createElement('tbody');
      for (const row of rows) {
        const tableRow = document.createElement('tr');
        for (const value of row) {
          const cell = document.createElement('td');
          cell.textContent = value === null || value === undefined || value === ''
            ? professionalPrintLabels().noValue
            : String(value);
          tableRow.append(cell);
        }
        body.append(tableRow);
      }
      table.append(head, body);
      return table;
    }

    function printMetricValue(value, unit = '') {
      return Number.isFinite(value)
        ? `${formatAgriNumber(value, 1)}${unit}`
        : professionalPrintLabels().noValue;
    }

    function printNumericValue(value) {
      if (value === null || value === undefined || value === '') return null;
      const number = Number(value);
      return Number.isFinite(number) ? number : null;
    }

    function calculateProfessionalPrintAnalysis(metrics, financeRecords, area) {
      const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
      const components = [];
      const definitions = [
        {
          key: 'ndvi',
          weight: 35,
          isValid: value => value >= -1 && value <= 1,
          score: value => clamp(value, 0, 1) * 100
        },
        {
          key: 'moisture',
          weight: 30,
          isValid: value => value >= 0 && value <= 100,
          score: value => clamp(100 - Math.abs(value - 30) * 4, 0, 100)
        },
        {
          key: 'temperature',
          weight: 20,
          isValid: value => value >= -50 && value <= 60,
          score: value => clamp(100 - Math.max(15 - value, value - 25, 0) * 5, 0, 100)
        },
        {
          key: 'wind',
          weight: 15,
          isValid: value => value >= 0 && value <= 200,
          score: value => clamp(100 - Math.max(0, value - 10) * 5, 0, 100)
        }
      ];
      for (const definition of definitions) {
        const value = printNumericValue(metrics[definition.key]);
        if (value === null || !definition.isValid(value)) continue;
        components.push({
          key: definition.key,
          weight: definition.weight,
          score: definition.score(value)
        });
      }

      const availableWeight = components.reduce((sum, component) => sum + component.weight, 0);
      const score = components.length >= 2 && availableWeight > 0
        ? Math.round(components.reduce(
          (sum, component) => sum + component.score * component.weight,
          0
        ) / availableWeight)
        : null;
      const risk = score === null
        ? 'insufficient'
        : score >= 75
          ? 'low'
          : score >= 50
            ? 'moderate'
            : 'high';

      const areaFromEntries = financeRecords.reduce(
        (largest, entry) => Math.max(largest, printNumericValue(entry.area_dekar) || 0),
        0
      );
      const areaValue = printNumericValue(area) > 0 ? printNumericValue(area) : areaFromEntries;
      const expenses = financeRecords.filter(entry => entry.entry_type === 'expense');
      const incomes = financeRecords.filter(entry => entry.entry_type === 'income');
      const expenseTotal = expenses.reduce(
        (sum, entry) => sum + Math.max(0, printNumericValue(entry.amount) || 0),
        0
      );
      const incomeTotal = incomes.reduce(
        (sum, entry) => sum + Math.max(0, printNumericValue(entry.amount) || 0),
        0
      );
      const categoryTotals = new Map();
      for (const entry of expenses) {
        const category = String(entry.category || 'diğer');
        categoryTotals.set(
          category,
          (categoryTotals.get(category) || 0) + Math.max(0, printNumericValue(entry.amount) || 0)
        );
      }
      const costCategories = [...categoryTotals.entries()]
        .map(([category, amount]) => ({
          category,
          amount,
          share: expenseTotal > 0 ? amount / expenseTotal * 100 : 0
        }))
        .filter(category => category.amount > 0)
        .sort((left, right) => right.amount - left.amount);

      const moisture = printNumericValue(metrics.moisture);
      const wind = printNumericValue(metrics.wind);
      return {
        score,
        risk,
        components,
        metricCount: components.length,
        wind: wind !== null && wind >= 0 && wind <= 200 ? wind : null,
        irrigationLitersPerDecare: moisture !== null && moisture >= 0 && moisture <= 100
          ? Math.max(0, 25 - moisture) * 700
          : null,
        expenseTotal,
        incomeTotal,
        area: areaValue > 0 ? areaValue : null,
        breakEvenRevenuePerDecare: areaValue > 0 && expenseTotal > 0
          ? expenseTotal / areaValue
          : null,
        currentIncomePerDecare: areaValue > 0 ? incomeTotal / areaValue : null,
        remainingGapPerDecare: areaValue > 0 && expenseTotal > 0
          ? Math.max(0, expenseTotal - incomeTotal) / areaValue
          : null,
        costCategories,
        topCostCategory: costCategories[0] || null
      };
    }

    function printFinanceCategoryName(category) {
      const categories = currentLang === 'en'
        ? {
          'gübre': 'Fertilizer',
          'ilaç': 'Crop protection',
          'mazot': 'Fuel',
          'sulama': 'Irrigation',
          'işçilik': 'Labor',
          'hasat': 'Harvest',
          'diğer': 'Other'
        }
        : {
          'gübre': 'Gübre',
          'ilaç': 'İlaç',
          'mazot': 'Mazot',
          'sulama': 'Sulama',
          'işçilik': 'İşçilik',
          'hasat': 'Hasat',
          'diğer': 'Diğer'
        };
      return categories[category] || category;
    }

    function renderProfessionalPrintAnalysis(report, metrics, financeRecords, area, now) {
      const labels = professionalPrintLabels();
      const analysis = calculateProfessionalPrintAnalysis(metrics, financeRecords, area);
      const locale = currentLang === 'tr' ? 'tr-TR' : 'en-US';
      const riskLabels = {
        low: labels.riskLow,
        moderate: labels.riskModerate,
        high: labels.riskHigh,
        insufficient: labels.riskInsufficient
      };
      report.querySelector('#professionalPrintDerivedHeading').textContent = labels.derived;
      report.querySelector('#professionalPrintHealthHeading').textContent = labels.health;
      report.querySelector('#professionalPrintHealthScore').textContent = analysis.score === null
        ? labels.noValue
        : `${analysis.score}/100`;
      report.querySelector('#professionalPrintRiskLevel').textContent = riskLabels[analysis.risk];
      report.querySelector('#professionalPrintRiskLevel').dataset.risk = analysis.risk;
      report.querySelector('#professionalPrintHealthMethod').textContent =
        `${labels.healthMethod} ${analysis.metricCount}/4.`;

      const componentLabels = {
        ndvi: labels.ndvi,
        moisture: labels.moisture,
        temperature: labels.temperature,
        wind: labels.wind
      };
      report.querySelector('#professionalPrintHealthComponents').replaceChildren(
        createPrintTable(
          [labels.component, labels.weight, labels.score],
          analysis.components.map(component => [
            componentLabels[component.key],
            `${component.weight}%`,
            `${formatAgriNumber(component.score, 0)}/100`
          ]),
          labels.riskInsufficient
        )
      );
      const componentTable = report.querySelector('#professionalPrintHealthComponents table');
      if (componentTable) componentTable.classList.add('print-report-component-table');

      report.querySelector('#professionalPrintOperationsHeading').textContent = labels.operations;
      report.querySelector('#professionalPrintOperationsMethod').textContent =
        `${labels.operationsMethod} ${labels.moistureFormula}`;
      const operationRows = [];
      for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        const operationDate = new Date(now);
        operationDate.setDate(operationDate.getDate() + dayOffset);
        const isCurrentReading = dayOffset === 0;
        const sprayStatus = isCurrentReading
          ? analysis.wind === null
            ? labels.unavailable
            : `${analysis.wind <= 15 ? labels.suitableCandidate : labels.notSuitable} (${formatAgriNumber(analysis.wind, 1)} km/sa)`
          : labels.remeasureWind;
        const irrigation = isCurrentReading
          ? analysis.irrigationLitersPerDecare === null
            ? labels.noMoistureEstimate
            : `${formatAgriNumber(analysis.irrigationLitersPerDecare, 0)} ${labels.litersPerDecare}`
          : labels.remeasureMoisture;
        operationRows.push([
          operationDate.toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short' }),
          sprayStatus,
          irrigation,
          isCurrentReading ? labels.todayObserved : labels.noForecast
        ]);
      }
      report.querySelector('#professionalPrintOperationsTable').replaceChildren(
        createPrintTable(
          [labels.operationDate, labels.sprayWindow, labels.irrigationNeed, labels.operationNote],
          operationRows,
          labels.unavailable
        )
      );

      report.querySelector('#professionalPrintBreakEvenHeading').textContent = labels.breakEven;
      const breakEvenRows = [];
      if (analysis.expenseTotal > 0) {
        breakEvenRows.push([
          labels.breakEvenRevenue,
          analysis.breakEvenRevenuePerDecare === null
            ? labels.noValue
            : formatCurrency(analysis.breakEvenRevenuePerDecare)
        ]);
        if (analysis.area !== null) {
          breakEvenRows.push(
            [labels.currentIncome, formatCurrency(analysis.currentIncomePerDecare)],
            [labels.revenueGap, formatCurrency(analysis.remainingGapPerDecare)]
          );
        }
      } else if (analysis.area !== null && analysis.incomeTotal > 0) {
        breakEvenRows.push([
          labels.currentIncome,
          formatCurrency(analysis.currentIncomePerDecare)
        ]);
      }
      if (analysis.topCostCategory) {
        breakEvenRows.push([
          labels.topCost,
          `${printFinanceCategoryName(analysis.topCostCategory.category)} (${formatAgriNumber(analysis.topCostCategory.share, 1)}%)`
        ]);
      }
      const breakEvenSummary = breakEvenRows.length
        ? createPrintTable([labels.metric, labels.summary], breakEvenRows, labels.noCostDistribution)
        : document.createElement('p');
      if (!breakEvenRows.length) {
        breakEvenSummary.className = 'print-report-muted';
        breakEvenSummary.textContent = labels.noCostDistribution;
      }
      report.querySelector('#professionalPrintBreakEvenSummary').replaceChildren(breakEvenSummary);

      const costRows = analysis.costCategories.map(category => [
        printFinanceCategoryName(category.category),
        formatCurrency(category.amount),
        `${formatAgriNumber(category.share, 1)}%`
      ]);
      const costTable = createPrintTable(
        [labels.costCategory, labels.costAmount, labels.share],
        costRows,
        labels.noExpenseBreakdown
      );
      if (costRows.length) {
        costTable.classList.add('print-report-cost-table');
        for (const [index, row] of Array.from(costTable.querySelectorAll('tbody tr')).entries()) {
          if (index === 0) row.dataset.topCategory = 'true';
        }
      }
      report.querySelector('#professionalPrintCostDistribution').replaceChildren(costTable);

      report.querySelector('#professionalPrintDecisionHeading').textContent = labels.decision;
      const decisionParts = [];
      if (analysis.score === null) {
        decisionParts.push(labels.noDecisionData);
      } else {
        const risk = riskLabels[analysis.risk].toLowerCase();
        decisionParts.push(currentLang === 'tr'
          ? `Mevcut saha girdileriyle sağlık endeksi ${analysis.score}/100, risk seviyesi ${risk} olarak hesaplanmıştır (${analysis.metricCount}/4 bileşen).`
          : `The field health index is ${analysis.score}/100 with ${risk} (${analysis.metricCount}/4 components) based on available field readings.`);
      }
      if (analysis.wind === null) {
        decisionParts.push(currentLang === 'tr'
          ? 'Rüzgâr verisi bulunmadığından ilaçlama penceresi değerlendirilememiştir.'
          : 'The spraying window could not be assessed because wind data is unavailable.');
      } else {
        decisionParts.push(currentLang === 'tr'
          ? `Güncel ${formatAgriNumber(analysis.wind, 1)} km/sa rüzgâr, 15 km/sa referans eşiğine göre ilaçlama için ${analysis.wind <= 15 ? 'uygunluk adayıdır' : 'uygun değildir'}.`
          : `Current wind of ${formatAgriNumber(analysis.wind, 1)} km/h is ${analysis.wind <= 15 ? 'within' : 'above'} the 15 km/h reference threshold for spraying.`);
      }
      if (analysis.irrigationLitersPerDecare === null) {
        decisionParts.push(labels.noMoistureEstimate);
      } else {
        decisionParts.push(currentLang === 'tr'
          ? `Gösterge sulama ihtiyacı ${formatAgriNumber(analysis.irrigationLitersPerDecare, 0)} L/dekar olarak hesaplanmıştır.`
          : `Indicative irrigation need is calculated at ${formatAgriNumber(analysis.irrigationLitersPerDecare, 0)} L/decare.`);
      }
      if (analysis.breakEvenRevenuePerDecare !== null) {
        decisionParts.push(currentLang === 'tr'
          ? `Kayıtlı giderlere göre başabaş geliri ${formatCurrency(analysis.breakEvenRevenuePerDecare)}/dekar; mevcut gelir farkı ${formatCurrency(analysis.remainingGapPerDecare)}/dekar düzeyindedir.`
          : `Recorded costs imply break-even revenue of ${formatCurrency(analysis.breakEvenRevenuePerDecare)}/decare, with a current revenue gap of ${formatCurrency(analysis.remainingGapPerDecare)}/decare.`);
      }
      if (analysis.topCostCategory) {
        decisionParts.push(currentLang === 'tr'
          ? `En yüksek gider payı ${printFinanceCategoryName(analysis.topCostCategory.category)} kalemindedir (%${formatAgriNumber(analysis.topCostCategory.share, 1)}).`
          : `The largest expense share is ${printFinanceCategoryName(analysis.topCostCategory.category)} (${formatAgriNumber(analysis.topCostCategory.share, 1)}%).`);
      }
      decisionParts.push(currentLang === 'tr'
        ? 'Bu değerlendirme mevcut ölçüm ve kayıtlara dayalı karar desteğidir; uygulama öncesi saha koşulları ve ürün etiketi doğrulanmalıdır.'
        : 'This assessment is decision support based on current readings and records; verify field conditions and product labels before acting.');
      report.querySelector('#professionalPrintDecisionNote').textContent = decisionParts.join(' ');
      return analysis;
    }

    function buildPrintTelemetryValues() {
      const forecast = latestAgronomyData.forecast || {};
      const latestHistory = fieldTelemetryRecords[0] || {};
      return [
        {
          key: 'ndvi',
          label: 'NDVI',
          current: printNumericValue(latestNdvi?.value) ?? printNumericValue(latestHistory.ndvi),
          previousKey: 'ndvi',
          unit: ''
        },
        {
          key: 'soil_moisture',
          label: professionalPrintLabels().moisture,
          current: Number.isFinite(latestLiveMetrics.moisture)
            ? latestLiveMetrics.moisture
            : Number.isFinite(forecast.soilMoisturePercent)
              ? forecast.soilMoisturePercent
              : printNumericValue(latestHistory.soil_moisture),
          previousKey: 'soil_moisture',
          unit: '%'
        },
        {
          key: 'temperature',
          label: professionalPrintLabels().temperature,
          current: Number.isFinite(latestLiveMetrics.temp)
            ? latestLiveMetrics.temp
            : Number.isFinite(forecast.temperature)
              ? forecast.temperature
              : printNumericValue(latestHistory.temperature),
          previousKey: 'temperature',
          unit: ' °C'
        },
        {
          key: 'wind_speed',
          label: professionalPrintLabels().wind,
          current: Number.isFinite(latestLiveMetrics.wind)
            ? latestLiveMetrics.wind
            : Number.isFinite(forecast.windSpeedKmh)
              ? forecast.windSpeedKmh
              : printNumericValue(latestHistory.wind_speed),
          previousKey: 'wind_speed',
          unit: ' km/sa'
        }
      ];
    }

    function renderProfessionalPrintChart(container, metrics, previous) {
      container.replaceChildren();
      const ns = 'http://www.w3.org/2000/svg';
      const palette = ['#10b981', '#2782a4', '#d4af37', '#607ea8'];
      metrics.forEach((metric, index) => {
        const prior = printNumericValue(previous?.[metric.previousKey]);
        const current = metric.current;
        const figure = document.createElement('figure');
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 140 76');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', `${metric.label}: ${printMetricValue(current, metric.unit)}; ${professionalPrintLabels().previous}: ${printMetricValue(prior, metric.unit)}`);
        const baseline = document.createElementNS(ns, 'line');
        baseline.setAttribute('x1', '12');
        baseline.setAttribute('x2', '128');
        baseline.setAttribute('y1', '63');
        baseline.setAttribute('y2', '63');
        baseline.setAttribute('stroke', '#a8b2aa');
        svg.append(baseline);
        const maxValue = Math.max(1, Math.abs(current || 0), Math.abs(prior || 0));
        for (const [barIndex, value] of [prior, current].entries()) {
          if (!Number.isFinite(value)) continue;
          const bar = document.createElementNS(ns, 'rect');
          const height = Math.max(4, Math.abs(value / maxValue) * 45);
          bar.setAttribute('x', barIndex === 0 ? '38' : '76');
          bar.setAttribute('y', String(63 - height));
          bar.setAttribute('width', '22');
          bar.setAttribute('height', String(height));
          bar.setAttribute('rx', '2');
          bar.setAttribute('fill', barIndex === 0 ? '#d4af37' : palette[index]);
          svg.append(bar);
        }
        const caption = document.createElement('figcaption');
        caption.textContent = `${metric.label}: ${printMetricValue(current, metric.unit)} / ${printMetricValue(prior, metric.unit)}`;
        figure.append(svg, caption);
        container.append(figure);
      });
    }

    function populateProfessionalPrintReport() {
      const report = ensureProfessionalPrintReport();
      const labels = professionalPrintLabels();
      const locale = currentLang === 'tr' ? 'tr-TR' : 'en-US';
      const now = new Date();
      const logo = document.getElementById('brandLogo');
      const reportLogo = report.querySelector('#professionalPrintLogo');
      if (logo?.src) reportLogo.src = logo.src;
      report.querySelector('#professionalPrintKicker').textContent = labels.kicker;
      report.querySelector('#professionalPrintTitle').textContent = labels.title;
      const date = report.querySelector('#professionalPrintDate');
      date.dateTime = now.toISOString();
      date.textContent = `${labels.dateLabel}: ${now.toLocaleString(locale)}`;

      const region = regionsData[currentRegionKey]?.[currentLang];
      const coordinates = selectedCoordinates.every(Number.isFinite)
        ? `${selectedCoordinates[0].toFixed(5)}, ${selectedCoordinates[1].toFixed(5)}`
        : labels.noValue;
      const area = fieldAreaInDecares();
      const fieldContainer = report.querySelector('#professionalPrintField');
      fieldContainer.replaceChildren();
      appendPrintFieldItem(fieldContainer, labels.field, activeAssignedField?.field_name || labels.noField);
      appendPrintFieldItem(fieldContainer, labels.coordinates, coordinates);
      appendPrintFieldItem(fieldContainer, labels.region, region?.name || currentRegionKey);
      appendPrintFieldItem(fieldContainer, labels.crop, document.getElementById('currentCrop')?.textContent.trim());
      appendPrintFieldItem(fieldContainer, labels.area, area
        ? `${formatAgriNumber(area, 2)} ${currentLang === 'tr' ? 'dekar' : 'decare'}`
        : labels.noValue);

      const dataStatus = report.querySelector('#professionalPrintDataStatus');
      dataStatus.textContent = printDataWarnings.length
        ? `${labels.unavailable}: ${printDataWarnings.join(' · ')}`
        : '';
      report.querySelector('#professionalPrintKpiHeading').textContent = labels.kpis;
      const kpis = report.querySelector('#professionalPrintKpis');
      kpis.replaceChildren();
      const expenseTotal = fieldFinanceRecords
        .filter(entry => entry.entry_type === 'expense')
        .reduce((sum, entry) => sum + Number(entry.amount || 0), 0);
      const incomeTotal = fieldFinanceRecords
        .filter(entry => entry.entry_type === 'income')
        .reduce((sum, entry) => sum + Number(entry.amount || 0), 0);
      const activeAlerts = currentLiveFieldAlerts.length
        ? currentLiveFieldAlerts
        : fieldAlertRecords.filter(alert =>
          !alert.is_read && (!alert.alert_date || alert.alert_date === now.toISOString().slice(0, 10))
        );
      const moisture = Number.isFinite(latestLiveMetrics.moisture)
        ? latestLiveMetrics.moisture
        : Number.isFinite(latestAgronomyData.forecast?.soilMoisturePercent)
          ? latestAgronomyData.forecast.soilMoisturePercent
          : null;
      const temperature = Number.isFinite(latestLiveMetrics.temp)
        ? latestLiveMetrics.temp
        : Number.isFinite(latestAgronomyData.forecast?.temperature)
          ? latestAgronomyData.forecast.temperature
          : null;
      const wind = Number.isFinite(latestLiveMetrics.wind)
        ? latestLiveMetrics.wind
        : Number.isFinite(latestAgronomyData.forecast?.windSpeedKmh)
          ? latestAgronomyData.forecast.windSpeedKmh
          : null;
      appendPrintKpi(kpis, labels.ndvi, printMetricValue(latestNdvi?.value));
      appendPrintKpi(kpis, labels.moisture, printMetricValue(moisture, '%'));
      appendPrintKpi(kpis, labels.temperature, printMetricValue(temperature, ' °C'));
      appendPrintKpi(kpis, labels.wind, printMetricValue(wind, ' km/sa'));
      appendPrintKpi(kpis, labels.alerts, String(activeAlerts.length));
      appendPrintKpi(kpis, labels.net, formatCurrency(incomeTotal - expenseTotal));

      report.querySelector('#professionalPrintAlertsHeading').textContent = labels.alerts;
      const alertRoot = report.querySelector('#professionalPrintAlerts');
      alertRoot.replaceChildren();
      const alertRows = activeAlerts.map(alert => {
        const type = alert.alert_type;
        const title = type === 'frost'
          ? (currentLang === 'tr' ? 'Don tehlikesi' : 'Frost risk')
          : type === 'wind'
            ? (currentLang === 'tr' ? 'Aşırı rüzgâr / ilaçlama riski' : 'High wind / spraying risk')
            : type === 'moisture'
              ? (currentLang === 'tr' ? 'Kritik toprak nemi' : 'Critical soil moisture')
              : alert.title || labels.alert;
        return {
          title,
          severity: alert.severity || (currentLang === 'tr' ? 'Uyarı' : 'Warning'),
          detail: alert.message || ''
        };
      });
      if (alertRows.length) {
        const table = createPrintTable(
          [labels.alert, labels.severity, labels.detail],
          alertRows.map(alert => [alert.title, alert.severity, alert.detail]),
          labels.noAlerts
        );
        for (const [index, row] of Array.from(table.querySelectorAll('tbody tr')).entries()) {
          row.className = 'print-report-risk';
          row.dataset.severity = activeAlerts[index]?.severity || 'warning';
        }
        alertRoot.append(table);
      } else {
        const empty = document.createElement('p');
        empty.className = 'print-report-muted';
        empty.textContent = labels.noAlerts;
        alertRoot.append(empty);
      }

      report.querySelector('#professionalPrintTelemetryHeading').textContent = labels.telemetry;
      const metrics = buildPrintTelemetryValues();
      const today = now.toISOString().slice(0, 10);
      const previous = fieldTelemetryRecords.find(record => record.sample_date && record.sample_date !== today) ||
        fieldTelemetryRecords.find(record => record !== fieldTelemetryRecords[0]) ||
        fieldTelemetryRecords[0] || null;
      renderProfessionalPrintChart(report.querySelector('#professionalPrintChart'), metrics, previous);
      const telemetryRows = metrics.map(metric => {
        const prior = printNumericValue(previous?.[metric.previousKey]);
        const difference = Number.isFinite(metric.current) && Number.isFinite(prior)
          ? printMetricValue(metric.current - prior, metric.unit)
          : labels.noValue;
        return [
          metric.label,
          printMetricValue(metric.current, metric.unit),
          printMetricValue(prior, metric.unit),
          difference
        ];
      });
      report.querySelector('#professionalPrintTelemetryTable').replaceChildren(
        createPrintTable(
          [labels.metric, labels.current, labels.previous, labels.difference],
          telemetryRows,
          labels.unavailable
        )
      );

      report.querySelector('#professionalPrintFinanceHeading').textContent = labels.finance;
      const financeSummary = report.querySelector('#professionalPrintFinanceSummary');
      financeSummary.replaceChildren();
      const areaValue = area || fieldFinanceRecords.reduce(
        (largest, entry) => Math.max(largest, Number(entry.area_dekar) || 0),
        0
      );
      financeSummary.append(createPrintTable(
        [labels.totalExpense, labels.totalIncome, labels.net, labels.costPerDecare],
        [[
          formatCurrency(expenseTotal),
          formatCurrency(incomeTotal),
          formatCurrency(incomeTotal - expenseTotal),
          areaValue > 0 ? formatCurrency(expenseTotal / areaValue) : labels.noValue
        ]],
        labels.noFinance
      ));
      const recentFinance = [...fieldFinanceRecords]
        .sort((left, right) => String(right.entry_date || '').localeCompare(String(left.entry_date || '')))
        .slice(0, 6);
      report.querySelector('#professionalPrintFinanceTable').replaceChildren(
        createPrintTable(
          [labels.date, labels.type, labels.category, labels.amount, labels.note],
          recentFinance.map(entry => [
            entry.entry_date,
            entry.entry_type === 'income' ? labels.totalIncome : labels.totalExpense,
            entry.category,
            formatCurrency(entry.amount),
            entry.note || ''
          ]),
          labels.noFinance
        )
      );
      report.querySelector('#professionalPrintCarbonHeading').textContent = currentLang === 'tr'
        ? 'Karbon tarımı ve kanıt defteri'
        : 'Carbon farming & evidence log';
      const carbonActivityLabels = {
        stubble_retention: currentLang === 'tr' ? 'Anız koruma' : 'Stubble retention',
        minimum_tillage: currentLang === 'tr' ? 'Minimum toprak işleme' : 'Minimum tillage',
        green_manure: currentLang === 'tr' ? 'Yeşil gübreleme' : 'Green manure'
      };
      report.querySelector('#professionalPrintCarbonSummary').replaceChildren(
        createPrintTable(
          [
            labels.date,
            currentLang === 'tr' ? 'Uygulama' : 'Practice',
            'NDTI',
            'CRC',
            currentLang === 'tr' ? 'Kaynak' : 'Source',
            currentLang === 'tr' ? 'Kanıt notu' : 'Evidence note'
          ],
          fieldCarbonEvidenceRecords.slice(0, 12).map(entry => [
            entry.evidence_date,
            carbonActivityLabels[entry.activity_type] || entry.activity_type,
            entry.ndti_value ?? labels.noValue,
            entry.crc_value === null ? labels.noValue : `${entry.crc_value}%`,
            entry.source === 'satellite'
              ? (currentLang === 'tr' ? 'Uydu ölçümü' : 'Satellite measurement')
              : (currentLang === 'tr' ? 'Model / Tahmin' : 'Model / Forecast'),
            entry.evidence_note || ''
          ]),
          currentLang === 'tr' ? 'Karbon kanıtı kaydı bulunmuyor.' : 'No carbon evidence records.'
        )
      );
      const metricValues = Object.fromEntries(metrics.map(metric => [metric.key, metric.current]));
      renderProfessionalPrintAnalysis(report, {
        ndvi: metricValues.ndvi,
        moisture: metricValues.soil_moisture,
        temperature: metricValues.temperature,
        wind: metricValues.wind_speed
      }, fieldFinanceRecords, area, now);

      report.querySelector('#professionalPrintAiHeading').textContent = labels.ai;
      const aiRoot = report.querySelector('#professionalPrintAiResults');
      aiRoot.replaceChildren();
      const aiResults = [
        {
          title: currentLang === 'tr' ? 'Saha ve iklim önerisi' : 'Field and climate recommendation',
          text: document.getElementById('aiReportText')?.textContent.trim()
        },
        {
          title: currentLang === 'tr' ? 'MECMuAİ soru yanıtı' : 'MECMuAİ answer',
          text: document.getElementById('aiQuestionText')?.textContent.trim(),
          question: document.getElementById('aiQuestionInput')?.value.trim()
        },
        {
          title: currentLang === 'tr' ? 'Fotoğraf teşhisi' : 'Photo diagnosis',
          text: document.getElementById('photoAiText')?.textContent.trim()
        },
        {
          title: currentLang === 'tr' ? 'Ayrıntılı aylık rapor' : 'Detailed monthly report',
          text: currentMonthlyAiReport?.report_text ||
            document.getElementById('monthlyReportText')?.textContent.trim()
        }
      ].filter(item => item.text);
      if (aiResults.length) {
        for (const result of aiResults) {
          const item = document.createElement('article');
          item.className = 'print-report-ai';
          const heading = document.createElement('strong');
          heading.textContent = result.title;
          item.append(heading);
          if (result.question) {
            const prompt = document.createElement('p');
            prompt.textContent = `${currentLang === 'tr' ? 'Soru' : 'Question'}: ${result.question}`;
            item.append(prompt);
          }
          const answer = document.createElement('p');
          answer.textContent = result.text;
          item.append(answer);
          aiRoot.append(item);
        }
      } else {
        const empty = document.createElement('p');
        empty.className = 'print-report-muted';
        empty.textContent = labels.noAi;
        aiRoot.append(empty);
      }

      report.querySelector('#professionalPrintDiagnosisHeading').textContent = labels.diagnosis;
      const diagnosisRoot = report.querySelector('#professionalPrintDiagnoses');
      diagnosisRoot.replaceChildren();
      const diagnoses = fieldDiagnosisRecords.slice(0, 6);
      diagnosisRoot.append(createPrintTable(
        [labels.date, labels.urgency, labels.summary],
        diagnoses.map(entry => [
          entry.created_at ? new Date(entry.created_at).toLocaleString(locale) : labels.noValue,
          entry.severity === 'high'
            ? (currentLang === 'tr' ? 'Yüksek' : 'High')
            : entry.severity === 'moderate'
              ? (currentLang === 'tr' ? 'Orta' : 'Moderate')
              : entry.severity === 'low'
                ? (currentLang === 'tr' ? 'Düşük' : 'Low')
                : entry.analysis_pending ? labels.pending : labels.noValue,
          entry.analysis_pending
            ? labels.pending
            : `${entry.field_name ? `${entry.field_name}: ` : ''}${entry.ai_diagnosis || ''}${entry.notes ? ` · ${entry.notes}` : ''}`
        ]),
        labels.noDiagnosis
      ));
      report.hidden = false;
      return report;
    }

    async function refreshProfessionalPrintData() {
      printDataWarnings = [];
      const user = window.MECMuaAuth?.user;
      const field = activeAssignedField;
      if (!user || !field?.id) {
        professionalPrintDataRefreshPending = true;
        return;
      }
      const loaders = [
        ...(field.user_id === user.id
          ? [['finans', () => window.MECMuaAuth.listFieldFinances(field.id), value => { fieldFinanceRecords = value; }]]
          : []),
        ['telemetri', () => window.MECMuaAuth.listFieldTelemetry(field.id), value => { fieldTelemetryRecords = value; }],
        ['uyarılar', () => window.MECMuaAuth.listFieldAlerts(field.id), value => { fieldAlertRecords = value; }],
        ['teşhis geçmişi', () => window.MECMuaAuth.listFieldDiagnoses(field.id), value => { fieldDiagnosisRecords = value; }],
        ['karbon kanıtı', () => window.MECMuaAuth.listCarbonEvidence(field.id), value => { fieldCarbonEvidenceRecords = value; }],
        ...(field.user_id === user.id
          ? [['aylık rapor', () => window.MECMuaAuth.listMonthlyAiReports(field.id, 1), value => { currentMonthlyAiReport = value[0] || null; }]]
          : [])
      ];
      const results = await Promise.allSettled(loaders.map(([, load]) => load()));
      if (window.MECMuaAuth?.user?.id !== user.id || activeAssignedField?.id !== field.id) {
        printDataWarnings = [currentLang === 'tr'
          ? 'Rapor hazırlanırken seçili kullanıcı veya tarla değişti; önbellekteki veriler kullanıldı.'
          : 'The selected user or field changed while preparing the report; cached values were used.'];
        professionalPrintDataRefreshPending = true;
        return;
      }
      results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          loaders[index][2](result.value);
        } else {
          const error = result.reason;
          console.error(`Could not load ${loaders[index][0]} for PDF report:`, error);
          printDataWarnings.push(`${loaders[index][0]}: ${error.message || String(error)}`);
        }
      });
      professionalPrintDataRefreshPending = true;
    }

    function activateProfessionalPrintReport() {
      if (document.body.classList.contains('auth-locked') ||
          document.body.classList.contains('auth-pending')) return false;
      const alreadyActive = document.body.classList.contains('professional-report-active');
      if (!alreadyActive && !professionalPrintDataRefreshPending) printDataWarnings = [];
      professionalPrintDataRefreshPending = false;
      populateProfessionalPrintReport();
      document.body.classList.add('professional-report-active');
      if (professionalPrintCleanupTimer) window.clearTimeout(professionalPrintCleanupTimer);
      return true;
    }

    function restoreProfessionalPrintReport() {
      document.body.classList.remove('professional-report-active');
      const report = document.getElementById('professionalPrintReport');
      if (report) report.hidden = true;
      if (professionalPrintCleanupTimer) {
        window.clearTimeout(professionalPrintCleanupTimer);
        professionalPrintCleanupTimer = null;
      }
      professionalPrintDataRefreshPending = false;
    }

    function showWorkspacePanelsForPrint() {
      if (!printWorkspaceState) {
        printWorkspaceState = Array.from(document.querySelectorAll('[data-workspace-panel]'))
          .map(panel => ({ panel, hidden: panel.hidden }));
      }
      document.body.classList.add('print-report');
      for (const { panel } of printWorkspaceState) {
        panel.hidden = false;
      }
      map.invalidateSize(false);
    }

    function restoreWorkspaceAfterPrint() {
      if (printWorkspaceState) {
        for (const { panel, hidden } of printWorkspaceState) {
          panel.hidden = hidden;
        }
        printWorkspaceState = null;
      }
      document.body.classList.remove('print-report');
    }

    window.addEventListener('beforeprint', () => {
      activateProfessionalPrintReport();
    });
    window.addEventListener('afterprint', () => {
      restoreProfessionalPrintReport();
      clearMapPrintSnapshot();
    });

    function clearMapPrintSnapshot(preserveWorkspace = false) {
      document.body.classList.remove('print-map-snapshot');
      document.getElementById('mapPrintSnapshot').removeAttribute('src');
      if (mapPrintState) {
        const mapElement = map.getContainer();
        const previousState = mapPrintState;
        mapPrintState = null;
        mapElement.style.height = previousState.height;
        mapElement.style.width = previousState.width;
        map.setView(previousState.center, previousState.zoom, { animate: false });
        map.invalidateSize(false);
      }
      if (!preserveWorkspace) restoreWorkspaceAfterPrint();
    }

    function rememberMapPrintState() {
      const mapElement = map.getContainer();
      if (!mapPrintState) {
        mapPrintState = {
          height: mapElement.style.height,
          width: mapElement.style.width,
          center: map.getCenter(),
          zoom: map.getZoom()
        };
      }
    }

    function prepareMapForPrintSnapshot() {
      const mapElement = map.getContainer();
      rememberMapPrintState();
      mapElement.style.height = '260px';
      mapElement.style.width = '100%';
      fitMapToPrintArea();
    }

    function waitForSatelliteTiles(timeoutMs = 1800) {
      if (!satelliteLayer.isLoading()) return Promise.resolve();

      return new Promise(resolve => {
        let timeoutId;
        const finish = () => {
          clearTimeout(timeoutId);
          satelliteLayer.off('load', finish);
          resolve();
        };
        timeoutId = setTimeout(finish, timeoutMs);
        satelliteLayer.once('load', finish);
      });
    }

    async function createMapPrintSnapshot() {
      if (satelliteLayer.isLoading()) {
        throw new Error('Uydu karoları baskı görüntüsü için zamanında yüklenmedi.');
      }

      const mapElement = map.getContainer();
      const mapRect = mapElement.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(mapRect.width * scale);
      canvas.height = Math.ceil(mapRect.height * scale);
      const context = canvas.getContext('2d');
      if (!context || canvas.width === 0 || canvas.height === 0) {
        throw new Error('Harita baskı kanvası oluşturulamadı.');
      }
      context.scale(scale, scale);
      context.save();
      context.beginPath();
      context.rect(0, 0, mapRect.width, mapRect.height);
      context.clip();

      let drawnTiles = 0;
      for (const tile of mapElement.querySelectorAll('.leaflet-tile')) {
        if (!tile.complete || !tile.naturalWidth) continue;
        const rect = tile.getBoundingClientRect();
        if (rect.right <= mapRect.left || rect.left >= mapRect.right ||
            rect.bottom <= mapRect.top || rect.top >= mapRect.bottom) continue;

        let opacity = 1;
        for (let element = tile; element && element !== mapElement; element = element.parentElement) {
          const elementOpacity = Number.parseFloat(getComputedStyle(element).opacity);
          if (Number.isFinite(elementOpacity)) opacity *= elementOpacity;
        }
        if (opacity <= 0) continue;

        context.globalAlpha = opacity;
        context.drawImage(
          tile,
          rect.left - mapRect.left,
          rect.top - mapRect.top,
          rect.width,
          rect.height
        );
        drawnTiles += 1;
      }

      context.globalAlpha = 1;
      for (const overlay of mapElement.querySelectorAll('.leaflet-overlay-pane canvas')) {
        const rect = overlay.getBoundingClientRect();
        if (!rect.width || !rect.height) continue;
        context.globalAlpha = Number.parseFloat(getComputedStyle(overlay).opacity) || 1;
        context.drawImage(
          overlay,
          rect.left - mapRect.left,
          rect.top - mapRect.top,
          rect.width,
          rect.height
        );
      }
      context.restore();

      if (!drawnTiles) {
        throw new Error('Harita görüntüsünde kullanılabilir uydu karosu bulunamadı.');
      }

      const snapshot = document.getElementById('mapPrintSnapshot');
      snapshot.src = canvas.toDataURL('image/png');
      await snapshot.decode();
      document.body.classList.add('print-map-snapshot');
    }

    async function generatePDFReport() {
      await refreshProfessionalPrintData();
      if (!activateProfessionalPrintReport()) return;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      try {
        window.print();
      } catch (error) {
        console.error('Could not open the print dialog:', error);
        restoreProfessionalPrintReport();
        throw error;
      } finally {
        if (document.body.classList.contains('professional-report-active')) {
          professionalPrintCleanupTimer = window.setTimeout(restoreProfessionalPrintReport, 60000);
        }
      }
    }

    updateDroneModelOptions();
    updateDroneModelSpecs();
  