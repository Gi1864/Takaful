const STORAGE_KEY = 'mohalla_mitra_accounts_v2';

const DEFAULT_COMMUNITIES = [
  {
    id: 'MH-DEL-01',
    name: 'Batla House & Okhla Vihar Cluster',
    city: 'New Delhi',
    state: 'Delhi',
    anchor: 'Noor Masjid Welfare Room, Jamia Nagar',
    households: 480,
    zakatBalance: 142500,
    members: [
      { id: 'M1', name: 'Zaid Siddiqui', phone: '+91 98114 22910', education: 'M.A. Social Work (Jamia)', designation: 'Paid Mohalla Fellow (Full Triage)', status: 'Paid Fellow' },
      { id: 'M2', name: 'Adv. Farah Naaz', phone: '+91 98710 55412', education: 'B.A. LL.B. (Hons)', designation: 'Community Legal Paralegal', status: 'Paid Fellow' },
      { id: 'M3', name: 'Dr. Imran Qureshi', phone: '+91 99102 33819', education: 'MBBS, MD (General Medicine)', designation: 'Medical & Hospital Desk Coordinator', status: 'Active Volunteer' },
      { id: 'M4', name: 'Rukhsana Parveen', phone: '+91 98188 71204', education: 'M.A. Sociology', designation: "Women's Wing & Widow Welfare Lead", status: 'Active Volunteer' },
      { id: 'M5', name: 'Haji Abdul Mateen', phone: '+91 98110 60491', education: 'B.Com (Retd. Bank Officer)', designation: 'Baitul Maal Treasurer & Auditor', status: 'Advisory Panel' },
      { id: 'M6', name: 'Maulana Salman Nadwi', phone: '+91 99581 12098', education: 'Alimiyat & Fazil (Nadwatul Ulama)', designation: 'Masjid Elder & Verification Advisor', status: 'Advisory Panel' },
      { id: 'M7', name: 'Ayaan Khan', phone: '+91 88004 91234', education: 'B.Tech Computer Science', designation: 'Haqdar Govt Schemes Coordinator', status: 'Active Volunteer' }
    ],
    needs: [
      { id: 'N-101', person: 'Saira Bano (Widow, 3 Children)', phone: '98119XXXXX', category: 'Food / Ration', urgency: 'High', amount: 2800, details: 'Monthly Zakat ration kit + school uniform assistance verified via home visit.', assignedTo: 'Rukhsana Parveen', status: 'Verified', date: '2026-11-28' },
      { id: 'N-102', person: 'Mohammad Irfan (Auto Driver)', phone: '99104XXXXX', category: 'Medical Aid', urgency: 'Critical', amount: 8500, details: 'Urgent gallbladder surgery diagnostic & Ayushman Bharat PM-JAY card activation at Safdarjung.', assignedTo: 'Dr. Imran Qureshi', status: 'Pending', date: '2026-11-30' },
      { id: 'N-103', person: 'Shabnam & 4 Street Vendors', phone: '98712XXXXX', category: 'Govt Scheme / Education', urgency: 'Routine', amount: 0, details: 'PM SVANidhi ₹10,000 working capital loan & e-Shram registration at Friday Helpdesk.', assignedTo: 'Ayaan Khan', status: 'Resolved', date: '2026-11-24' }
    ]
  },
  {
    id: 'MH-BIH-02',
    name: 'Paschim Pali & Line Para Cluster',
    city: 'Kishanganj',
    state: 'Bihar',
    anchor: 'Markazi Masjid Community Hall, Kishanganj',
    households: 420,
    zakatBalance: 96000,
    members: [
      { id: 'M21', name: 'Kamran Alam', phone: '+91 94312 88410', education: 'M.A. Economics', designation: 'Paid Mohalla Fellow (Full Triage)', status: 'Paid Fellow' },
      { id: 'M22', name: 'Adv. Nazia Tabassum', phone: '+91 99342 11904', education: 'LL.B. (Patna University)', designation: 'Community Legal Paralegal', status: 'Paid Fellow' },
      { id: 'M23', name: 'Tarique Anwar', phone: '+91 91234 77612', education: 'M.Com, CA Inter', designation: 'Baitul Maal Treasurer & Auditor', status: 'Active Volunteer' },
      { id: 'M24', name: 'Dr. Shamim Akhtar', phone: '+91 94310 55219', education: 'BUMS, Diploma in Public Health', designation: 'Medical & Hospital Desk Coordinator', status: 'Active Volunteer' },
      { id: 'M25', name: 'Nusrat Jahan', phone: '+91 82104 66391', education: 'B.Ed., M.A. Urdu', designation: "Women's Wing & Widow Welfare Lead", status: 'Active Volunteer' },
      { id: 'M26', name: 'Master Rafiqul Islam', phone: '+91 94318 20941', education: 'M.Sc. (Retd. Headmaster)', designation: 'Masjid Elder & Verification Advisor', status: 'Advisory Panel' }
    ],
    needs: [
      { id: 'N-201', person: 'Abdul Gaffar (Elderly, 68)', phone: '94314XXXXX', category: 'Govt Scheme / Education', urgency: 'High', amount: 0, details: 'Bihar Vridhjan Pension & NFSA Ration Card biometric update pending at Block Office.', assignedTo: 'Kamran Alam', status: 'Verified', date: '2026-11-29' },
      { id: 'N-202', person: 'Nasreen Khatoon (Tailor)', phone: '91231XXXXX', category: 'Food / Ration', urgency: 'Routine', amount: 3500, details: 'Qard-e-Hasana interest-free micro-loan to repair commercial sewing machine.', assignedTo: 'Tarique Anwar', status: 'Pending', date: '2026-11-30' }
    ]
  },
  {
    id: 'MH-UP-03',
    name: 'Maulviganj & Aminabad Welfare Circle',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    anchor: 'Chhoti Masjid Reading Room, Maulviganj',
    households: 510,
    zakatBalance: 185000,
    members: [
      { id: 'M31', name: 'Hamza Rizvi', phone: '+91 94150 78123', education: 'MSW (Lucknow University)', designation: 'Paid Mohalla Fellow (Full Triage)', status: 'Paid Fellow' },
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
    id: 'MH-MH-04',
    name: 'Kausa & Amrut Nagar Baitul Maal',
    city: 'Mumbra (Thane)',
    state: 'Maharashtra',
    anchor: 'Al-Falah Community Center, Kausa',
    households: 620,
    zakatBalance: 240000,
    members: [
      { id: 'M41', name: 'Bilal Shaikh', phone: '+91 98204 55109', education: 'M.Com (Mumbai University)', designation: 'Paid Mohalla Fellow (Full Triage)', status: 'Paid Fellow' },
      { id: 'M42', name: 'Adv. Sameer Pathan', phone: '+91 98672 31094', education: 'B.L.S. LL.B.', designation: 'Community Legal Paralegal', status: 'Paid Fellow' },
      { id: 'M43', name: 'Dr. Nilofer Ansari', phone: '+91 98219 44812', education: 'BHMS', designation: 'Medical & Hospital Desk Coordinator', status: 'Active Volunteer' },
      { id: 'M44', name: 'Sadiya Momin', phone: '+91 98921 77401', education: 'M.Sc. IT', designation: 'Haqdar Govt Schemes Coordinator', status: 'Active Volunteer' },
      { id: 'M45', name: 'Haji Yusuf Merchant', phone: '+91 98201 10293', education: 'B.A. (Textile Trader)', designation: 'Baitul Maal Treasurer & Auditor', status: 'Advisory Panel' }
    ],
    needs: [
      { id: 'N-401', person: '14 Minority College Students', phone: '98671XXXXX', category: 'Govt Scheme / Education', urgency: 'Routine', amount: 15000, details: 'NSP Post-Matric Scholarship biometric verification + Zakat exam fee bridge.', assignedTo: 'Sadiya Momin', status: 'Resolved', date: '2026-11-26' }
    ]
  }
];

const LEDGER_ENTRIES = [
  { date: '2026-11-30', chapter: 'Batla House (Delhi)', item: 'Monthly Ration Kits (18 Zakat-eligible widows)', fund: 'ZAKAT', amount: 45000 },
  { date: '2026-11-29', chapter: 'National HQ (CSR)', item: 'Nov Stipends — 4 Paid Mohalla Fellows & Paralegals', fund: 'SADAQAH', amount: 32000 },
  { date: '2026-11-28', chapter: 'Kausa Mumbra (MH)', item: 'Emergency Dialysis & Diagnostic Vouchers (6 patients)', fund: 'ZAKAT', amount: 28500 },
  { date: '2026-11-27', chapter: 'Kishanganj (Bihar)', item: 'Friday Haqdar Camp Portable Printer & Internet Kit', fund: 'SADAQAH', amount: 9200 },
  { date: '2026-11-25', chapter: 'Maulviganj Lucknow (UP)', item: 'District Court Bail & Legal Aid Clinic Retainer', fund: 'SADAQAH', amount: 15000 },
  { date: '2026-11-22', chapter: 'Kausa Mumbra (MH)', item: 'College Fee Scholarships (12 Undergraduate Students)', fund: 'ZAKAT', amount: 64000 }
];

let communities = [];
let activeCommunityId = null;
let currentNeedFilter = 'ALL';

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      communities = JSON.parse(saved);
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
  if (confirm('Reset all Mohalla accounts, rosters, and needs back to default demo data?')) {
    communities = JSON.parse(JSON.stringify(DEFAULT_COMMUNITIES));
    saveData();
    if (activeCommunityId) {
      closeCommunityAccount();
    }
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

// Navigation Tabs
function switchTab(tab) {
  ['communities', 'overview', 'citizen'].forEach(t => {
    document.getElementById(`view-${t}`).classList.add('hidden');
    const btn = document.getElementById(`tab-${t}`);
    btn.classList.remove('bg-emerald-700', 'text-white', 'shadow-sm');
    btn.classList.add('text-slate-600');
  });
  document.getElementById(`view-${tab}`).classList.remove('hidden');
  const activeBtn = document.getElementById(`tab-${tab}`);
  activeBtn.classList.add('bg-emerald-700', 'text-white', 'shadow-sm');
  activeBtn.classList.remove('text-slate-600');

  if (tab === 'overview') renderLedger('ALL');
  if (tab === 'citizen') checkSchemeEligibility();
}

// Directory Rendering
function populateStateFilter() {
  const select = document.getElementById('stateFilter');
  const states = [...new Set(communities.map(c => c.state))].sort();
  select.innerHTML = '<option value="ALL">All States / Regions</option>' +
    states.map(s => `<option value="${s}">${s}</option>`).join('');
}

function renderDirectoryKPIs() {
  const totalAccounts = communities.length;
  const totalVolunteers = communities.reduce((sum, c) => sum + c.members.length, 0);
  const openNeeds = communities.reduce((sum, c) => sum + c.needs.filter(n => n.status !== 'Resolved').length, 0);
  const totalZakat = communities.reduce((sum, c) => sum + Number(c.zakatBalance || 0), 0);

  document.getElementById('directory-kpis').innerHTML = `
    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div class="text-xs font-semibold text-slate-500">Registered Mohallas</div>
      <div class="text-2xl font-bold text-slate-900 mt-1">${totalAccounts}</div>
      <div class="text-[11px] text-emerald-700 font-medium mt-1">Active Neighborhood Accounts</div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div class="text-xs font-semibold text-slate-500">Volunteers &amp; Fellows</div>
      <div class="text-2xl font-bold text-slate-900 mt-1">${totalVolunteers}</div>
      <div class="text-[11px] text-sky-700 font-medium mt-1">Verified Ground Roster</div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div class="text-xs font-semibold text-slate-500">Active Community Needs</div>
      <div class="text-2xl font-bold text-amber-700 mt-1">${openNeeds}</div>
      <div class="text-[11px] text-slate-500 mt-1">Pending / Verified Cases</div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div class="text-xs font-semibold text-slate-500">Combined Zakat Corpus</div>
      <div class="text-2xl font-bold text-emerald-800 mt-1">₹${totalZakat.toLocaleString('en-IN')}</div>
      <div class="text-[11px] text-emerald-700 font-medium mt-1">100% Ring-Fenced Relief</div>
    </div>
  `;
}

function renderCommunityCards() {
  renderDirectoryKPIs();
  const query = document.getElementById('communitySearch').value.toLowerCase().trim();
  const stateVal = document.getElementById('stateFilter').value;

  const filtered = communities.filter(c => {
    const matchesState = stateVal === 'ALL' || c.state === stateVal;
    const matchesQuery = !query ||
      c.name.toLowerCase().includes(query) ||
      c.city.toLowerCase().includes(query) ||
      c.state.toLowerCase().includes(query) ||
      c.anchor.toLowerCase().includes(query);
    return matchesState && matchesQuery;
  });

  const grid = document.getElementById('community-cards-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">No Mohalla accounts match your search. Click <strong>Register New Mohalla Account</strong> to create one.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => {
    const openCount = c.needs.filter(n => n.status !== 'Resolved').length;
    const criticalCount = c.needs.filter(n => n.urgency === 'Critical' && n.status !== 'Resolved').length;
    const previewMembers = c.members.slice(0, 3).map(m => m.name).join(', ');

    return `
      <div onclick="openCommunityAccount('${c.id}')" class="bg-white rounded-2xl border border-slate-200 hover:border-emerald-500 p-5 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between group">
        <div>
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">${c.id}</span>
              <span class="text-[11px] font-semibold text-slate-500 ml-1.5">${c.city}, ${c.state}</span>
            </div>
            ${criticalCount > 0
              ? `<span class="text-[11px] font-bold bg-rose-100 text-rose-700 px-2.5 py-0.5 rounded-full"><i class="fa-solid fa-triangle-exclamation mr-1"></i>${criticalCount} Critical SOS</span>`
              : `<span class="text-[11px] font-semibold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full">${c.households} Households</span>`
            }
          </div>
          <h3 class="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition mt-2.5">${c.name}</h3>
          <p class="text-xs text-slate-500 mt-1"><i class="fa-solid fa-mosque text-emerald-700 mr-1.5"></i>${c.anchor}</p>
        </div>

        <div class="mt-4 pt-4 border-t border-slate-100 space-y-3">
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-600"><strong class="text-slate-900">${c.members.length}</strong> Volunteers &amp; Fellows</span>
            <span class="text-slate-600"><strong class="text-amber-700">${openCount}</strong> Open Needs</span>
            <span class="font-bold text-emerald-800">₹${Number(c.zakatBalance).toLocaleString('en-IN')}</span>
          </div>
          <div class="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2 text-[11px] text-slate-600">
            <span class="truncate pr-2"><strong class="text-slate-700">Team:</strong> ${previewMembers || 'No members yet'}${c.members.length > 3 ? ` +${c.members.length - 3} more` : ''}</span>
            <span class="font-bold text-emerald-700 shrink-0 group-hover:translate-x-0.5 transition">Open Account <i class="fa-solid fa-arrow-right ml-1"></i></span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Single Community Account View
function openCommunityAccount(id) {
  activeCommunityId = id;
  currentNeedFilter = 'ALL';
  document.getElementById('community-directory-view').classList.add('hidden');
  document.getElementById('community-detail-view').classList.remove('hidden');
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
  return communities.find(c => c.id === activeCommunityId);
}

function renderActiveCommunity() {
  const c = getActiveCommunity();
  if (!c) return;

  const openNeeds = c.needs.filter(n => n.status !== 'Resolved').length;
  document.getElementById('detail-account-code').textContent = c.id;
  document.getElementById('detail-mohalla-name').textContent = c.name;
  document.getElementById('detail-state-badge').textContent = `${c.city}, ${c.state}`;
  document.getElementById('detail-anchor-info').innerHTML = `<i class="fa-solid fa-location-dot text-emerald-700 mr-1.5"></i>Anchor Hub: <strong>${c.anchor}</strong>`;
  document.getElementById('detail-stat-members').textContent = c.members.length;
  document.getElementById('detail-stat-open').textContent = openNeeds;
  document.getElementById('detail-stat-balance').textContent = `₹${Number(c.zakatBalance).toLocaleString('en-IN')}`;
  document.getElementById('detail-households-info').innerHTML = `<i class="fa-solid fa-house-user text-slate-400 mr-1.5"></i>Coverage Area: <strong>${c.households} Households</strong> · Strictly non-cash vendor/DBT relief protocol`;

  // Populate assignee dropdown in the Needs Desk form
  const assignSelect = document.getElementById('needAssignedTo');
  assignSelect.innerHTML = c.members.length > 0
    ? c.members.map(m => `<option value="${m.name}">Assign: ${m.name}</option>`).join('')
    : '<option value="Unassigned">Assign: Committee</option>';

  renderMembersTable(c);
  renderNeedsList(c);
}

function renderMembersTable(c) {
  const tbody = document.getElementById('detail-members-tbody');
  if (c.members.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-xs text-slate-500">No volunteers added yet. Click <strong>Add Volunteer / Member</strong> to build this Mohalla's 5–10 person roster.</td></tr>`;
    return;
  }

  tbody.innerHTML = c.members.map((m, idx) => {
    const badgeClass = m.status === 'Paid Fellow'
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
  if (!c) return;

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
  showToast('Added to Mohalla Needs Desk');
}

function updateNeedStatus(needId, newStatus) {
  const c = getActiveCommunity();
  const item = c?.needs.find(n => n.id === needId);
  if (item) {
    item.status = newStatus;
    saveData();
    renderActiveCommunity();
    showToast(`Case ${needId} marked ${newStatus}`);
  }
}

function deleteNeed(needId) {
  const c = getActiveCommunity();
  if (!c) return;
  c.needs = c.needs.filter(n => n.id !== needId);
  saveData();
  renderActiveCommunity();
  showToast('Need entry removed');
}

// Modals: Register New Community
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
  const newAcc = {
    id: `MH-${codePrefix}-${String(communities.length + 1).padStart(2, '0')}`,
    name: document.getElementById('newMohallaName').value.trim(),
    city: document.getElementById('newMohallaCity').value.trim(),
    state,
    anchor: document.getElementById('newMohallaAnchor').value.trim(),
    households: Number(document.getElementById('newMohallaHouseholds').value || 300),
    zakatBalance: Number(document.getElementById('newMohallaBalance').value || 0),
    members: [],
    needs: []
  };
  communities.unshift(newAcc);
  saveData();
  populateStateFilter();
  closeNewCommunityModal();
  e.target.reset();
  openCommunityAccount(newAcc.id);
  showToast(`Created ${newAcc.name}`);
}

function deleteCurrentCommunity() {
  const c = getActiveCommunity();
  if (!c) return;
  if (confirm(`Delete Mohalla account "${c.name}" and its roster?`)) {
    communities = communities.filter(item => item.id !== c.id);
    saveData();
    populateStateFilter();
    closeCommunityAccount();
    showToast('Mohalla account deleted');
  }
}

function adjustCommunityFund() {
  const c = getActiveCommunity();
  if (!c) return;
  const val = prompt(`Enter updated Zakat / Baitul Maal balance (₹) for ${c.name}:`, c.zakatBalance);
  if (val !== null && !isNaN(Number(val))) {
    c.zakatBalance = Number(val);
    saveData();
    renderActiveCommunity();
    showToast('Zakat balance updated');
  }
}

// Modals: Add / Edit Volunteer Member
function openMemberModal(memberId = null) {
  const c = getActiveCommunity();
  if (!c) return;
  document.getElementById('memberModal').classList.remove('hidden');

  if (memberId) {
    const m = c.members.find(item => item.id === memberId);
    document.getElementById('memberModalTitle').textContent = 'Edit Volunteer / Fellow Details';
    document.getElementById('editMemberId').value = m.id;
    document.getElementById('memberName').value = m.name;
    document.getElementById('memberPhone').value = m.phone;
    document.getElementById('memberEducation').value = m.education;
    document.getElementById('memberDesignation').value = m.designation;
    document.getElementById('memberStatus').value = m.status;
  } else {
    document.getElementById('memberModalTitle').textContent = 'Add Community Volunteer / Fellow';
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
    showToast('Added to Mohalla roster');
  }

  saveData();
  closeMemberModal();
  renderActiveCommunity();
}

function removeMember(memberId) {
  const c = getActiveCommunity();
  if (!c) return;
  if (confirm('Remove this volunteer from the Mohalla roster?')) {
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
