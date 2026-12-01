const STORAGE_KEY = 'takaful_india_community_v4';

const DEFAULT_COMMUNITIES = [
  {
    id: 'TI-DEL-01',
    name: 'Batla House & Okhla Vihar Center',
    city: 'New Delhi',
    state: 'Delhi',
    anchor: 'Noor Masjid Welfare Room, Jamia Nagar',
    households: 480,
    profile: {
      graduates: 145,
      doctors: 12,
      bpl: 85,
      widows: 24,
      professionals: 38,
      customLabel: 'College Students',
      customValue: 110,
      notes: 'Active youth mentorship network; priority on Ayushman Bharat cards and widow monthly ration support.'
    },
    zakatBalance: 142500,
    headName: 'Maulana Salman Nadwi',
    headPhone: '+91 99581 12098',
    pin: '1111',
    kycStatus: 'Verified',
    happenings: [
      { id: 'H-101', title: 'Friday Haqdar Camp: 28 Ayushman & e-Shram Cards Processed', type: 'Haqdar & Education Camp', date: '2026-11-29', details: 'Conducted after Jumu’ah at Noor Masjid Welfare Room with 4 student volunteers assisting elderly residents.' },
      { id: 'H-102', title: 'Monthly Zakat Ration Kit Distribution Completed', type: 'Welfare & Ration Drive', date: '2026-11-25', details: 'Delivered 18 dry-ration kits directly to verified widow households without public photography.' }
    ],
    members: [
      { id: 'M1', name: 'Maulana Salman Nadwi', phone: '+91 99581 12098', education: 'Alimiyat & Fazil (Nadwatul Ulama)', designation: 'Community Head / Center Sadr', status: 'Community Head' },
      { id: 'M2', name: 'Zaid Siddiqui', phone: '+91 98114 22910', education: 'M.A. Social Work (Jamia)', designation: 'Paid Community Fellow (Full Triage)', status: 'Paid Fellow' },
      { id: 'M3', name: 'Adv. Farah Naaz', phone: '+91 98710 55412', education: 'B.A. LL.B. (Hons)', designation: 'Community Legal Paralegal', status: 'Paid Fellow' },
      { id: 'M4', name: 'Dr. Imran Qureshi', phone: '+91 99102 33819', education: 'MBBS, MD (General Medicine)', designation: 'Medical & Hospital Desk Coordinator', status: 'Active Volunteer' },
      { id: 'M5', name: 'Rukhsana Parveen', phone: '+91 98188 71204', education: 'M.A. Sociology', designation: "Women's Wing & Widow Welfare Lead", status: 'Active Volunteer' },
      { id: 'M6', name: 'Haji Abdul Mateen', phone: '+91 98110 60491', education: 'B.Com (Retd. Bank Officer)', designation: 'Baitul Maal Treasurer & Auditor', status: 'Advisory Panel' },
      { id: 'M7', name: 'Ayaan Khan', phone: '+91 88004 91234', education: 'B.Tech Computer Science', designation: 'Haqdar Govt Schemes Coordinator', status: 'Active Volunteer' }
    ],
    needs: [
      { id: 'N-101', person: 'Saira Bano (Widow, 3 Children)', phone: '98119XXXXX', category: 'Food / Ration', urgency: 'High', amount: 2800, details: 'Monthly Zakat ration kit + school uniform assistance verified via home visit.', assignedTo: 'Rukhsana Parveen', status: 'Verified', date: '2026-11-28' },
      { id: 'N-102', person: 'Mohammad Irfan (Auto Driver)', phone: '99104XXXXX', category: 'Medical Aid', urgency: 'Critical', amount: 8500, details: 'Urgent gallbladder surgery diagnostic & Ayushman Bharat PM-JAY card activation at Safdarjung.', assignedTo: 'Dr. Imran Qureshi', status: 'Pending', date: '2026-11-30' },
      { id: 'N-103', person: 'Shabnam & 4 Street Vendors', phone: '98712XXXXX', category: 'Govt Scheme / Education', urgency: 'Routine', amount: 0, details: 'PM SVANidhi ₹10,000 working capital loan & e-Shram registration at Friday Helpdesk.', assignedTo: 'Ayaan Khan', status: 'Resolved', date: '2026-11-24' }
    ]
  },
  {
    id: 'TI-BIH-02',
    name: 'Paschim Pali & Line Para Center',
    city: 'Kishanganj',
    state: 'Bihar',
    anchor: 'Markazi Masjid Community Hall, Kishanganj',
    households: 420,
    profile: {
      graduates: 64,
      doctors: 5,
      bpl: 112,
      widows: 31,
      professionals: 22,
      customLabel: 'Artisan / Tailor Families',
      customValue: 48,
      notes: 'Focus on Bihar Vridhjan Pension linkage, NSP scholarships, and Qard-e-Hasana micro-support for local artisans.'
    },
    zakatBalance: 96000,
    headName: 'Master Rafiqul Islam',
    headPhone: '+91 94318 20941',
    pin: '2222',
    kycStatus: 'Verified',
    happenings: [
      { id: 'H-201', title: 'Free General Health & Diabetes Screening Camp', type: 'Medical & Health Camp', date: '2026-11-27', details: 'Dr. Shamim Akhtar & local pharmacists screened 95 senior citizens and distributed generic medicines.' }
    ],
    members: [
      { id: 'M21', name: 'Master Rafiqul Islam', phone: '+91 94318 20941', education: 'M.Sc. (Retd. Headmaster)', designation: 'Community Head / Center Sadr', status: 'Community Head' },
      { id: 'M22', name: 'Kamran Alam', phone: '+91 94312 88410', education: 'M.A. Economics', designation: 'Paid Community Fellow (Full Triage)', status: 'Paid Fellow' },
      { id: 'M23', name: 'Adv. Nazia Tabassum', phone: '+91 99342 11904', education: 'LL.B. (Patna University)', designation: 'Community Legal Paralegal', status: 'Paid Fellow' },
      { id: 'M24', name: 'Tarique Anwar', phone: '+91 91234 77612', education: 'M.Com, CA Inter', designation: 'Baitul Maal Treasurer & Auditor', status: 'Active Volunteer' },
      { id: 'M25', name: 'Dr. Shamim Akhtar', phone: '+91 94310 55219', education: 'BUMS, Diploma in Public Health', designation: 'Medical & Hospital Desk Coordinator', status: 'Active Volunteer' },
      { id: 'M26', name: 'Nusrat Jahan', phone: '+91 82104 66391', education: 'B.Ed., M.A. Urdu', designation: "Women's Wing & Widow Welfare Lead", status: 'Active Volunteer' }
    ],
    needs: [
      { id: 'N-201', person: 'Abdul Gaffar (Elderly, 68)', phone: '94314XXXXX', category: 'Govt Scheme / Education', urgency: 'High', amount: 0, details: 'Bihar Vridhjan Pension & NFSA Ration Card biometric update pending at Block Office.', assignedTo: 'Kamran Alam', status: 'Verified', date: '2026-11-29' },
      { id: 'N-202', person: 'Nasreen Khatoon (Tailor)', phone: '91231XXXXX', category: 'Food / Ration', urgency: 'Routine', amount: 3500, details: 'Qard-e-Hasana interest-free micro-loan to repair commercial sewing machine.', assignedTo: 'Tarique Anwar', status: 'Pending', date: '2026-11-30' }
    ]
  },
  {
    id: 'TI-UP-03',
    name: 'Maulviganj & Aminabad Takaful Circle',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    anchor: 'Chhoti Masjid Reading Room, Maulviganj',
    households: 510,
    profile: {
      graduates: 98,
      doctors: 7,
      bpl: 130,
      widows: 29,
      professionals: 31,
      customLabel: 'Chikankari Artisans',
      customValue: 165,
      notes: 'Artisan cooperative support, legal aid clinic for small shopkeepers, and evening reading room for students.'
    },
    zakatBalance: 185000,
    headName: 'Hamza Rizvi',
    headPhone: '+91 94150 78123',
    pin: '3333',
    kycStatus: 'Verified',
    happenings: [
      { id: 'H-301', title: 'Legal Rights & Zero FIR Paralegal Workshop', type: 'Legal Aid & Peace Meeting', date: '2026-11-28', details: 'Adv. Suhail Ahmad briefed 40 local shopkeepers and youth volunteers on BNSS arrest memo rights and DLSA aid.' }
    ],
    members: [
      { id: 'M31', name: 'Hamza Rizvi', phone: '+91 94150 78123', education: 'MSW (Lucknow University)', designation: 'Community Head / Center Sadr', status: 'Community Head' },
      { id: 'M32', name: 'Adv. Suhail Ahmad', phone: '+91 98390 44129', education: 'LL.M. Constitutional Law', designation: 'Community Legal Paralegal', status: 'Paid Fellow' },
      { id: 'M33', name: 'Dr. Ayesha Siddiqua', phone: '+91 94152 60981', education: 'BDS, Hospital Admin', designation: 'Medical & Hospital Desk Coordinator', status: 'Active Volunteer' },
      { id: 'M34', name: 'Zeenat Begum', phone: '+91 98381 22014', education: 'B.A. (Chikankari Artisan Lead)', designation: "Women's Wing & Widow Welfare Lead", status: 'Active Volunteer' },
      { id: 'M35', name: 'Faizanul Haq', phone: '+91 94501 99234', education: 'BCA', designation: 'Haqdar Govt Schemes Coordinator', status: 'Active Volunteer' }
    ],
    needs: [
      { id: 'N-301', person: 'Firoz & 2 Chikankari Workers', phone: '98392XXXXX', category: 'Legal / Communal SOS', urgency: 'Critical', amount: 0, details: 'Unlawful shop eviction notice & police station intimidation; DLSA & District Panel Lawyer engaged.', assignedTo: 'Adv. Suhail Ahmad', status: 'Verified', date: '2026-12-01' }
    ]
  },
  {
    id: 'TI-MH-04',
    name: 'Kausa & Amrut Nagar Baitul Maal',
    city: 'Mumbra (Thane)',
    state: 'Maharashtra',
    anchor: 'Al-Falah Community Center, Kausa',
    households: 620,
    profile: {
      graduates: 180,
      doctors: 16,
      bpl: 95,
      widows: 22,
      professionals: 54,
      customLabel: 'NSP Scholarship Applicants',
      customValue: 76,
      notes: 'Strong pool of doctors & teachers supporting evening tuition and dialysis/medical emergency vouchers.'
    },
    zakatBalance: 240000,
    headName: 'Haji Yusuf Merchant',
    headPhone: '+91 98201 10293',
    pin: '4444',
    kycStatus: 'Pending KYC',
    happenings: [
      { id: 'H-401', title: 'NSP Scholarship Biometric Verification Drive', type: 'Haqdar & Education Camp', date: '2026-11-26', details: 'Verified documents and biometric authentication for 14 undergraduate minority students.' }
    ],
    members: [
      { id: 'M41', name: 'Haji Yusuf Merchant', phone: '+91 98201 10293', education: 'B.A. (Textile Trader)', designation: 'Community Head / Center Sadr', status: 'Community Head' },
      { id: 'M42', name: 'Bilal Shaikh', phone: '+91 98204 55109', education: 'M.Com (Mumbai University)', designation: 'Paid Community Fellow (Full Triage)', status: 'Paid Fellow' },
      { id: 'M43', name: 'Adv. Sameer Pathan', phone: '+91 98672 31094', education: 'B.L.S. LL.B.', designation: 'Community Legal Paralegal', status: 'Paid Fellow' },
      { id: 'M44', name: 'Dr. Nilofer Ansari', phone: '+91 98219 44812', education: 'BHMS', designation: 'Medical & Hospital Desk Coordinator', status: 'Active Volunteer' },
      { id: 'M45', name: 'Sadiya Momin', phone: '+91 98921 77401', education: 'M.Sc. IT', designation: 'Haqdar Govt Schemes Coordinator', status: 'Active Volunteer' }
    ],
    needs: [
      { id: 'N-401', person: '14 Minority College Students', phone: '98671XXXXX', category: 'Govt Scheme / Education', urgency: 'Routine', amount: 15000, details: 'NSP Post-Matric Scholarship biometric verification + Zakat exam fee bridge.', assignedTo: 'Sadiya Momin', status: 'Resolved', date: '2026-11-26' }
    ]
  }
];

