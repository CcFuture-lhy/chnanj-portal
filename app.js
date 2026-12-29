(() => {
  const NJ_MEMBERS = [
    {
      id: 'm1',
      firm: 'Garden State Cannabis Law Group',
      rep: 'Rachelle Navarro, Esq.',
      category: 'Legal & Compliance',
      county: 'Essex',
      city: 'Newark, NJ',
      license: 'NJCRC Licensing & Municipal Zoning',
      bio: 'Advises Class 1–6 license applicants on NJCRC compliance, municipal resolutions, and multi-state corporate structuring.',
      email: 'rnavarro@gscannabislaw.com',
      phone: '(973) 555-0142',
      since: 'Founding Member · 2024'
    },
    {
      id: 'm2',
      firm: 'Hudson River Advisory & CPA',
      rep: 'David Lieberman, CPA',
      category: 'Accounting & Advisory',
      county: 'Hudson',
      city: 'Hoboken, NJ',
      license: 'IRC 280E & Cost Accounting',
      bio: 'Specialized cannabis tax planning, inventory valuation, and audit readiness for New Jersey retail and cultivation operators.',
      email: 'dlieberman@hudsonrivercpa.com',
      phone: '(201) 555-0188',
      since: 'Member since 2024'
    },
    {
      id: 'm3',
      firm: 'Pine Barrens Botanicals',
      rep: 'Marcus Delgado',
      category: 'Cultivation & Manufacturing',
      county: 'Camden',
      city: 'Cherry Hill, NJ',
      license: 'Class 1 Cultivator / Class 2 Manufacturer',
      bio: 'Indoor craft cultivation and solventless extraction facility supplying licensed New Jersey adult-use dispensaries.',
      email: 'mdelgado@pinebarrensbotanicals.com',
      phone: '(856) 555-0119',
      since: 'Member since 2025'
    },
    {
      id: 'm4',
      firm: 'IT4Cannabis New Jersey',
      rep: 'Kevin Okafor',
      category: 'Cybersecurity & IT',
      county: 'Bergen',
      city: 'Paramus, NJ',
      license: 'SOC2, Metrc & POS Security',
      bio: 'Managed cybersecurity, video surveillance compliance, and network hardening built specifically for NJ dispensaries and grows.',
      email: 'kokafor@it4cannabis.example',
      phone: '(201) 555-0164',
      since: 'Founding Member · 2024'
    },
    {
      id: 'm5',
      firm: 'Shoreline Apothecary Dispensary',
      rep: 'Lauren Castellano',
      category: 'Dispensary & Retail',
      county: 'Monmouth',
      city: 'Red Bank, NJ',
      license: 'Class 5 Adult-Use Retailer',
      bio: 'Independent, woman-owned Jersey Shore dispensary prioritizing patient education, local craft brands, and community stewardship.',
      email: 'lauren@shorelineapothecary.com',
      phone: '(732) 555-0193',
      since: 'Member since 2025'
    },
    {
      id: 'm6',
      firm: 'Raritan Commercial Risk & Insurance',
      rep: 'Thomas Gallagher',
      category: 'Banking & Insurance',
      county: 'Middlesex',
      city: 'Edison, NJ',
      license: 'Product Liability & Crop Coverage',
      bio: 'Commercial insurance brokerage underwriting property, cargo transit, D&O, and general liability policies for NJ cannabis firms.',
      email: 'tgallagher@raritanrisk.com',
      phone: '(732) 555-0130',
      since: 'Member since 2024'
    },
    {
      id: 'm7',
      firm: 'Capitol Corridor Policy Partners',
      rep: 'Nadia Al-Mansoor',
      category: 'Legal & Compliance',
      county: 'Mercer',
      city: 'Trenton, NJ',
      license: 'Government Affairs & NJEDA Grants',
      bio: 'Represents licensed hemp and cannabis operators before state regulators and advises on NJEDA grant applications.',
      email: 'nadia@capitolcorridornj.com',
      phone: '(609) 555-0177',
      since: 'Member since 2024'
    },
    {
      id: 'm8',
      firm: 'Meadowlands Hemp Supply Co.',
      rep: 'Brian Kowalski',
      category: 'Cultivation & Manufacturing',
      county: 'Bergen',
      city: 'Secaucus, NJ',
      license: 'NJDA Hemp Processor',
      bio: 'Industrial hemp fiber, compliant wellness formulations, and sustainable packaging supply chain across the Tri-State.',
      email: 'bkowalski@meadowlandshemp.com',
      phone: '(201) 555-0122',
      since: 'Member since 2025'
    },
    {
      id: 'm9',
      firm: 'Montclair Leaf Collective',
      rep: 'Simone Baptiste',
      category: 'Dispensary & Retail',
      county: 'Essex',
      city: 'Montclair, NJ',
      license: 'Social Equity Class 5 Retailer',
      bio: 'Community-anchored retail dispensary showcasing New Jersey microbusiness cultivators and veteran-founded brands.',
      email: 'simone@montclairleaf.com',
      phone: '(973) 555-0156',
      since: 'Member since 2025'
    },
    {
      id: 'm10',
      firm: 'Tri-State Treasury & Banking Advisors',
      rep: 'Arthur Morales',
      category: 'Banking & Insurance',
      county: 'Hudson',
      city: 'Jersey City, NJ',
      license: 'CRB Banking & Cashless Payments',
      bio: 'Connects New Jersey operators with compliant regional credit unions, armored cash logistics, and ACH payroll platforms.',
      email: 'amorales@tristatetreasury.com',
      phone: '(201) 555-0148',
      since: 'Member since 2024'
    },
    {
      id: 'm11',
      firm: 'Princeton Analytics & Metrc Ops',
      rep: 'Priya Subramanian',
      category: 'Cybersecurity & IT',
      county: 'Mercer',
      city: 'Princeton, NJ',
      license: 'ERP & Seed-to-Sale Automation',
      bio: 'Automates inventory reconciliation between Metrc, retail POS, and accounting ledgers for multi-location NJ licensees.',
      email: 'priya@princetonmetrcops.com',
      phone: '(609) 555-0181',
      since: 'Member since 2026'
    },
    {
      id: 'm12',
      firm: 'Central Jersey Valuation & Audit',
      rep: 'Gregory Vance, CPA',
      category: 'Accounting & Advisory',
      county: 'Middlesex',
      city: 'New Brunswick, NJ',
      license: 'M&A Due Diligence & Valuations',
      bio: 'Buy-side and sell-side financial diligence, investor reporting, and capital readiness for New Jersey license holders.',
      email: 'gvance@cjvaluation.com',
      phone: '(732) 555-0109',
      since: 'Member since 2025'
    }
  ];

  const BLOGS = [
    {
      id: 'b1',
      date: 'December 12, 2026',
      author: 'CHNANJ Editorial Board',
      title: 'Navigating 2027 NJCRC License Renewals Without Operational Delays',
      excerpt: 'Key compliance documentation, municipal letters, and security audit timelines every New Jersey licensee should lock down 90 days ahead.',
      body: `As New Jersey’s adult-use market matures, annual NJCRC license renewals have become significantly more rigorous around labor peace agreements, municipal zoning verification, and continuous video-retention audits.\n\nAt our latest CHNANJ Newark roundtable, legal and accounting members outlined three practical steps operators should complete 90 days prior to renewal:\n1. Reconcile physical Metrc inventory counts against quarterly tax filings.\n2. Confirm current municipal endorsement letters and updated ownership disclosures.\n3. Run an independent cybersecurity and camera-retention check to avoid last-minute deficiencies.`
    },
    {
      id: 'b2',
      date: 'November 18, 2026',
      author: 'CHNANJ Finance Committee',
      title: 'NJEDA Grant Cycles & Capital Readiness for Microbusiness Operators',
      excerpt: 'Lessons from member firms that successfully paired NJEDA grant capital with compliant commercial banking lines across Central and South Jersey.',
      body: `Securing non-dilutive capital remains one of the strongest competitive advantages for New Jersey microbusinesses and social equity licensees.\n\nOur panel of CPAs and commercial bankers highlighted that clean historical bookkeeping—even during pre-revenue buildout—is the single largest determinant of fast NJEDA underwriting approval. Members can access our vetted NJEDA checklist inside the CHNANJ Resource Kit.`
    },
    {
      id: 'b3',
      date: 'October 29, 2026',
      author: 'CHNANJ Security Working Group',
      title: 'Why Retention Beats Expansion in New Jersey’s Competitive Retail Landscape',
      excerpt: 'With over 200 retail storefronts now active statewide, top-performing NJ dispensaries are focusing on staff training, wholesale reliability, and trusted B2B networks.',
      body: `New Jersey’s retail footprint has grown rapidly from Bergen to Camden County. Operators who treat networking as relationship stewardship—rather than transactional pitching—consistently secure better wholesale allocations, faster municipal navigation, and higher repeat customer retention.\n\nThat is why CHNANJ maintains a strict closed-network policy modeled directly on CHNANY.`
    }
  ];

  const GALLERY = [
    { date: 'November 2026 · Hoboken, NJ', title: 'Hudson County Executive Roundtable', caption: '42 licensed NJ operators, attorneys, and banking advisors comparing 2027 regulatory priorities.', style: '' },
    { date: 'September 2026 · Newark, NJ', title: 'NJCRC Compliance & 280E Briefing', caption: 'Joint New Jersey–New York panel with sister chapter CHNANY on cross-border supply chain governance.', style: 'alt' },
    { date: 'July 2026 · Red Bank, NJ', title: 'Jersey Shore Summer Member Mixer', caption: 'Closed-network evening bringing together retail founders, cultivators, and vetted B2B partners.', style: 'dark' }
  ];

  function toast(msg) {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 4000);
  }

  function renderDirectory() {
    const q = document.getElementById('dirSearch').value.trim().toLowerCase();
    const cat = document.getElementById('dirCategory').value;
    const county = document.getElementById('dirCounty').value;

    const filtered = NJ_MEMBERS.filter(m => {
      if (cat !== 'all' && m.category !== cat) return false;
      if (county !== 'all' && m.county !== county) return false;
      if (q) {
        const hay = `${m.firm} ${m.rep} ${m.category} ${m.county} ${m.city} ${m.license} ${m.bio}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById('dirResultCount').textContent = `Showing ${filtered.length} of ${NJ_MEMBERS.length} NJ Member Firms`;
    const grid = document.getElementById('directoryGrid');

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;background:#fff;border:1px solid #E0E3DC;border-radius:6px;padding:32px;text-align:center;color:#55615A;">No New Jersey members matched your filter criteria. Try clearing search or selecting All Counties.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(m => `
      <article class="member-card">
        <div class="member-top">
          <span class="member-cat">${m.category}</span>
          <span class="member-county">${m.county} Co.</span>
        </div>
        <h3 class="member-firm">${m.firm}</h3>
        <div class="member-rep">${m.rep} &middot; ${m.city}</div>
        <p class="member-bio">${m.bio}</p>
        <div class="member-foot">
          <span style="color:#55615A;">${m.license}</span>
          <button class="text-link-btn view-member-btn" data-id="${m.id}" type="button">View Profile</button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.view-member-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = NJ_MEMBERS.find(x => x.id === btn.dataset.id);
        if (!m) return;
        document.getElementById('memberModalTitle').textContent = m.firm;
        document.getElementById('memberModalBody').innerHTML = `
          <div style="font-size:12.5px;color:#9C7A2F;font-weight:600;">${m.category} &middot; ${m.county} County (${m.city})</div>
          <div><strong>Representative:</strong> ${m.rep}</div>
          <div><strong>Focus / License:</strong> ${m.license}</div>
          <p style="margin:6px 0;color:#55615A;">${m.bio}</p>
          <div style="background:#F2F3EE;border-radius:6px;padding:12px;font-size:13.5px;display:grid;gap:4px;">
            <div><strong>Email:</strong> ${m.email}</div>
            <div><strong>Phone:</strong> ${m.phone}</div>
            <div><strong>Standing:</strong> ${m.since}</div>
          </div>
        `;
        document.getElementById('memberModal').classList.remove('hidden');
      });
    });
  }

  function renderBlogs() {
    const grid = document.getElementById('blogGrid');
    grid.innerHTML = BLOGS.map(b => `
      <article class="blog-card">
        <div class="blog-meta">${b.date} &middot; ${b.author}</div>
        <h3>${b.title}</h3>
        <p>${b.excerpt}</p>
        <div><button class="text-link-btn read-blog-btn" data-id="${b.id}" type="button">Read Article</button></div>
      </article>
    `).join('');

    grid.querySelectorAll('.read-blog-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = BLOGS.find(x => x.id === btn.dataset.id);
        if (!b) return;
        document.getElementById('blogModalTitle').textContent = b.title;
        document.getElementById('blogModalBody').innerHTML = `
          <div style="font-size:12.5px;color:#55615A;">${b.date} &middot; By ${b.author}</div>
          <div style="white-space:pre-line;line-height:1.7;">${b.body}</div>
        `;
        document.getElementById('blogModal').classList.remove('hidden');
      });
    });
  }

  function renderGallery() {
    document.getElementById('galleryGrid').innerHTML = GALLERY.map(g => `
      <div class="gallery-card">
        <div class="gallery-visual ${g.style}">
          <span class="gallery-date">${g.date}</span>
          <div class="gallery-headline">${g.title}</div>
        </div>
        <div class="gallery-caption">${g.caption}</div>
      </div>
    `).join('');
  }

  // Wiring
  ['dirSearch', 'dirCategory', 'dirCounty'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderDirectory);
    document.getElementById(id).addEventListener('change', renderDirectory);
  });

  document.getElementById('mobileToggle').addEventListener('click', () => {
    document.getElementById('mainNav').classList.toggle('open');
  });

  ['openJoinBtn', 'heroJoinBtn', 'guidelinesJoinBtn'].forEach(id => {
    document.getElementById(id).addEventListener('click', () => {
      document.getElementById('joinModal').classList.remove('hidden');
    });
  });

  document.getElementById('openLoginBtn').addEventListener('click', () => {
    document.getElementById('loginModal').classList.remove('hidden');
  });

  document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).classList.add('hidden');
    });
  });

  document.getElementById('joinForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    document.getElementById('joinModal').classList.add('hidden');
    toast('Membership inquiry received. Our NJ committee will follow up within 2 business days.');
  });

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    document.getElementById('loginModal').classList.add('hidden');
    toast('Member portal sign-in demo active — ready to wire to your member database / WordPress auth.');
  });

  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    toast('Inquiry sent to the CHNANJ chapter board.');
  });

  renderDirectory();
  renderBlogs();
  renderGallery();
})();
