(() => {
  'use strict';

  /* =========================================================================
     DATA: 100% GROUNDED IN NIKHIL RAJPUT'S RESUME
     ========================================================================= */

  const SKILLS = [
    { num: '01', sym: 'Js', name: 'JavaScript (JS)', cat: 'frontend', level: 95, exp: 'Core Language · 3 Years', desc: 'Primary language across frontend UI logic, state management, REST integration, and Node.js server development.', projects: ['Project ERP', 'Al-Futtaim Auto', 'TravelbyBit'] },
    { num: '02', sym: 'Rc', name: 'React.js', cat: 'frontend', level: 95, exp: 'Primary UI Framework · 3 Years', desc: 'Architected interactive ERP dashboards, Material UI admin portals, and scalable e-commerce shopping flows.', projects: ['Project ERP', 'Al-Futtaim Auto', 'TravelbyBit'] },
    { num: '03', sym: 'Nx', name: 'Next.js', cat: 'frontend', level: 90, exp: 'SSR & CMS Frontend', desc: 'Built dynamic role-based content rendering and SEO-ready CMS user interfaces for HowSociable.', projects: ['HowSociable'] },
    { num: '04', sym: 'Rx', name: 'Redux', cat: 'frontend', level: 90, exp: 'State Management', desc: 'Managed complex multi-portal cart, authentication, and catalog state across merged enterprise web apps.', projects: ['Al-Futtaim Auto'] },
    { num: '05', sym: 'Ht', name: 'HTML5', cat: 'frontend', level: 96, exp: 'Semantic Markup · 3 Years', desc: 'Clean, accessible semantic document structures across all web applications and responsive portals.', projects: ['Al-Futtaim Auto', 'TravelbyBit', 'Project ERP'] },
    { num: '06', sym: 'Cs', name: 'CSS3', cat: 'frontend', level: 94, exp: 'Modern Styling & Motion', desc: 'Crafted responsive layouts, cross-browser styling, and custom UI architecture.', projects: ['Al-Futtaim Auto', 'TravelbyBit'] },
    { num: '07', sym: 'Bs', name: 'Bootstrap', cat: 'frontend', level: 90, exp: 'Responsive Grid UI', desc: 'Accelerated responsive admin and storefront interfaces with consistent cross-device components.', projects: ['Al-Futtaim Auto', 'Web Apps'] },
    { num: '08', sym: 'Mu', name: 'Material UI', cat: 'frontend', level: 88, exp: 'Component Systems', desc: 'Implemented enterprise admin dashboard portals and structured UI workflows using Material UI.', projects: ['Al-Futtaim Auto'] },
    { num: '09', sym: 'Jq', name: 'jQuery', cat: 'frontend', level: 82, exp: 'DOM & Legacy Integration', desc: 'Maintained and bridged legacy interactive components during multi-site web consolidations.', projects: ['Enterprise Portals'] },
    { num: '10', sym: 'Ex', name: 'Ext.js', cat: 'frontend', level: 80, exp: 'Enterprise UI Framework', desc: 'Experience working with data-heavy enterprise component views and structured grids.', projects: ['Enterprise Systems'] },

    { num: '11', sym: 'Nd', name: 'Node.js', cat: 'backend', level: 92, exp: 'Server Runtime · 3 Years', desc: 'Built scalable backend services, API orchestration, and database integrations across production apps.', projects: ['Al-Futtaim Auto', 'Project ERP', 'GTP Token'] },
    { num: '12', sym: 'Ns', name: 'NestJS', cat: 'backend', level: 92, exp: 'Modular Backend Architecture', desc: 'Designed structured REST APIs, role-based authorization guards, and TOTP 2FA security flows.', projects: ['Project ERP', 'HowSociable'] },
    { num: '13', sym: 'Ej', name: 'Express.js', cat: 'backend', level: 91, exp: 'API & Token Services', desc: 'Developed backend services for BSC digital asset staking, burning, and regulated utility workflows.', projects: ['GTP Token', 'REST Services'] },
    { num: '14', sym: 'Ra', name: 'RESTful APIs', cat: 'backend', level: 94, exp: 'API Design & Integration', desc: 'Architected authenticated endpoints and integrated frontend React/Next.js apps with backend services.', projects: ['Project ERP', 'HowSociable', 'Al-Futtaim Auto'] },
    { num: '15', sym: '2f', name: '2FA / TOTP', cat: 'backend', level: 88, exp: 'Application Security', desc: 'Implemented Google Authenticator Two-Factor Authentication using Time-based One-Time Password protocols.', projects: ['Project ERP'] },

    { num: '16', sym: 'Mg', name: 'MongoDB', cat: 'database', level: 90, exp: 'NoSQL Document Store', desc: 'Designed flexible schemas for e-commerce catalogs, carts, and full-stack Node.js backends.', projects: ['Al-Futtaim Auto'] },
    { num: '17', sym: 'My', name: 'MySQL', cat: 'database', level: 86, exp: 'Relational Database', desc: 'Structured relational data modeling and transactional queries for enterprise backend modules.', projects: ['Fullstack Apps'] },
    { num: '18', sym: 'Pg', name: 'PostgreSQL', cat: 'database', level: 86, exp: 'Relational SQL Engine', desc: 'Managed relational schemas, role permissions, and structured backend data integrity.', projects: ['Project ERP', 'HowSociable'] },
    { num: '19', sym: 'Pr', name: 'Prisma', cat: 'database', level: 85, exp: 'Type-Safe ORM', desc: 'Streamlined database migrations, type-safe queries, and schema management in Node/Nest backends.', projects: ['Fullstack Systems'] },

    { num: '20', sym: 'Gt', name: 'Git', cat: 'tools', level: 92, exp: 'Version Control', desc: 'Collaborative branching, pull-request workflows, and clean release management across teams.', projects: ['All Projects'] },
    { num: '21', sym: 'Jr', name: 'Jira', cat: 'tools', level: 88, exp: 'Sprint & Issue Tracking', desc: 'Tracked agile sprints, collaborated with designers & engineers, and delivered on sprint milestones.', projects: ['ESP Softtech', 'Startappss'] },
    { num: '22', sym: 'Ag', name: 'Agile Dev', cat: 'tools', level: 90, exp: 'Iterative Delivery', desc: 'Cross-functional collaboration with UI designers, frontend, and backend engineers.', projects: ['Al-Futtaim Auto', 'Project ERP'] },
    { num: '23', sym: 'Cb', name: 'Cross-Browser', cat: 'tools', level: 91, exp: 'Compatibility & QA', desc: 'Optimized enterprise web apps for consistent behavior across major desktop and mobile browsers.', projects: ['Al-Futtaim Auto', 'TravelbyBit'] },
    { num: '24', sym: 'Db', name: 'Debugging', cat: 'tools', level: 92, exp: 'Troubleshooting', desc: 'Decisive root-cause debugging across API bottlenecks, UI state bugs, and auth edge cases.', projects: ['All Projects'] },
    { num: '25', sym: 'Rw', name: 'Responsive UI', cat: 'tools', level: 93, exp: 'Mobile-First Design', desc: 'Built adaptive layouts that scale smoothly from mobile viewports to wide admin dashboards.', projects: ['TravelbyBit', 'HowSociable'] }
  ];

  const PROJECTS = [
    {
      id: 'erp',
      num: '01',
      shortTitle: 'Project ERP',
      category: 'ENTERPRISE ERP · 2FA SECURITY',
      company: 'ESP Softtech Pvt Ltd.',
      title: 'Employee Management System (ERP)',
      image: 'assets/projects/erp.jpg',
      imageAlt: 'Employee Management ERP Dashboard and Two-Factor Authentication Preview',
      imageCaption: 'ERP ATTENDANCE & 2FA TOTP VERIFICATION',
      summary: 'Centralized Employee Management System built for attendance tracking, centralized workforce data management, and strict role-based access control.',
      bullets: [
        'Built responsive React frontend for seamless employee & admin workflows.',
        'Engineered scalable NestJS backend APIs for centralized data & attendance.',
        'Integrated Two-Factor Authentication (2FA) via Google Authenticator using TOTP protocols.'
      ],
      stack: ['React.js', 'NestJS', 'TOTP 2FA', 'Google Authenticator', 'REST APIs']
    },
    {
      id: 'howsociable',
      num: '02',
      shortTitle: 'HowSociable CMS',
      category: 'FULL-STACK CMS · RBAC',
      company: 'ESP Softtech Pvt Ltd.',
      title: 'HowSociable Content Management System',
      image: 'assets/projects/howsociable.jpg',
      imageAlt: 'HowSociable Full-Stack CMS Role-Based Dashboard Preview',
      imageCaption: 'ROLE-BASED CMS & REAL-TIME PUBLISHING',
      summary: 'Full-stack CMS developed with Next.js and NestJS featuring a secure, role-based admin dashboard for creating, updating, publishing, and moderating content.',
      bullets: [
        'Exposed authenticated & authorized REST APIs in NestJS for controlled CMS operations.',
        'Dynamically rendered UI views in Next.js based on authenticated user roles.',
        'Ensured consistent, real-time, and scalable content delivery across the platform.'
      ],
      stack: ['Next.js', 'NestJS', 'Role-Based Auth', 'REST APIs', 'Real-Time CMS']
    },
    {
      id: 'alfuttaim',
      num: '03',
      shortTitle: 'Al-Futtaim Auto',
      category: 'DUBAI E-COMMERCE · 6→1 MERGE',
      company: 'Startappss Pvt Ltd.',
      title: 'Al-Futtaim Auto Unified Platform',
      image: 'assets/projects/alfuttaim.jpg',
      imageAlt: 'Al-Futtaim Auto Dubai Automotive E-Commerce and Admin Showcase',
      imageCaption: 'UNIFIED DUBAI MULTI-VERTICAL PORTAL',
      summary: 'Major Dubai enterprise platform spanning automotive, retail, real estate, and finance—created by merging 6 separate websites into one unified experience.',
      bullets: [
        'Built the Admin dashboard portal and shopping cart flows alongside cross-functional teams.',
        'Implemented Material UI components and React.js API integrations.',
        'Optimized for performance, scalability, and cross-browser compatibility.'
      ],
      stack: ['React.js', 'Redux', 'Material UI', 'Node.js', 'MongoDB', 'HTML/CSS/JS']
    },
    {
      id: 'travelbybit',
      num: '04',
      shortTitle: 'TravelbyBit',
      category: 'CRYPTO TRAVEL BOOKING',
      company: 'Startappss Pvt Ltd.',
      title: 'TravelbyBit Hotels & Flights WebApp',
      image: 'assets/projects/travelbybit.jpg',
      imageAlt: 'TravelbyBit Hotels and Flights Booking with Crypto Payments Preview',
      imageCaption: 'HOTELS, FLIGHTS & CRYPTO CHECKOUT',
      summary: 'Unique hotels and flights booking platform supporting both traditional card payments (Visa, MasterCard, Amex) and major cryptocurrencies to save 1.5% on card fees.',
      bullets: [
        'Delivered frontend booking experiences for hotels and flights.',
        'Supported Bitcoin (BTC), Binance Coin (BNB), Litecoin (LTC), and Tether (USDT) checkout.',
        'Enabled travelers to save 1.5% on credit card processing fees via crypto payments.'
      ],
      stack: ['Frontend', 'React.js', 'Crypto Payments', 'BTC / BNB / LTC / USDT']
    },
    {
      id: 'gtptoken',
      num: '05',
      shortTitle: 'GTP Token',
      category: 'WEB3 BACKEND · EXPRESS.JS',
      company: 'ESP Softtech Pvt Ltd.',
      title: 'GTP Token — BSC Digital Asset',
      image: 'assets/projects/gtptoken.jpg',
      imageAlt: 'GTP Token BSC Digital Asset Staking and Burning Dashboard Preview',
      imageCaption: 'BSC DIGITAL ASSET · STAKING & BURNING',
      summary: 'Backend Express.js engineering for GTP Token, a Binance Smart Chain (BSC) digital asset backed by real-world tech investments with staking, burning, and utility.',
      bullets: [
        'Developed Express.js backend endpoints powering token ecosystem operations.',
        'Supported staking, burning, and utility workflows within a regulated ecosystem.',
        'Designed reliable API handling for digital asset operations.'
      ],
      stack: ['Express.js', 'Node.js', 'BSC Ecosystem', 'Staking & Burning']
    }
  ];

  const TIMELINE = [
    {
      year: '2025',
      pill: '2024–25',
      type: 'EXPERIENCE',
      isWork: true,
      period: 'Dec 2024 – Dec 2025',
      title: 'Associate Software Engineer',
      org: 'ESP Softtech Pvt Ltd.',
      desc: 'Led full-stack delivery across three major products: an Employee Management ERP with React, NestJS & Google Authenticator 2FA (TOTP), the HowSociable Next.js/NestJS role-based CMS, and Express.js backend services for GTP Token.',
      tags: ['React.js', 'Next.js', 'NestJS', 'Express.js', 'TOTP 2FA']
    },
    {
      year: '2024',
      pill: '2023–24',
      type: 'EXPERIENCE',
      isWork: true,
      period: 'Jan 2023 – Sep 2024',
      title: 'Associate Software Engineer',
      org: 'Startappss Pvt Ltd.',
      desc: 'Engineered full-stack & frontend solutions for Dubai enterprise e-commerce Al-Futtaim Auto (merging 6 websites with React, Redux, Material UI, Node.js & MongoDB) and TravelbyBit crypto-enabled hotel & flight booking.',
      tags: ['React.js', 'Redux', 'Material UI', 'Node.js', 'MongoDB']
    },
    {
      year: '2021',
      pill: '2019–21',
      type: 'EDUCATION',
      isWork: false,
      period: '2019 – 2021',
      title: 'Master of Computer Application (MCA)',
      org: 'RGPV, Bhopal',
      desc: 'Completed postgraduate studies in computer applications, strengthening foundations in software engineering, database architecture, algorithms, and web systems.',
      tags: ['MCA', 'Software Engineering', 'Databases', 'Web Systems']
    },
    {
      year: '2018',
      pill: '2015–18',
      type: 'EDUCATION',
      isWork: false,
      period: '2015 – 2018',
      title: 'Bachelor of Computer Application (BCA)',
      org: 'MCRPV, Bhopal',
      desc: 'Built core computer science fundamentals in programming, web technologies, relational databases, and application development.',
      tags: ['BCA', 'Programming', 'Computer Science']
    }
  ];

  const CAPABILITIES = [
    {
      index: '01',
      tag: 'ARCHITECTURE',
      title: 'End-to-End Full Stack Delivery',
      desc: 'Seamless ownership from pixel-accurate React & Next.js interfaces down to modular NestJS & Express.js APIs.',
      foot: 'React · Next.js · NestJS · Node.js'
    },
    {
      index: '02',
      tag: 'SECURITY',
      title: '2FA TOTP & Role-Based Control',
      desc: 'Implemented Google Authenticator TOTP two-factor verification and granular role-based dashboards in production.',
      foot: 'Project ERP · HowSociable CMS'
    },
    {
      index: '03',
      tag: 'SCALE',
      title: 'Multi-Website Consolidation',
      desc: 'Merged 6 separate websites into Al-Futtaim Auto’s unified e-commerce portal across automotive, retail, real estate & finance.',
      foot: 'Redux · Material UI · MongoDB'
    },
    {
      index: '04',
      tag: 'DATA LAYER',
      title: 'SQL, NoSQL & Prisma ORM',
      desc: 'Comfortable designing schemas and high-throughput queries across MongoDB, PostgreSQL, MySQL, and Prisma.',
      foot: 'MongoDB · PostgreSQL · MySQL · Prisma'
    },
    {
      index: '05',
      tag: 'FINTECH & WEB3',
      title: 'Crypto Payments & Token APIs',
      desc: 'Built user flows for BTC, BNB, LTC & USDT checkout (saving 1.5% card fees) and BSC token staking/burning backends.',
      foot: 'TravelbyBit · GTP Token'
    }
  ];

  /* =========================================================================
     DOM REFERENCES
     ========================================================================= */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const scrollProgressBar = $('#scrollProgressBar');
  const cursorGlow = $('#cursorGlow');
  const mobileMenuBtn = $('#mobileMenuBtn');
  const mobileNav = $('#mobileNav');
  const characterFigure = $('#characterFigure');
  const lanyardRig = $('#lanyardRig');
  const idCard = $('#idCard');
  const idCardGlare = $('#idCardGlare');
  const periodicGrid = $('#periodicGrid');
  const projectDeck = $('#projectDeck');
  const timelineCard = $('#timelineCard');
  const timelineGiantYear = $('#timelineGiantYear');
  const timelineYearPills = $('#timelineYearPills');
  const timelineTrackFill = $('#timelineTrackFill');
  const capabilityDeck = $('#capabilityDeck');
  const capCounter = $('#capCounter');
  const resumeModal = $('#resumeModal');
  const toastEl = $('#toast');

  /* =========================================================================
     TOAST HELPER
     ========================================================================= */
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  }

  /* =========================================================================
     HERO CHARACTER PARALLAX & CURSOR GLOW
     ========================================================================= */
  window.addEventListener('mousemove', (e) => {
    if (cursorGlow) {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }
    if (characterFigure && window.scrollY < window.innerHeight) {
      const dx = (e.clientX / window.innerWidth - 0.5) * 14;
      const dy = (e.clientY / window.innerHeight - 0.5) * 8;
      characterFigure.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }
  });

  /* =========================================================================
     SWINGING 3D DEVELOPER ID CARD
     ========================================================================= */
  if (lanyardRig && idCard) {
    lanyardRig.addEventListener('mousemove', (e) => {
      const rect = lanyardRig.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      lanyardRig.style.animation = 'none';
      idCard.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 16}deg) rotateZ(${x * 5}deg)`;
      if (idCardGlare) {
        idCardGlare.style.background = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,255,255,0.52), transparent 60%)`;
      }
    });

    lanyardRig.addEventListener('mouseleave', () => {
      idCard.style.transform = '';
      lanyardRig.style.animation = '';
    });
  }

  /* =========================================================================
     02 SKILLS: PERIODIC TABLE RENDERER & INSPECTOR
     ========================================================================= */
  let activeSkillNum = '02';
  let activeCategory = 'all';

  function updateInspector(skill) {
    activeSkillNum = skill.num;
    $('#inspectorCategory').textContent = skill.cat.toUpperCase();
    $('#inspectorNum').textContent = skill.num;
    $('#inspectorSym').textContent = skill.sym;
    $('#inspectorName').textContent = skill.name;
    $('#inspectorExp').textContent = skill.exp;
    $('#inspectorDesc').textContent = skill.desc;
    $('#inspectorLevelText').textContent = `${skill.level}%`;
    $('#inspectorLevelBar').style.width = `${skill.level}%`;

    const projWrap = $('#inspectorProjects');
    projWrap.innerHTML = skill.projects.map((p) => `<span>${p}</span>`).join('');

    $$('.element-tile', periodicGrid).forEach((tile) => {
      tile.classList.toggle('is-selected', tile.dataset.num === skill.num);
    });
  }

  function renderPeriodicGrid() {
    periodicGrid.innerHTML = '';
    SKILLS.forEach((skill) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'element-tile';
      btn.dataset.num = skill.num;
      btn.dataset.category = skill.cat;
      if (skill.num === activeSkillNum) btn.classList.add('is-selected');
      if (activeCategory !== 'all' && skill.cat !== activeCategory) btn.classList.add('is-dimmed');

      btn.innerHTML = `
        <div class="element-tile__top">
          <span class="element-tile__num">${skill.num}</span>
          <span class="element-tile__dot"></span>
        </div>
        <div class="element-tile__sym">${skill.sym}</div>
        <div class="element-tile__name">${skill.name}</div>
      `;

      btn.addEventListener('mouseenter', () => updateInspector(skill));
      btn.addEventListener('click', () => updateInspector(skill));

      periodicGrid.appendChild(btn);
    });
  }

  $$('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCategory = pill.dataset.filter;
      $$('.filter-pill').forEach((p) => {
        const match = p === pill;
        p.classList.toggle('is-active', match);
        p.setAttribute('aria-selected', String(match));
      });
      const firstMatch = SKILLS.find((s) => activeCategory === 'all' || s.cat === activeCategory);
      if (firstMatch) activeSkillNum = firstMatch.num;
      renderPeriodicGrid();
      if (firstMatch) updateInspector(firstMatch);
    });
  });

  renderPeriodicGrid();
  updateInspector(SKILLS.find((s) => s.num === activeSkillNum));

  /* =========================================================================
     03 WORK: INTERACTIVE PROJECT ACCORDION + IMAGES & LIVE MOCKUPS
     ========================================================================= */
  let expandedProjectId = 'erp';
  let totpInterval = null;

  function buildProjectMockup(project) {
    if (project.id === 'erp') {
      return `
        <div class="project-mockup" data-mockup="erp">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="mockup-label">ERP · GOOGLE AUTHENTICATOR 2FA</span>
          </div>
          <div class="mockup-panel">
            <div class="totp-box">
              <div>
                <span style="font-size:0.68rem;opacity:0.7;display:block;">TOTP VERIFICATION CODE</span>
                <div class="totp-code" id="liveTotpCode">482 915</div>
              </div>
              <button type="button" class="mockup-chip" id="refreshTotpBtn" style="color:#171716;">Regenerate</button>
            </div>
          </div>
        </div>
      `;
    }
    if (project.id === 'howsociable') {
      return `
        <div class="project-mockup" data-mockup="howsociable">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="mockup-label">CMS · ROLE RENDERING PREVIEW</span>
          </div>
          <div class="mockup-panel">
            <div class="mockup-btn-row" id="cmsRoleRow">
              <button type="button" class="mockup-chip is-active" data-cms-role="Admin">Admin</button>
              <button type="button" class="mockup-chip" data-cms-role="Moderator">Moderator</button>
              <button type="button" class="mockup-chip" data-cms-role="Reader">Reader</button>
            </div>
            <div class="mockup-stat" id="cmsRoleState">
              <span>Active Role Capabilities</span>
              <strong>Create · Update · Publish · Moderate</strong>
            </div>
          </div>
        </div>
      `;
    }
    if (project.id === 'alfuttaim') {
      return `
        <div class="project-mockup" data-mockup="alfuttaim">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="mockup-label">DUBAI · 6 WEBSITES UNIFIED</span>
          </div>
          <div class="mockup-panel">
            <div class="mockup-btn-row" id="portalChips">
              <button type="button" class="mockup-chip is-active" data-portal="Automotive">Automotive</button>
              <button type="button" class="mockup-chip" data-portal="Retail">Retail</button>
              <button type="button" class="mockup-chip" data-portal="Real Estate">Real Estate</button>
              <button type="button" class="mockup-chip" data-portal="Finance">Finance</button>
            </div>
            <div class="mockup-stat">
              <span id="portalActiveLabel">Automotive Module</span>
              <strong>Admin Portal + Material UI Cart</strong>
            </div>
          </div>
        </div>
      `;
    }
    if (project.id === 'travelbybit') {
      return `
        <div class="project-mockup" data-mockup="travelbybit">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="mockup-label">CRYPTO TRAVEL · FEE CALCULATOR</span>
          </div>
          <div class="mockup-panel">
            <div class="mockup-btn-row" id="payMethodRow">
              <button type="button" class="mockup-chip is-active" data-pay="crypto">BTC / BNB / LTC / USDT</button>
              <button type="button" class="mockup-chip" data-pay="card">Visa / MasterCard / Amex</button>
            </div>
            <div class="mockup-stat-grid">
              <div class="mockup-stat"><span>$1,000 Booking</span><strong id="payTotalVal">$985.00</strong></div>
              <div class="mockup-stat"><span>Card Fee</span><strong id="payFeeVal" style="color:#166534;">Saved 1.5%</strong></div>
            </div>
          </div>
        </div>
      `;
    }
    return `
      <div class="project-mockup" data-mockup="gtptoken">
        <div class="mockup-chrome">
          <div class="mockup-dots"><span></span><span></span><span></span></div>
          <span class="mockup-label">BSC ASSET · EXPRESS.JS BACKEND</span>
        </div>
        <div class="mockup-panel">
          <div class="mockup-stat-grid">
            <div class="mockup-stat"><span>Network</span><strong>BSC Asset</strong></div>
            <div class="mockup-stat"><span>Core Modules</span><strong>Stake · Burn</strong></div>
          </div>
        </div>
      </div>
    `;
  }

  function wireProjectMockupEvents() {
    clearInterval(totpInterval);
    const totpEl = $('#liveTotpCode');
    const refreshTotp = $('#refreshTotpBtn');
    const genCode = () => {
      const a = String(Math.floor(100 + Math.random() * 900));
      const b = String(Math.floor(100 + Math.random() * 900));
      if (totpEl) totpEl.textContent = `${a} ${b}`;
    };
    if (refreshTotp) {
      refreshTotp.addEventListener('click', (e) => {
        e.stopPropagation();
        genCode();
      });
      totpInterval = setInterval(genCode, 4500);
    }

    $$('#cmsRoleRow .mockup-chip').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        $$('#cmsRoleRow .mockup-chip').forEach((c) => c.classList.remove('is-active'));
        btn.classList.add('is-active');
        const map = {
          Admin: 'Create · Update · Publish · Moderate',
          Moderator: 'Review · Approve · Moderate Content',
          Reader: 'Dynamic Real-Time Content View'
        };
        $('#cmsRoleState strong').textContent = map[btn.dataset.cmsRole];
      });
    });

    $$('#portalChips .mockup-chip').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        $$('#portalChips .mockup-chip').forEach((c) => c.classList.remove('is-active'));
        btn.classList.add('is-active');
        $('#portalActiveLabel').textContent = `${btn.dataset.portal} Module`;
      });
    });

    $$('#payMethodRow .mockup-chip').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        $$('#payMethodRow .mockup-chip').forEach((c) => c.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (btn.dataset.pay === 'crypto') {
          $('#payTotalVal').textContent = '$985.00';
          $('#payFeeVal').textContent = 'Saved 1.5%';
          $('#payFeeVal').style.color = '#166534';
        } else {
          $('#payTotalVal').textContent = '$1,000.00';
          $('#payFeeVal').textContent = '+1.5% Fee';
          $('#payFeeVal').style.color = '#b45309';
        }
      });
    });
  }

  function expandProject(id) {
    expandedProjectId = id;
    $$('.project-card', projectDeck).forEach((card) => {
      card.classList.toggle('is-expanded', card.dataset.projectId === id);
    });
    wireProjectMockupEvents();
  }

  function renderProjectDeck() {
    projectDeck.innerHTML = '';
    PROJECTS.forEach((proj) => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.dataset.projectId = proj.id;
      if (proj.id === expandedProjectId) card.classList.add('is-expanded');

      card.innerHTML = `
        <div class="project-card__strip">
          <span class="project-strip__num">${proj.num}</span>
          <span class="project-strip__title">${proj.shortTitle}</span>
          <span class="project-strip__tag">↗</span>
        </div>
        <div class="project-card__content">
          <div>
            <div class="project-meta-row">
              <span class="project-badge">${proj.num} · ${proj.category}</span>
              <span class="project-company">${proj.company}</span>
            </div>
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-summary">${proj.summary}</p>
            <ul class="project-bullets">
              ${proj.bullets.map((b) => `<li>${b}</li>`).join('')}
            </ul>
            <div class="project-stack">
              ${proj.stack.map((t) => `<span>${t}</span>`).join('')}
            </div>
          </div>
          <div class="project-visual-col">
            <div class="project-cover">
              <img src="${proj.image}" alt="${proj.imageAlt}" loading="lazy" />
              <span class="project-cover__badge">${proj.imageCaption}</span>
            </div>
            ${buildProjectMockup(proj)}
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        if (expandedProjectId !== proj.id) {
          expandProject(proj.id);
        }
      });

      projectDeck.appendChild(card);
    });

    wireProjectMockupEvents();
  }

  renderProjectDeck();

  /* =========================================================================
     04 TIMELINE: EDUCATION & EXPERIENCE
     ========================================================================= */
  let timelineIdx = 0;

  function renderTimeline() {
    const item = TIMELINE[timelineIdx];
    timelineCard.innerHTML = `
      <span class="timeline-card__badge ${item.isWork ? 'is-work' : 'is-edu'}">${item.type} · ${item.period}</span>
      <h3 class="timeline-card__title">${item.title}</h3>
      <p class="timeline-card__org">${item.org}</p>
      <p class="timeline-card__desc">${item.desc}</p>
      <div class="timeline-card__tags">
        ${item.tags.map((t) => `<span>${t}</span>`).join('')}
      </div>
    `;
    timelineGiantYear.textContent = item.year;

    const pct = ((timelineIdx + 1) / TIMELINE.length) * 100;
    timelineTrackFill.style.width = `${pct}%`;

    timelineYearPills.innerHTML = '';
    TIMELINE.forEach((m, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `year-pill ${i === timelineIdx ? 'is-active' : ''}`;
      btn.textContent = m.pill;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(i === timelineIdx));
      btn.addEventListener('click', () => {
        timelineIdx = i;
        renderTimeline();
      });
      timelineYearPills.appendChild(btn);
    });
  }

  $('#timelinePrevBtn').addEventListener('click', () => {
    timelineIdx = (timelineIdx - 1 + TIMELINE.length) % TIMELINE.length;
    renderTimeline();
  });

  $('#timelineNextBtn').addEventListener('click', () => {
    timelineIdx = (timelineIdx + 1) % TIMELINE.length;
    renderTimeline();
  });

  renderTimeline();

  /* =========================================================================
     05 HIGHLIGHTS: STACKED CAPABILITY DECK
     ========================================================================= */
  let capIdx = 0;

  function renderCapabilityDeck() {
    capabilityDeck.innerHTML = '';
    CAPABILITIES.forEach((cap, i) => {
      const offset = (i - capIdx + CAPABILITIES.length) % CAPABILITIES.length;
      const card = document.createElement('article');
      card.className = 'cap-card';
      if (offset === 0) card.classList.add('is-front');
      else card.classList.add(`is-pos-${Math.min(offset, 4)}`);

      card.innerHTML = `
        <div class="cap-card__top">
          <span class="cap-card__index">${cap.index}</span>
          <span class="cap-card__tag">${cap.tag}</span>
        </div>
        <div>
          <h3>${cap.title}</h3>
          <p>${cap.desc}</p>
        </div>
        <div class="cap-card__foot">${cap.foot}</div>
      `;

      card.addEventListener('click', () => {
        capIdx = (capIdx + 1) % CAPABILITIES.length;
        renderCapabilityDeck();
      });

      capabilityDeck.appendChild(card);
    });

    capCounter.textContent = `${String(capIdx + 1).padStart(2, '0')} / ${String(CAPABILITIES.length).padStart(2, '0')}`;
  }

  $('#capPrevBtn').addEventListener('click', () => {
    capIdx = (capIdx - 1 + CAPABILITIES.length) % CAPABILITIES.length;
    renderCapabilityDeck();
  });

  $('#capNextBtn').addEventListener('click', () => {
    capIdx = (capIdx + 1) % CAPABILITIES.length;
    renderCapabilityDeck();
  });

  renderCapabilityDeck();

  /* =========================================================================
     SCROLL REVEAL, ACTIVE NAV & PROGRESS BAR
     ========================================================================= */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  $$('.reveal-up').forEach((el) => revealObserver.observe(el));

  const sections = ['about', 'skills', 'work', 'experience', 'highlights', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener(
    'scroll',
    () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      scrollProgressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

      let currentId = '';
      const marker = window.scrollY + window.innerHeight * 0.35;
      for (const sec of sections) {
        if (sec.offsetTop <= marker) currentId = sec.id;
      }
      $$('.nav-link').forEach((link) => {
        link.classList.toggle('is-active', link.dataset.section === currentId);
      });
    },
    { passive: true }
  );

  /* =========================================================================
     MOBILE MENU, COPY BUTTONS, CONTACT FORM & RESUME MODAL
     ========================================================================= */
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });

  $$('.mobile-nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  $$('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get('name');
    const email = fd.get('email');
    const message = fd.get('message');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:devnikhilsingh108@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email client...');
  });

  const openResume = () => {
    resumeModal.hidden = false;
  };
  $('#openResumeModalBtn').addEventListener('click', openResume);
  $('#headerResumeBtn').addEventListener('click', openResume);

  $('#closeResumeModalBtn').addEventListener('click', () => {
    resumeModal.hidden = true;
  });

  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) resumeModal.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      resumeModal.hidden = true;
    }
  });
})();