const LEDGER_ENTRIES = [
  { date: '2026-11-30', chapter: 'Batla House (Delhi)', item: 'Monthly Ration Kits (18 Zakat-eligible widows)', fund: 'ZAKAT', amount: 45000 },
  { date: '2026-11-29', chapter: 'Takaful India HQ (CSR)', item: 'Nov Stipends — 4 Paid Community Fellows & Paralegals', fund: 'SADAQAH', amount: 32000 },
  { date: '2026-11-28', chapter: 'Kausa Mumbra (MH)', item: 'Emergency Dialysis & Diagnostic Vouchers (6 patients)', fund: 'ZAKAT', amount: 28500 },
  { date: '2026-11-27', chapter: 'Kishanganj (Bihar)', item: 'Friday Haqdar Camp Portable Printer & Internet Kit', fund: 'SADAQAH', amount: 9200 },
  { date: '2026-11-25', chapter: 'Maulviganj Lucknow (UP)', item: 'District Court Bail & Legal Aid Clinic Retainer', fund: 'SADAQAH', amount: 15000 },
  { date: '2026-11-22', chapter: 'Kausa Mumbra (MH)', item: 'College Fee Scholarships (12 Undergraduate Students)', fund: 'ZAKAT', amount: 64000 }
];

let communities = [];
let activeCommunityId = null;
let currentNeedFilter = 'ALL';
let unlockedChapters = new Set();
let centralAdminMode = false;

