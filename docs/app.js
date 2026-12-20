const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

// --- 0. Visual Architecture Gallery ---
let visId = 'journey';
const VIS_PLATES = [
  { id: 'journey', lbl: 'End-to-End 4-Layer Journey', src: 'assets/four_layer_journey.png', cap: 'Traces Layers 1–4 from copper/fiber/radio signals through MAC switching, IP subnetting, NAT/PAT, TCP/UDP ports, and stateful firewalls.' },
  { id: 'osi7', lbl: 'OSI 7-Layer Stack', src: 'assets/osi_7_layers.png', cap: 'Isometric 7-layer OSI architecture showing PDU responsibilities from Layer 1 Physical up to Layer 7 Application.' },
  { id: 'compare', lbl: 'OSI vs TCP/IP Diagram', src: 'assets/osi_vs_tcpip.jpg', cap: 'Visual mapping between conceptual 7-layer OSI and practical 4-layer TCP/IP protocols (HTTP, DNS, TCP/UDP, IP, MAC).' },
  { id: 'table', lbl: 'OSI vs TCP/IP Comparison Table', src: 'assets/osi_vs_tcpip_table.jpg', cap: 'Side-by-side summary comparing ISO OSI vs DoD TCP/IP standards, design approach, usage, and complexity.' },
];
function renderVis() {
  document.getElementById('visTabs').innerHTML = VIS_PLATES.map((v) => `<button type="button" class="seg-btn ${v.id === visId ? 'active' : ''}" data-id="${v.id}">${v.lbl}</button>`).join('');
  document.getElementById('visTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { visId = b.dataset.id; renderVis(); }));
  const cur = VIS_PLATES.find((v) => v.id === visId);
  document.getElementById('visStage').innerHTML = `<img class="plate-img" src="${cur.src}" alt="${cur.lbl}">`;
  document.getElementById('visCaption').textContent = cur.cap;
}

// --- 0B. Embedded Scrollable PDF Slide Decks ---
let deckId = 'arch';
const PDF_DECKS = [
  { id: 'arch', lbl: 'Computer Networking Architecture', src: 'assets/Computer_Networking_Architecture.pdf', desc: 'Full architecture deck covering physical/link layers, routing, VLANs, and security.' },
  { id: 'encap', lbl: 'Network Data Encapsulation', src: 'assets/Network_Data_Encapsulation.pdf', desc: 'Step-by-step encapsulation & decapsulation from application data to bits.' },
];
function renderDecks() {
  document.getElementById('deckTabs').innerHTML = PDF_DECKS.map((d) => `<button type="button" class="seg-btn ${d.id === deckId ? 'active' : ''}" data-id="${d.id}">${d.lbl}</button>`).join('');
  document.getElementById('deckTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { deckId = b.dataset.id; renderDecks(); }));
  const cur = PDF_DECKS.find((d) => d.id === deckId);
  document.getElementById('deckActions').innerHTML = `<span style="color:var(--muted);">${cur.desc}</span> <a class="btn-outline" href="${cur.src}" target="_blank" rel="noopener">Open / Download PDF ↗</a>`;
  document.getElementById('deckViewer').innerHTML = `<iframe src="${cur.src}" title="${cur.lbl}" style="width:100%;height:640px;border:1px solid var(--border);border-radius:8px;background:#ffffff;"></iframe>`;
}

// --- 1. Live Binary & Magic Number Subnet Calculator ---
function ipToInt(ipStr) {
  const parts = ipStr.split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) return null;
  return (((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0);
}
function intToIp(n) {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}
function renderSubnet() {
  const raw = (document.getElementById('subInput').value || '').trim();
  const [ipStr, prefStr] = raw.split('/');
  const prefix = Number(prefStr);
  const ipInt = ipToInt(ipStr || '');
  if (ipInt === null || Number.isNaN(prefix) || prefix < 1 || prefix > 30) {
    document.getElementById('subCards').innerHTML = `<div class="card"><strong>Invalid CIDR</strong><span>Use format like <code>192.168.1.54/28</code> (prefix /1 to /30).</span></div>`;
    return;
  }
  const maskInt = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
  const wildInt = (~maskInt) >>> 0;
  const netInt = (ipInt & maskInt) >>> 0;
  const bcastInt = (netInt | wildInt) >>> 0;
  const hostBits = 32 - prefix;
  const totalIps = 2 ** hostBits;
  const usable = Math.max(0, totalIps - 2);
  const ipOcts = intToIp(ipInt).split('.').map(Number);
  const maskOcts = intToIp(maskInt).split('.').map(Number);
  let octIdx = maskOcts.findIndex((o) => o !== 0 && o !== 255);
  if (octIdx === -1) octIdx = Math.min(3, Math.floor((prefix - 1) / 8));
  const interesting = maskOcts[octIdx];
  const magic = 256 - interesting;
  const octLabels = ['1st', '2nd', '3rd', '4th'];
  const octRows = ipOcts.map((octVal, oIdx) => {
    const maskVal = maskOcts[oIdx];
    const netCount = Math.max(0, Math.min(8, prefix - oIdx * 8));
    const binStr = octVal.toString(2).padStart(8, '0');
    const y = 40 + oIdx * 34;
    const tag = netCount === 8 ? 'ALL NET' : netCount === 0 ? 'ALL HOST' : `SPLIT · Magic ${256 - maskVal}`;
    const tagCol = netCount === 8 ? '#38bdf8' : netCount === 0 ? '#f87171' : '#fbbf24';
    const boxes = [...binStr].map((b, i) => {
      const isNet = i < netCount;
      const fill = isNet ? 'rgba(56,189,248,0.22)' : 'rgba(248,113,113,0.22)';
      const stroke = isNet ? '#38bdf8' : '#f87171';
      return `<rect x="${126 + i * 24}" y="${y}" width="21" height="22" rx="4" fill="${fill}" stroke="${stroke}"/><text x="${136.5 + i * 24}" y="${y + 15}" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${b}</text>`;
    }).join('');
    return `<text x="8" y="${y + 15}" fill="var(--muted)" font-size="10">${octLabels[oIdx]}: IP ${octVal}</text><text x="72" y="${y + 15}" fill="${tagCol}" font-size="10" font-weight="700">/${maskVal}</text>${boxes}<text x="322" y="${y + 15}" fill="${tagCol}" font-size="9.5" font-weight="700">${tag}</text>`;
  }).join('');

  document.getElementById('subSvg').innerHTML = `
    <svg viewBox="0 0 420 184">
      <text x="8" y="16" fill="var(--text)" font-size="11" font-weight="700">All 4 Octets (32 Bits) · Magic Number = 256 − ${interesting} = ${magic} (${octLabels[octIdx]} octet)</text>
      <text x="8" y="30" fill="var(--muted)" font-size="9.5">Blue = Network (locked) · Red = Host (changeable for IPs in this subnet)</text>
      ${octRows}
    </svg>`;

  document.getElementById('subCards').innerHTML = [
    ['Network Address', `${intToIp(netInt)}<br><small style="color:var(--muted);">First IP — identifies the subnet (all host bits = 0; reserved).</small>`],
    ['Broadcast Address', `${intToIp(bcastInt)}<br><small style="color:var(--muted);">Last IP — reaches every device in subnet (all host bits = 1; reserved).</small>`],
    ['Usable IP Range', `${intToIp(netInt + 1)} – ${intToIp(bcastInt - 1)}<br><small style="color:var(--muted);"><strong>${usable.toLocaleString()} usable</strong> out of ${totalIps.toLocaleString()} total IPs.</small>`],
    ['Total vs Usable IPs (2^h)', `${totalIps.toLocaleString()} total · ${usable.toLocaleString()} usable<br><small style="color:var(--muted);">h = ${hostBits} host bits (subtract 2 for Network + Broadcast).</small>`],
    ['Subnet Mask', `${intToIp(maskInt)}<br><small style="color:var(--muted);">Splits IP into ${prefix} Network bits and ${hostBits} Host bits.</small>`],
    ['Wildcard Mask (ACL)', `${intToIp(wildInt)}<br><small style="color:var(--muted);">Inverse mask (255 − mask) used in Cisco ACL/OSPF rules.</small>`],
  ].map(([k, v]) => `<div class="card"><strong>${k}</strong><span>${v}</span></div>`).join('');
}
document.getElementById('subInput').addEventListener('input', renderSubnet);
document.querySelectorAll('.sub-preset').forEach((b) => b.addEventListener('click', () => {
  document.getElementById('subInput').value = b.dataset.v;
  renderSubnet();
}));

// --- 2. OSPF Cost Simulator ---
let refBw = 10000;
function renderOspf() {
  document.getElementById('ospfTabs').innerHTML = [100, 1000, 10000].map((v) => `<button type="button" class="seg-btn ${refBw === v ? 'active' : ''}" data-v="${v}">Ref ${v}M</button>`).join('');
  document.getElementById('ospfTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { refBw = Number(b.dataset.v); renderOspf(); }));

  const links = [['FastEthernet 100M', 100], ['Gigabit 1G', 1000], ['10-Gigabit 10G', 10000]];
  const maxCost = Math.max(1, ...links.map(([, bw]) => Math.max(1, Math.floor(refBw / bw))));
  const bars = links.map(([lbl, bw], i) => {
    const cost = Math.max(1, Math.floor(refBw / bw));
    const w = Math.max(12, (cost / maxCost) * 210);
    const y = 34 + i * 38;
    const col = cost === 1 && refBw === 100 ? '#fb923c' : '#38bdf8';
    return `<text x="6" y="${y + 16}" fill="var(--muted)" font-size="11">${lbl}</text><rect x="132" y="${y}" width="${w.toFixed(1)}" height="22" rx="4" fill="${col}"/><text x="${(140 + w).toFixed(1)}" y="${y + 15}" fill="var(--text)" font-size="11" font-weight="700">Cost = ${cost}</text>`;
  }).join('');
  document.getElementById('ospfSvg').innerHTML = `<svg viewBox="0 0 400 155"><text x="6" y="14" fill="var(--text)" font-size="11" font-weight="700">OSPF Cost = ${refBw} Mbps ÷ Interface BW (Lower = Preferred)</text>${bars}</svg>`;
  document.getElementById('ospfMeta').textContent = refBw === 100
    ? 'Warning: Default 100 Mbps ties 100M, 1G & 10G all at Cost = 1!'
    : `Tuned (${refBw} Mbps): Faster interfaces cleanly receive lower preferred OSPF cost.`;
}

// --- 3. Standard ACL First-Match & Implicit Deny ---
function renderAcl() {
  const src = document.getElementById('aclIp').value;
  const hasPermitAny = document.getElementById('aclPermitAny').checked;
  const rules = [
    { seq: 5, txt: '5 permit host 192.168.10.2', action: 'permit', match: (ip) => ip === '192.168.10.2' },
    { seq: 10, txt: '10 deny 192.168.10.0 0.0.0.255', action: 'deny', match: (ip) => ip.startsWith('192.168.10.') },
  ];
  if (hasPermitAny) rules.push({ seq: 20, txt: '20 permit any', action: 'permit', match: () => true });
  rules.push({ seq: 999, txt: '[implicit] deny any', action: 'deny', match: () => true });

  let matched = false;
  document.getElementById('aclTrace').innerHTML = rules.map((r) => {
    let cls = 'acl-row';
    let badge = 'checked';
    if (!matched && r.match(src)) {
      matched = true;
      cls += ` ${r.action}`;
      badge = `MATCH → ${r.action.toUpperCase()}`;
    } else if (matched) {
      badge = 'skipped';
    }
    return `<div class="${cls}"><span>${r.txt}</span><strong>${badge}</strong></div>`;
  }).join('');
}
document.getElementById('aclIp').addEventListener('change', renderAcl);
document.getElementById('aclPermitAny').addEventListener('change', renderAcl);

// --- 4. NGFW Stateful Inspection & DPI ---
let fwMode = 'ngfw';
const FW_MODES = [
  {
    id: 'stateless', lbl: 'Stateless ACL',
    svg: () => `<svg viewBox="0 0 400 140"><text x="8" y="16" fill="var(--muted)" font-size="11">Stateless Packet Filter: No Session Memory</text><rect x="16" y="42" width="84" height="54" rx="6" fill="rgba(56,189,248,0.16)" stroke="#38bdf8"/><text x="58" y="72" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">LAN PC</text><rect x="158" y="34" width="84" height="72" rx="6" fill="rgba(251,146,60,0.16)" stroke="#fb923c"/><text x="200" y="68" text-anchor="middle" fill="#fb923c" font-size="10.5" font-weight="700">L3/L4 ACL</text><text x="200" y="84" text-anchor="middle" fill="var(--muted)" font-size="9">No state!</text><rect x="300" y="42" width="84" height="54" rx="6" fill="rgba(148,163,184,0.14)" stroke="var(--border)"/><text x="342" y="72" text-anchor="middle" fill="var(--text)" font-size="11">Web Server</text><line x1="100" y1="58" x2="158" y2="58" stroke="#34d399" stroke-width="2"/><line x1="300" y1="80" x2="242" y2="80" stroke="#f87171" stroke-width="2" stroke-dasharray="4,3"/></svg>`,
    cards: [['No Session Table', 'Evaluates every packet alone — forgets outbound requests.'], ['Risky Return Rules', 'Requires broad inbound rules to let web replies return.']],
  },
  {
    id: 'stateful', lbl: 'Stateful Firewall',
    svg: () => `<svg viewBox="0 0 400 140"><text x="8" y="16" fill="var(--muted)" font-size="11">Stateful Zone Firewall: Tracks Active Session Table</text><rect x="16" y="42" width="84" height="54" rx="6" fill="rgba(56,189,248,0.16)" stroke="#38bdf8"/><text x="58" y="72" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Trusted Zone</text><rect x="148" y="28" width="104" height="84" rx="6" fill="rgba(52,211,153,0.16)" stroke="#34d399"/><text x="200" y="64" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Session Table</text><text x="200" y="82" text-anchor="middle" fill="var(--muted)" font-size="9">Src/Dst IP + Ports</text><rect x="300" y="42" width="84" height="54" rx="6" fill="rgba(251,146,60,0.14)" stroke="#fb923c"/><text x="342" y="72" text-anchor="middle" fill="#fb923c" font-size="11" font-weight="700">Untrusted WAN</text><line x1="100" y1="58" x2="300" y2="58" stroke="#34d399" stroke-width="2.5"/><line x1="300" y1="84" x2="100" y2="84" stroke="#38bdf8" stroke-width="2.5"/></svg>`,
    cards: [['Dynamic Return Allowance', 'Matches server replies directly against outbound session state.'], ['Zone Policies', 'Allows intra-zone traffic; enforces explicit policy between Trusted & WAN.']],
  },
  {
    id: 'ngfw', lbl: 'NGFW + TLS DPI',
    svg: () => `<svg viewBox="0 0 400 140"><text x="8" y="16" fill="var(--muted)" font-size="11">Next-Gen Firewall: TLS Decrypt → L7 App ID / IPS / User ID</text><rect x="14" y="42" width="76" height="54" rx="6" fill="rgba(56,189,248,0.16)" stroke="#38bdf8"/><text x="52" y="72" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">Client</text><rect x="116" y="24" width="168" height="92" rx="8" fill="rgba(167,139,250,0.16)" stroke="#a78bfa"/><text x="200" y="48" text-anchor="middle" fill="#a78bfa" font-size="11" font-weight="700">NGFW Inspection Engine</text><text x="200" y="68" text-anchor="middle" fill="var(--text)" font-size="9.5">1. Decrypt HTTPS (TLS Proxy)</text><text x="200" y="84" text-anchor="middle" fill="var(--text)" font-size="9.5">2. IPS · Antivirus · URL Filter</text><text x="200" y="100" text-anchor="middle" fill="var(--text)" font-size="9.5">3. App ID (L7) + AD User ID</text><rect x="310" y="42" width="76" height="54" rx="6" fill="rgba(52,211,153,0.16)" stroke="#34d399"/><text x="348" y="72" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">HTTPS Site</text></svg>`,
    cards: [['Layer-7 App ID (DPI)', 'Detects Discord or YouTube uploads even when disguised on Port 443.'], ['HTTPS TLS Inspection', 'Terminates client TLS, scans decrypted payload, re-encrypts with enterprise CA.']],
  },
];
function renderFw() {
  document.getElementById('fwTabs').innerHTML = FW_MODES.map((m) => `<button type="button" class="seg-btn ${m.id === fwMode ? 'active' : ''}" data-id="${m.id}">${m.lbl}</button>`).join('');
  document.getElementById('fwTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { fwMode = b.dataset.id; renderFw(); }));
  const cur = FW_MODES.find((m) => m.id === fwMode);
  document.getElementById('fwSvg').innerHTML = cur.svg();
  document.getElementById('fwCards').innerHTML = cur.cards.map(([k, v]) => `<div class="card"><strong>${k}</strong><span>${v}</span></div>`).join('');
}

// --- 5. Curriculum Modules & Drive PDFs ---
const TREE = 'https://github.com/amirthaganeshp/networking-fundamentals-lab/tree/main';
const BLOB = 'https://github.com/amirthaganeshp/networking-fundamentals-lab/blob/main';
const MODS = [
  ['00_osi_vs_tcpip_and_encapsulation', '4-layer flow, OSI vs TCP/IP, MAC table, VLANs, STP, LACP, ARP, NAT/PAT & TCP/UDP', `${TREE}/00_osi_vs_tcpip_and_encapsulation`],
  ['01_subnetting_and_ip_addressing', 'Binary Decomposition & Magic Number methods + CIDR cheat table', `${TREE}/01_subnetting_and_ip_addressing`],
  ['02_routing_static_and_ospf', 'Static/default routes, OSPF Hello/LSDB/Dijkstra & Cost formula', `${TREE}/02_routing_static_and_ospf`],
  ['03_acls_and_ssh_hardening', 'Standard Named ACLs, Implicit Deny & 6-step SSH v2 hardening', `${TREE}/03_acls_and_ssh_hardening`],
  ['04_ngfw_and_dpi', 'Stateful zones, IPS, User ID, App ID (DPI) & HTTPS TLS inspection', `${TREE}/04_ngfw_and_dpi`],
  ['networking_tools.py', 'Python CLI: Subnet, OSPF Cost & ACL rule evaluator', `${BLOB}/networking_tools.py`],
  ['Computer_Networking_Architecture.pdf', 'Local PDF slide deck inside docs/assets/', `${BLOB}/docs/assets/Computer_Networking_Architecture.pdf`],
  ['Network_Data_Encapsulation.pdf', 'Local PDF slide deck inside docs/assets/', `${BLOB}/docs/assets/Network_Data_Encapsulation.pdf`],
];
document.getElementById('modGrid').innerHTML = MODS.map(([n, d, url]) => `<a class="card" href="${url}" target="_blank" rel="noopener"><strong>${n.includes('↗') ? n : `${n} ↗`}</strong><span>${d}</span></a>`).join('');

renderVis();
renderDecks();
renderSubnet();
renderOspf();
renderAcl();
renderFw();