function ensureCommunityDefaults(c) {
  if (!c.profile) {
    c.profile = {
      graduates: 0,
      doctors: 0,
      bpl: 0,
      widows: 0,
      professionals: 0,
      customLabel: '',
      customValue: 0,
      notes: ''
    };
  }
  if (!Array.isArray(c.happenings)) {
    c.happenings = [];
  }
  return c;
}

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('takaful_india_community_v3');
  if (saved) {
    try {
      communities = JSON.parse(saved).map(ensureCommunityDefaults);
    } catch (e) {
      communities = JSON.parse(JSON.stringify(DEFAULT_COMMUNITIES));
    }
  } else {
    communities = JSON.parse(JSON.stringify(DEFAULT_COMMUNITIES));
    saveData();
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(communities));
}

function resetDemoData() {
  if (confirm('Reset all Community centers, profiles, happenings, rosters, and needs back to default demo data?')) {
    communities = JSON.parse(JSON.stringify(DEFAULT_COMMUNITIES));
    unlockedChapters.clear();
    saveData();
    if (activeCommunityId) closeCommunityAccount();
    populateStateFilter();
    renderCommunityCards();
    showToast('Demo data restored.');
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2800);
}

// Central NGO Admin Mode
function toggleCentralAdminMode() {
  centralAdminMode = !centralAdminMode;
  const btn = document.getElementById('adminModeBtn');
  if (centralAdminMode) {
    btn.innerHTML = '<i class="fa-solid fa-user-shield mr-1 text-amber-300"></i>Central NGO Admin: ON';
    btn.classList.add('bg-amber-500/20', 'border-amber-400', 'text-amber-200');
    showToast('Central NGO Admin mode enabled — you can now verify Community KYC');
  } else {
    btn.innerHTML = '<i class="fa-solid fa-user-shield mr-1"></i>Central NGO Admin: OFF';
    btn.classList.remove('bg-amber-500/20', 'border-amber-400', 'text-amber-200');
  }
  if (activeCommunityId) renderActiveCommunity();
}

// Navigation Tabs
function switchTab(tab) {
  ['communities', 'overview', 'citizen'].forEach(t => {
    document.getElementById(`view-${t}`).classList.add('hidden');
    const btn = document.getElementById(`tab-${t}`);
    btn.classList.remove('bg-emerald-800', 'text-white', 'shadow-sm');
    btn.classList.add('text-slate-600');
  });
  document.getElementById(`view-${tab}`).classList.remove('hidden');
  const activeBtn = document.getElementById(`tab-${tab}`);
  activeBtn.classList.add('bg-emerald-800', 'text-white', 'shadow-sm');
  activeBtn.classList.remove('text-slate-600');

  if (tab === 'overview') renderLedger('ALL');
  if (tab === 'citizen') checkSchemeEligibility();
}

// Directory Rendering
function populateStateFilter() {
  const select = document.getElementById('stateFilter');
  const states = [...new Set(communities.map(c => c.state))].sort();
  select.innerHTML = '<option value="ALL">All States</option>' +
    states.map(s => `<option value="${s}">${s}</option>`).join('');
}

function renderDirectoryKPIs() {
  const totalAccounts = communities.length;
  const verifiedCount = communities.filter(c => c.kycStatus === 'Verified').length;
  const totalVolunteers = communities.reduce((sum, c) => sum + c.members.length, 0);
  const openNeeds = communities.reduce((sum, c) => sum + c.needs.filter(n => n.status !== 'Resolved').length, 0);

  document.getElementById('directory-kpis').innerHTML = `
    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div class="text-xs font-semibold text-slate-500">Self-Registered Centers</div>
      <div class="text-2xl font-bold text-slate-900 mt-1">${totalAccounts}</div>
      <div class="text-[11px] text-emerald-700 font-medium mt-1">${verifiedCount} Central KYC Verified</div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div class="text-xs font-semibold text-slate-500">Takaful Volunteers &amp; Fellows</div>
      <div class="text-2xl font-bold text-slate-900 mt-1">${totalVolunteers}</div>
      <div class="text-[11px] text-sky-700 font-medium mt-1">Community Heads &amp; Ground Teams</div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div class="text-xs font-semibold text-slate-500">Active Khidmat Cases</div>
      <div class="text-2xl font-bold text-amber-700 mt-1">${openNeeds}</div>
      <div class="text-[11px] text-slate-500 mt-1">Food, Medical, Govt &amp; Legal</div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div class="text-xs font-semibold text-slate-500">Local Baitul Maal Pools</div>
      <div class="text-2xl font-bold text-emerald-800 mt-1">₹${communities.reduce((s, c) => s + Number(c.zakatBalance || 0), 0).toLocaleString('en-IN')}</div>
      <div class="text-[11px] text-emerald-700 font-medium mt-1">100% Ring-Fenced Relief</div>
    </div>
  `;
}

function renderCommunityCards() {
  renderDirectoryKPIs();
  const query = document.getElementById('communitySearch').value.toLowerCase().trim();
  const stateVal = document.getElementById('stateFilter').value;
  const kycVal = document.getElementById('kycFilter').value;

  const filtered = communities.filter(c => {
    const matchesState = stateVal === 'ALL' || c.state === stateVal;
    const matchesKyc = kycVal === 'ALL' || c.kycStatus === kycVal;
    const matchesQuery = !query ||
      c.name.toLowerCase().includes(query) ||
      c.city.toLowerCase().includes(query) ||
      c.state.toLowerCase().includes(query) ||
      c.anchor.toLowerCase().includes(query) ||
      (c.headName && c.headName.toLowerCase().includes(query));
    return matchesState && matchesKyc && matchesQuery;
  });

  const grid = document.getElementById('community-cards-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">No Community centers match your filter. Click <strong>Register Your Community (Head Self-Signup)</strong> to create one.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => {
    ensureCommunityDefaults(c);
    const openCount = c.needs.filter(n => n.status !== 'Resolved').length;
    const isVerified = c.kycStatus === 'Verified';
    const latestHap = c.happenings[0];

    return `
      <div onclick="openCommunityAccount('${c.id}')" class="bg-white rounded-2xl border border-slate-200 hover:border-emerald-600 p-5 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between group">
        <div>
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[11px] font-mono font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">${c.id}</span>
              <span class="text-[11px] font-semibold text-slate-500 ml-1.5">${c.city}, ${c.state}</span>
            </div>
            ${isVerified
              ? `<span class="text-[11px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full"><i class="fa-solid fa-circle-check mr-1"></i>Verified Center</span>`
              : `<span class="text-[11px] font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full"><i class="fa-solid fa-clock mr-1"></i>Pending Central KYC</span>`
            }
          </div>
          <h3 class="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition mt-2.5">${c.name}</h3>
          <p class="text-xs text-slate-500 mt-1"><i class="fa-solid fa-mosque text-emerald-700 mr-1.5"></i>${c.anchor}</p>
          <p class="text-xs text-slate-600 mt-1"><i class="fa-solid fa-user-tie text-slate-400 mr-1.5"></i>Community Head: <strong class="text-slate-800">${c.headName || 'Center Lead'}</strong></p>

          <!-- Mini Profile Pills -->
          <div class="flex flex-wrap gap-1.5 mt-3">
            <span class="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">${c.households} Households</span>
            <span class="text-[10px] font-semibold bg-sky-50 text-sky-800 px-2 py-0.5 rounded-md">${c.profile.graduates} Graduates</span>
            <span class="text-[10px] font-semibold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md">${c.profile.doctors} Doctors</span>
            <span class="text-[10px] font-semibold bg-amber-50 text-amber-800 px-2 py-0.5 rounded-md">${c.profile.bpl} BPL</span>
          </div>
        </div>

        <div class="mt-4 pt-4 border-t border-slate-100 space-y-2.5">
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-600"><strong class="text-slate-900">${c.members.length}</strong> Volunteers</span>
            <span class="text-slate-600"><strong class="text-amber-700">${openCount}</strong> Open Needs</span>
            <span class="font-bold text-emerald-800">₹${Number(c.zakatBalance).toLocaleString('en-IN')}</span>
          </div>
          <div class="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2 text-[11px] text-slate-600">
            <span class="truncate pr-2">
              <strong class="text-emerald-800"><i class="fa-solid fa-bullhorn mr-1"></i>Latest:</strong>
              ${latestHap ? latestHap.title : 'No happenings logged yet'}
            </span>
            <span class="font-bold text-emerald-800 shrink-0 group-hover:translate-x-0.5 transition">Open <i class="fa-solid fa-arrow-right ml-1"></i></span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Single Community Account View & PIN Verification
function isChapterAuthorized(c) {
  return centralAdminMode || unlockedChapters.has(c.id);
}

function verifyChapterAccess(c) {
  if (isChapterAuthorized(c)) return true;
  const entered = prompt(`Enter 4-Digit Center PIN set by Community Head (${c.headName}) to edit "${c.name}":\n(Demo PINs: 1111, 2222, 3333, 4444 — or toggle Central Admin mode at top)`);
  if (entered === c.pin) {
    unlockedChapters.add(c.id);
    renderActiveCommunity();
    showToast('Center unlocked for Community Head editing');
    return true;
  } else if (entered !== null) {
    alert('Incorrect Center PIN. Only the Community Head or Central NGO Admin can edit this center.');
  }
  return false;
}

function toggleChapterLock() {
  const c = getActiveCommunity();
  if (!c) return;
  if (unlockedChapters.has(c.id)) {
    unlockedChapters.delete(c.id);
    renderActiveCommunity();
    showToast('Center locked (View-Only mode)');
  } else {
    verifyChapterAccess(c);
  }
}

function toggleCentralVerification() {
  const c = getActiveCommunity();
  if (!c) return;
  c.kycStatus = c.kycStatus === 'Verified' ? 'Pending KYC' : 'Verified';
  saveData();
  renderActiveCommunity();
  showToast(`Center marked as ${c.kycStatus}`);
}

function openCommunityAccount(id) {
  activeCommunityId = id;
  currentNeedFilter = 'ALL';
  document.getElementById('community-directory-view').classList.add('hidden');
  document.getElementById('community-detail-view').classList.remove('hidden');
  const hapDateInput = document.getElementById('hapDate');
  if (hapDateInput) hapDateInput.value = new Date().toISOString().split('T')[0];
  renderActiveCommunity();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeCommunityAccount() {
  activeCommunityId = null;
  document.getElementById('community-detail-view').classList.add('hidden');
  document.getElementById('community-directory-view').classList.remove('hidden');
  renderCommunityCards();
}

function getActiveCommunity() {
  const c = communities.find(c => c.id === activeCommunityId);
  return c ? ensureCommunityDefaults(c) : null;
}

function renderActiveCommunity() {
  const c = getActiveCommunity();
  if (!c) return;

  const openNeeds = c.needs.filter(n => n.status !== 'Resolved').length;
  const isVerified = c.kycStatus === 'Verified';
  const authorized = isChapterAuthorized(c);

  document.getElementById('detail-account-code').textContent = c.id;
  document.getElementById('detail-mohalla-name').textContent = c.name;
  document.getElementById('detail-state-badge').textContent = `${c.city}, ${c.state}`;

  const kycBadge = document.getElementById('detail-kyc-badge');
  kycBadge.textContent = isVerified ? 'Verified Center' : 'Pending Central KYC';
  kycBadge.className = `text-xs font-bold px-2.5 py-0.5 rounded-full ${isVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`;

  const lockBtn = document.getElementById('detail-lock-btn');
  if (authorized) {
    lockBtn.innerHTML = '<i class="fa-solid fa-lock-open mr-1"></i>Community Head Unlocked';
    lockBtn.className = 'text-xs font-bold px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 transition';
  } else {
    lockBtn.innerHTML = '<i class="fa-solid fa-lock mr-1"></i>Unlock with Center PIN';
    lockBtn.className = 'text-xs font-bold px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 text-amber-800 transition';
  }

  const verifyBtn = document.getElementById('detail-verify-btn');
  if (centralAdminMode) {
    verifyBtn.classList.remove('hidden');
    verifyBtn.innerHTML = isVerified
      ? '<i class="fa-solid fa-rotate-left mr-1"></i>Set Pending KYC'
      : '<i class="fa-solid fa-circle-check mr-1"></i>Approve Central KYC';
  } else {
    verifyBtn.classList.add('hidden');
  }

  document.getElementById('detail-anchor-info').innerHTML = `<i class="fa-solid fa-mosque text-emerald-700 mr-1.5"></i>Anchor Hub: <strong>${c.anchor}</strong>`;
  document.getElementById('detail-head-info').innerHTML = `<i class="fa-solid fa-user-tie mr-1.5"></i>Self-Registered by Community Head: <strong>${c.headName}</strong> (${c.headPhone})`;
  document.getElementById('detail-stat-members').textContent = c.members.length;
  document.getElementById('detail-stat-open').textContent = openNeeds;
  document.getElementById('detail-stat-balance').textContent = `₹${Number(c.zakatBalance).toLocaleString('en-IN')}`;
  document.getElementById('detail-households-info').innerHTML = `<i class="fa-solid fa-house-user text-slate-400 mr-1.5"></i>Coverage Area: <strong>${c.households} Households</strong> · Non-cash vendor/DBT relief protocol`;

  renderProfileMetrics(c);
  renderHappeningsList(c);

  const assignSelect = document.getElementById('needAssignedTo');
  assignSelect.innerHTML = c.members.length > 0
    ? c.members.map(m => `<option value="${m.name}">Assign: ${m.name}</option>`).join('')
    : '<option value="Community Head">Assign: Community Head</option>';

  renderMembersTable(c);
  renderNeedsList(c);
}

// Render Center Profile Metrics
function renderProfileMetrics(c) {
  const p = c.profile;
  const metrics = [
    { label: 'Households', val: c.households, icon: 'fa-house-chimney', color: 'text-slate-800' },
    { label: 'Graduates', val: p.graduates, icon: 'fa-graduation-cap', color: 'text-sky-800' },
    { label: 'Doctors', val: p.doctors, icon: 'fa-user-doctor', color: 'text-emerald-800' },
    { label: 'BPL Families', val: p.bpl, icon: 'fa-hand-holding-heart', color: 'text-amber-800' },
    { label: 'Widows / Orphans', val: p.widows, icon: 'fa-people-roof', color: 'text-rose-800' },
    {
      label: p.customLabel ? p.customLabel : 'Lawyers / Teachers',
      val: p.customLabel ? p.customValue : p.professionals,
      icon: 'fa-briefcase',
      color: 'text-purple-800'
    }
  ];

  document.getElementById('detail-profile-metrics').innerHTML = metrics.map(m => `
    <div class="bg-white border border-slate-200 rounded-xl px-3 py-2.5">
      <div class="text-[11px] font-semibold text-slate-500 truncate" title="${m.label}">
        <i class="fa-solid ${m.icon} mr-1 text-slate-400"></i>${m.label}
      </div>
      <div class="text-lg font-bold ${m.color} mt-0.5">${Number(m.val || 0).toLocaleString('en-IN')}</div>
    </div>
  `).join('');

  const notesEl = document.getElementById('detail-profile-notes');
  if (p.notes && p.notes.trim()) {
    notesEl.textContent = `Community Focus: ${p.notes}`;
    notesEl.classList.remove('hidden');
  } else {
    notesEl.classList.add('hidden');
  }
}

// Modal 3: Update Community Profile
function openProfileModal() {
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) return;

  const p = c.profile;
  document.getElementById('profHouseholds').value = c.households ?? 0;
  document.getElementById('profGraduates').value = p.graduates ?? 0;
  document.getElementById('profDoctors').value = p.doctors ?? 0;
  document.getElementById('profBpl').value = p.bpl ?? 0;
  document.getElementById('profWidows').value = p.widows ?? 0;
  document.getElementById('profProfessionals').value = p.professionals ?? 0;
  document.getElementById('profCustomLabel').value = p.customLabel || '';
  document.getElementById('profCustomValue').value = p.customValue ?? '';
  document.getElementById('profNotes').value = p.notes || '';

  document.getElementById('profileModal').classList.remove('hidden');
}

function closeProfileModal() {
  document.getElementById('profileModal').classList.add('hidden');
}

function saveCommunityProfile(e) {
  e.preventDefault();
  const c = getActiveCommunity();
  if (!c) return;

  c.households = Number(document.getElementById('profHouseholds').value || 0);
  c.profile = {
    graduates: Number(document.getElementById('profGraduates').value || 0),
    doctors: Number(document.getElementById('profDoctors').value || 0),
    bpl: Number(document.getElementById('profBpl').value || 0),
    widows: Number(document.getElementById('profWidows').value || 0),
    professionals: Number(document.getElementById('profProfessionals').value || 0),
    customLabel: document.getElementById('profCustomLabel').value.trim(),
    customValue: Number(document.getElementById('profCustomValue').value || 0),
    notes: document.getElementById('profNotes').value.trim()
  };

  saveData();
  closeProfileModal();
  renderActiveCommunity();
  showToast('Center profile & demographics updated');
}

// Happenings Functions
function renderHappeningsList(c) {
  const container = document.getElementById('detail-happenings-list');
  if (!c.happenings || c.happenings.length === 0) {
    container.innerHTML = `<div class="text-center py-6 text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl">No center happenings posted yet. Use the form above to share updates from your Community Center.</div>`;
    return;
  }

  container.innerHTML = c.happenings.map(h => `
    <div class="border border-slate-200 rounded-xl p-4 bg-white hover:border-emerald-300 transition flex items-start justify-between gap-3">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-[11px] font-bold bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full">${h.type}</span>
          <span class="text-[11px] font-mono text-slate-500"><i class="fa-regular fa-calendar mr-1"></i>${h.date}</span>
        </div>
        <h4 class="text-sm font-bold text-slate-900 pt-0.5">${h.title}</h4>
        <p class="text-xs text-slate-600 leading-relaxed">${h.details}</p>
      </div>
      <button onclick="deleteHappening('${h.id}')" title="Delete Update" class="text-slate-400 hover:text-rose-600 p-1.5 shrink-0">
        <i class="fa-solid fa-trash-can text-xs"></i>
      </button>
    </div>
  `).join('');
}

function addCommunityHappening(e) {
  e.preventDefault();
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) return;

  const newHap = {
    id: 'H-' + Date.now(),
    title: document.getElementById('hapTitle').value.trim(),
    type: document.getElementById('hapType').value,
    date: document.getElementById('hapDate').value || new Date().toISOString().split('T')[0],
    details: document.getElementById('hapDetails').value.trim()
  };

  c.happenings.unshift(newHap);
  saveData();
  e.target.reset();
  document.getElementById('hapDate').value = new Date().toISOString().split('T')[0];
  renderActiveCommunity();
  showToast('Center happening published');
}

function deleteHappening(hapId) {
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) return;
  if (confirm('Remove this happening update?')) {
    c.happenings = c.happenings.filter(h => h.id !== hapId);
    saveData();
    renderActiveCommunity();
    showToast('Update removed');
  }
}

// Members Table
function renderMembersTable(c) {
  const tbody = document.getElementById('detail-members-tbody');
  if (c.members.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-xs text-slate-500">No volunteers added yet. Click <strong>Add Volunteer / Member</strong> to build this Community's roster.</td></tr>`;
    return;
  }

  tbody.innerHTML = c.members.map((m, idx) => {
    const badgeClass = m.status === 'Community Head'
      ? 'bg-purple-100 text-purple-900'
      : m.status === 'Paid Fellow'
        ? 'bg-emerald-100 text-emerald-800'
        : m.status === 'Advisory Panel'
          ? 'bg-amber-100 text-amber-800'
          : 'bg-sky-100 text-sky-800';

    return `
      <tr class="hover:bg-slate-50 transition">
        <td class="py-3 px-4 text-xs font-mono text-slate-400">${idx + 1}</td>
        <td class="py-3 px-4 font-semibold text-slate-900">${m.name}</td>
        <td class="py-3 px-4 text-xs font-mono text-slate-700">
          <a href="tel:${m.phone.replace(/\s+/g, '')}" class="hover:text-emerald-700 underline decoration-slate-300">${m.phone}</a>
          <button onclick="copyPhone('${m.phone}')" title="Copy Phone" class="ml-1.5 text-slate-400 hover:text-slate-700"><i class="fa-regular fa-copy"></i></button>
        </td>
        <td class="py-3 px-4 text-xs text-slate-700"><span class="bg-slate-100 px-2 py-0.5 rounded-md font-medium">${m.education}</span></td>
        <td class="py-3 px-4 text-xs font-semibold text-slate-800">${m.designation}</td>
        <td class="py-3 px-4"><span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${badgeClass}">${m.status}</span></td>
        <td class="py-3 px-4 text-right space-x-2">
          <button onclick="openMemberModal('${m.id}')" class="text-xs text-sky-700 hover:underline font-semibold">Edit</button>
          <button onclick="removeMember('${m.id}')" class="text-xs text-rose-600 hover:underline font-semibold">Remove</button>
        </td>
      </tr>
    `;
  }).join('');
}

function copyPhone(phone) {
  navigator.clipboard?.writeText(phone);
  showToast(`Copied ${phone}`);
}

function renderNeedsList(c) {
  const container = document.getElementById('detail-needs-list');
  const filtered = currentNeedFilter === 'ALL'
    ? c.needs
    : c.needs.filter(n => n.category === currentNeedFilter);

  if (filtered.length === 0) {
    container.innerHTML = `<div class="text-center py-6 text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl">No cases logged under this filter yet. Use the form above to add someone needing help.</div>`;
    return;
  }

  container.innerHTML = filtered.map(n => {
    const urgencyColor = n.urgency === 'Critical'
      ? 'bg-rose-100 text-rose-800 border-rose-200'
      : n.urgency === 'High'
        ? 'bg-amber-100 text-amber-800 border-amber-200'
        : 'bg-slate-100 text-slate-700 border-slate-200';

    const statusColor = n.status === 'Resolved'
      ? 'bg-emerald-100 text-emerald-800'
      : n.status === 'Verified'
        ? 'bg-sky-100 text-sky-800'
        : 'bg-amber-100 text-amber-800';

    return `
      <div class="border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[11px] font-mono font-bold text-slate-500">${n.id}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-md border ${urgencyColor}">${n.urgency}</span>
            <span class="text-[11px] font-semibold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md">${n.category}</span>
            <span class="text-[11px] text-slate-400">Logged: ${n.date}</span>
          </div>
          <div class="font-bold text-sm text-slate-900">
            ${n.person} <span class="text-xs font-mono font-normal text-slate-500 ml-1">(${n.phone})</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">${n.details}</p>
          <div class="text-[11px] text-slate-500">
            Assigned Volunteer: <strong class="text-slate-700">${n.assignedTo}</strong>
            ${Number(n.amount) > 0 ? ` · Est. Support: <strong class="text-emerald-800">₹${Number(n.amount).toLocaleString('en-IN')}</strong>` : ''}
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <select onchange="updateNeedStatus('${n.id}', this.value)" class="text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 ${statusColor} outline-none cursor-pointer">
            <option value="Pending" ${n.status === 'Pending' ? 'selected' : ''}>Pending Visit</option>
            <option value="Verified" ${n.status === 'Verified' ? 'selected' : ''}>Verified</option>
            <option value="Resolved" ${n.status === 'Resolved' ? 'selected' : ''}>Resolved / Aid Sent</option>
          </select>
          <button onclick="deleteNeed('${n.id}')" title="Delete Entry" class="text-slate-400 hover:text-rose-600 p-1.5"><i class="fa-solid fa-trash-can text-xs"></i></button>
        </div>
      </div>
    `;
  }).join('');
}

function filterCommunityNeeds(category) {
  currentNeedFilter = category;
  document.querySelectorAll('.need-filter-btn').forEach(btn => {
    btn.classList.remove('bg-slate-900', 'text-white');
    btn.classList.add('bg-slate-100', 'text-slate-600');
  });
  const activeBtn = document.getElementById(`need-filter-${category}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-slate-900', 'text-white');
    activeBtn.classList.remove('bg-slate-100', 'text-slate-600');
  }
  renderNeedsList(getActiveCommunity());
}

function addCommunityNeed(e) {
  e.preventDefault();
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) return;

  const newNeed = {
    id: 'N-' + Math.floor(500 + Math.random() * 499),
    person: document.getElementById('needPersonName').value.trim(),
    phone: document.getElementById('needPersonPhone').value.trim(),
    category: document.getElementById('needCategory').value,
    urgency: document.getElementById('needUrgency').value,
    amount: Number(document.getElementById('needAmount').value || 0),
    details: document.getElementById('needDetails').value.trim(),
    assignedTo: document.getElementById('needAssignedTo').value,
    status: 'Pending',
    date: new Date().toISOString().split('T')[0]
  };

  c.needs.unshift(newNeed);
  saveData();
  e.target.reset();
  renderActiveCommunity();
  showToast('Added to Community Khidmat Desk');
}

function updateNeedStatus(needId, newStatus) {
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) {
    renderActiveCommunity();
    return;
  }
  const item = c.needs.find(n => n.id === needId);
  if (item) {
    item.status = newStatus;
    saveData();
    renderActiveCommunity();
    showToast(`Case ${needId} marked ${newStatus}`);
  }
}

function deleteNeed(needId) {
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) return;
  c.needs = c.needs.filter(n => n.id !== needId);
  saveData();
  renderActiveCommunity();
  showToast('Need entry removed');
}

// Modal 1: Community Head Self-Registration
function openNewCommunityModal() {
  document.getElementById('newCommunityModal').classList.remove('hidden');
}

function closeNewCommunityModal() {
  document.getElementById('newCommunityModal').classList.add('hidden');
}

function createCommunityAccount(e) {
  e.preventDefault();
  const state = document.getElementById('newMohallaState').value.trim();
  const codePrefix = state.slice(0, 3).toUpperCase();
  const headName = document.getElementById('headName').value.trim();
  const headPhone = document.getElementById('headPhone').value.trim();
  const headEducation = document.getElementById('headEducation').value.trim();
  const headPin = document.getElementById('headPin').value.trim();

  const newId = `TI-${codePrefix}-${String(communities.length + 1).padStart(2, '0')}`;
  const newAcc = {
    id: newId,
    name: document.getElementById('newMohallaName').value.trim(),
    city: document.getElementById('newMohallaCity').value.trim(),
    state,
    anchor: document.getElementById('newMohallaAnchor').value.trim(),
    households: Number(document.getElementById('newMohallaHouseholds').value || 350),
    profile: {
      graduates: Number(document.getElementById('newGraduates')?.value || 0),
      doctors: Number(document.getElementById('newDoctors')?.value || 0),
      bpl: Number(document.getElementById('newBpl')?.value || 0),
      widows: Number(document.getElementById('newWidows')?.value || 0),
      professionals: 0,
      customLabel: '',
      customValue: 0,
      notes: ''
    },
    zakatBalance: Number(document.getElementById('newMohallaBalance').value || 0),
    headName,
    headPhone,
    pin: headPin,
    kycStatus: 'Pending KYC',
    happenings: [
      {
        id: 'H-INIT-' + Date.now(),
        title: 'Community Center Registered on Takaful India Network',
        type: 'General Announcement',
        date: new Date().toISOString().split('T')[0],
        details: `Center initialized by ${headName} at ${document.getElementById('newMohallaAnchor').value.trim()}.`
      }
    ],
    members: [
      {
        id: 'M-HEAD-' + Date.now(),
        name: headName,
        phone: headPhone,
        education: headEducation,
        designation: 'Community Head / Center Sadr',
        status: 'Community Head'
      }
    ],
    needs: []
  };

  communities.unshift(newAcc);
  unlockedChapters.add(newId);
  saveData();
  populateStateFilter();
  closeNewCommunityModal();
  e.target.reset();
  openCommunityAccount(newAcc.id);
  showToast(`Center created! Save your PIN (${headPin}) to manage your center.`);
}

function deleteCurrentCommunity() {
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) return;
  if (confirm(`Delete Community center "${c.name}" and its roster?`)) {
    communities = communities.filter(item => item.id !== c.id);
    saveData();
    populateStateFilter();
    closeCommunityAccount();
    showToast('Community center deleted');
  }
}

function adjustCommunityFund() {
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) return;
  const val = prompt(`Enter updated Baitul Maal / Zakat balance (₹) for ${c.name}:`, c.zakatBalance);
  if (val !== null && !isNaN(Number(val))) {
    c.zakatBalance = Number(val);
    saveData();
    renderActiveCommunity();
    showToast('Baitul Maal balance updated');
  }
}

// Modal 2: Add / Edit Volunteer Member
function openMemberModal(memberId = null) {
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) return;
  document.getElementById('memberModal').classList.remove('hidden');

  if (memberId) {
    const m = c.members.find(item => item.id === memberId);
    document.getElementById('memberModalTitle').textContent = 'Edit Takaful Volunteer / Fellow';
    document.getElementById('editMemberId').value = m.id;
    document.getElementById('memberName').value = m.name;
    document.getElementById('memberPhone').value = m.phone;
    document.getElementById('memberEducation').value = m.education;
    document.getElementById('memberDesignation').value = m.designation;
    document.getElementById('memberStatus').value = m.status;
  } else {
    document.getElementById('memberModalTitle').textContent = 'Add Takaful Volunteer / Fellow';
    document.getElementById('editMemberId').value = '';
    document.getElementById('memberName').value = '';
    document.getElementById('memberPhone').value = '';
    document.getElementById('memberEducation').value = '';
  }
}

function closeMemberModal() {
  document.getElementById('memberModal').classList.add('hidden');
}

function saveMember(e) {
  e.preventDefault();
  const c = getActiveCommunity();
  if (!c) return;

  const editId = document.getElementById('editMemberId').value;
  const payload = {
    id: editId || 'M-' + Date.now(),
    name: document.getElementById('memberName').value.trim(),
    phone: document.getElementById('memberPhone').value.trim(),
    education: document.getElementById('memberEducation').value.trim(),
    designation: document.getElementById('memberDesignation').value,
    status: document.getElementById('memberStatus').value
  };

  if (editId) {
    const idx = c.members.findIndex(m => m.id === editId);
    if (idx !== -1) c.members[idx] = payload;
    showToast('Member details updated');
  } else {
    c.members.push(payload);
    showToast('Added to Community roster');
  }

  saveData();
  closeMemberModal();
  renderActiveCommunity();
}

function removeMember(memberId) {
  const c = getActiveCommunity();
  if (!c || !verifyChapterAccess(c)) return;
  if (confirm('Remove this volunteer from the Community roster?')) {
    c.members = c.members.filter(m => m.id !== memberId);
    saveData();
    renderActiveCommunity();
    showToast('Member removed');
  }
}

// National Ledger Renderer
function renderLedger(filter) {
  document.querySelectorAll('.ledger-filter').forEach(btn => {
    btn.classList.remove('bg-slate-900', 'text-white');
    btn.classList.add('bg-slate-100', 'text-slate-600');
  });
  const active = document.getElementById(`ledger-btn-${filter}`);
  active.classList.add('bg-slate-900', 'text-white');
  active.classList.remove('bg-slate-100', 'text-slate-600');

  const rows = filter === 'ALL' ? LEDGER_ENTRIES : LEDGER_ENTRIES.filter(e => e.fund === filter);
  document.getElementById('ledger-tbody').innerHTML = rows.map(r => `
    <tr class="hover:bg-slate-50">
      <td class="py-3 px-3 text-xs font-mono text-slate-500">${r.date}</td>
      <td class="py-3 px-3 text-xs font-semibold text-slate-800">${r.chapter}</td>
      <td class="py-3 px-3 text-xs text-slate-600">${r.item}</td>
      <td class="py-3 px-3">
        <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${r.fund === 'ZAKAT' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'}">
          ${r.fund === 'ZAKAT' ? 'Zakat (100% Direct)' : 'Sadaqah / CSR'}
        </span>
      </td>
      <td class="py-3 px-3 text-right font-mono font-bold text-slate-900">₹${r.amount.toLocaleString('en-IN')}</td>
    </tr>
  `).join('');
}

// Govt Scheme Matcher
function checkSchemeEligibility() {
  const profile = document.getElementById('schemeProfile').value;
  const schemesMap = {
    student: [
      { name: 'NSP Post-Matric & Merit-cum-Means Scholarship', benefit: 'Tuition fee reimbursement + maintenance allowance via Direct Benefit Transfer (DBT).', docs: 'Aadhaar, Income Certificate, Previous Marksheet, Bank Passbook' },
      { name: 'State Minority Coaching & Hostel Stipend', benefit: 'Free UPSC/State PSC/NET coaching & monthly hostel grant.', docs: 'Domicile Certificate, Minority Declaration, Graduation/12th Marksheet' }
    ],
    widow: [
      { name: 'Indira Gandhi National Widow Pension Scheme (IGNWPS)', benefit: 'Monthly pension credited directly to single bank account.', docs: 'Husband Death Certificate, BPL/Income Proof, Aadhaar, Bank Account' },
      { name: 'NFSA Antyodaya Anna Yojana (AAY) Ration Card', benefit: '35 kg subsidized/free monthly foodgrains per household.', docs: 'Aadhaar of all family members, Residence Proof' }
    ],
    vendor: [
      { name: 'PM SVANidhi Micro-Credit Facility', benefit: 'Collateral-free working capital loans (₹10,000 → ₹20,000 → ₹50,000) with 7% interest subsidy.', docs: 'Aadhaar-linked Mobile, Vending Certificate / ULB Letter of Recommendation' },
      { name: 'e-Shram Unorganized Worker Card', benefit: '₹2 Lakh accidental insurance cover & priority disaster relief.', docs: 'Aadhaar, Bank Account, Active Mobile Number' }
    ],
    medical: [
      { name: 'Ayushman Bharat (PM-JAY) Golden Card', benefit: '₹5 Lakh/year cashless secondary & tertiary hospitalization across empanelled hospitals.', docs: 'Ration Card / PM-JAY Family ID, Aadhaar e-KYC' },
      { name: 'PM Bhartiya Janaushadhi Kendra Access', benefit: '50%–80% cheaper generic medicines for chronic diabetes, cardiac & renal care.', docs: 'Doctor Prescription' }
    ]
  };

  const list = schemesMap[profile] || [];
  document.getElementById('schemeResults').innerHTML = list.map(s => `
    <div class="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200">
      <div class="font-bold text-xs text-sky-950">${s.name}</div>
      <p class="text-xs text-slate-700 mt-1">${s.benefit}</p>
      <div class="text-[11px] text-sky-800 mt-1.5"><strong>Required Docs:</strong> ${s.docs}</div>
    </div>
  `).join('');
}

// Initialize App
loadData();
populateStateFilter();
renderCommunityCards();
