import React, { useState } from 'react';

const Icon = ({
  name,
  className = 'w-4 h-4',
}: {
  name: string;
  className?: string;
}) => {
  const icons: Record<string, JSX.Element> = {
    alert: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
      />
    ),
    check: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    ),
    chevronUp: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 15l7-7 7 7"
      />
    ),
    chevronDown: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 9l-7 7-7-7"
      />
    ),
    shield: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
      />
    ),
    lock: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 118 0v4h8z"
      />
    ),
    unlock: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"
      />
    ),
    search: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    ),
    user: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    ),
    database: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s-8-1.79-8-4"
      />
    ),
    layers: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
      />
    ),
    zap: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
    send: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
      />
    ),
    fileText: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    ),
    network: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
      />
    ),
    info: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
    target: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 15a3 3 0 100-6 3 3 0 000 6z M12 3v2m0 14v2m9-9h-2M5 12H3"
      />
    ),
    cpu: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
      />
    ),
    trendingUp: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
      />
    ),
  };

  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      {icons[name] || icons.alert}
    </svg>
  );
};

const CASES = {
  mule: {
    id: 'mule',
    title: 'Unified Alert 251122743',
    customer: 'Selmer Dickens-Denesik',
    trxId: '2839',
    flowId: 'a77bcfb5-b360-459e',
    type: 'HIGH_RISK_MULE',
    trx: {
      type: 'domestic transfer',
      status: 'Completed',
      sender: 'Steve H. Karroum',
      amount: '1 623.00 EUR',
      senderAcc: 'EE1313712003692',
      receiverAcc: 'EE7171461309348',
      receiverName: 'Selmer Dickens-Denesik',
      bank: 'FakeBank (FAKEEE66)',
      time: '14/05/2024 05:01',
      ref: 'television prepare',
    },
    screening: {
      name: 'Steve H. Karroum',
      score: 100,
      aka: 'Mustapha Karroum, Steve Karroum, M Karroum, S H. Karroum',
      details:
        'Special Interest Person (SIP) - Other Official Lists | Record ID: 4287120 | Screened: Aug 12, 10:31',
      source: 'Dow Jones Risk & Compliance',
    },
    rule: '2549 X Transaction amount: 1623.0, threshold: 1000. INDIVIDUAL: Large single cash deposit',
    bridge: {
      muleConfidence: '99.8%',
      velocity: '8.0s (Ultra-High)',
      drainRatio: '99.5% (in 42 sec)',
      ja3: 'MATCH: Botnet-d9a2',
      consensus: 'HIGH RISK (3 BANKS)',
    },
  },
  falsePositive: {
    id: 'falsePositive',
    title: 'Unified Alert 718530218',
    customer: 'Jasmine will-bergstrom',
    trxId: '2549',
    flowId: 'c8812f10-90aa-11ee',
    type: 'FALSE_POSITIVE',
    trx: {
      type: 'cash deposit',
      status: 'Completed',
      sender: 'cd52894700338902',
      amount: '2 149.00 EUR',
      senderAcc: 'cd52894700338902',
      receiverAcc: 'EE20665292072994142',
      receiverName: 'Jasmine will-bergstrom',
      bank: 'FakeBank (FAKEEE66)',
      time: '25/03/2024 17:19',
      ref: 'cd52894700338902 FAKEEE66',
    },
    screening: {
      name: 'Jasmine will-bergstrom',
      score: 68,
      aka: 'Fuzzy match on name only',
      details: 'Adverse Media: Mentions in municipal records (No charges)',
      source: 'Refinitiv World-Check',
    },
    rule: '2549 X Transaction amount: 2149.0, threshold: 1000. INDIVIDUAL: Large single cash deposit',
    bridge: {
      muleConfidence: '1.2%',
      velocity: 'Normal Transfer',
      drainRatio: '0.0%',
      ja3: 'Residential (Clean)',
      consensus: 'CLEAN HISTORY',
    },
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'pitch' | 'demo'>('demo');
  const [selectedCaseId, setSelectedCaseId] = useState<
    'mule' | 'falsePositive'
  >('mule');
  const activeCase = CASES[selectedCaseId];

  const [showTrxDetails, setShowTrxDetails] = useState(true);
  const [showScreening, setShowScreening] = useState(true);
  const [isResolved, setIsResolved] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [rfiSent, setRfiSent] = useState(false);
  const [showToast, setShowToast] = useState<string | null>(null);

  const [showSarModal, setShowSarModal] = useState(false);
  const [showFpOverrideModal, setShowFpOverrideModal] = useState(false);
  const [showRfiModal, setShowRfiModal] = useState(false);
  const [rfiMessage, setRfiMessage] = useState('');
  const [fpReason, setFpReason] = useState('Verified Business Relationship');

  const handleSwitchCase = (caseId: 'mule' | 'falsePositive') => {
    setSelectedCaseId(caseId);
    setIsResolved(false);
    setIsDismissed(false);
    setRfiSent(false);
  };

  const handleAutoFreeze = () => {
    setIsResolved(true);
    setIsDismissed(false);
    setShowToast('auto-freeze');
    setTimeout(() => setShowToast(null), 4000);
  };

  const handleConfirmFpOverride = () => {
    setIsDismissed(true);
    setIsResolved(false);
    setShowFpOverrideModal(false);
    setShowToast('fp-override');
    setTimeout(() => setShowToast(null), 4000);
  };

  const handleQuickDismiss = () => {
    setIsDismissed(true);
    setShowToast('quick-dismiss');
    setTimeout(() => setShowToast(null), 4000);
  };

  const handleSendRfi = () => {
    setRfiSent(true);
    setShowRfiModal(false);
    setShowToast('rfi-sent');
    setTimeout(() => setShowToast(null), 4000);
  };

  return (
    <div className="flex w-full min-h-screen h-screen bg-[#1b1f2b] text-slate-200 font-sans overflow-hidden">
      {/* 1. LEFT SIDEBAR (Salesforce / Salv Pro Style matching screenshots) */}
      <aside className="w-64 bg-[#1b1f2b] border-r border-[#2d3343] flex flex-col justify-between shrink-0 h-full select-none">
        <div>
          <div className="p-4 border-b border-[#2d3343]">
            <h1 className="text-2xl font-bold tracking-wider text-white mb-3 lowercase font-serif">
              salv
            </h1>
            <div className="bg-[#262c3c] px-3 py-2 rounded text-xs font-medium text-slate-200 flex justify-between items-center cursor-pointer border border-[#373f56]">
              <span>Anton Volkov Demo</span>
              <Icon name="layers" className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>

          <div className="px-3 py-3">
            <div className="relative">
              <Icon
                name="search"
                className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search menu..."
                className="w-full bg-[#141721] text-xs pl-8 pr-3 py-1.5 rounded border border-[#2d3343] text-slate-300 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <nav className="px-2 space-y-0.5 text-xs overflow-y-auto max-h-[calc(100vh-210px)]">
            <div
              onClick={() => setActiveTab('pitch')}
              className={`px-3 py-2 rounded font-medium flex items-center gap-2.5 cursor-pointer transition-colors ${
                activeTab === 'pitch'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#262c3c]'
              }`}
            >
              <Icon name="target" className="w-4 h-4 text-amber-400" />
              <span>Problem & Strategy Pitch</span>
            </div>

            <div
              onClick={() => setActiveTab('demo')}
              className={`px-3 py-2 rounded font-medium flex items-center gap-2.5 cursor-pointer transition-colors ${
                activeTab === 'demo'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#262c3c]'
              }`}
            >
              <Icon name="shield" className="w-4 h-4 text-emerald-400" />
              <span>Live Unified Case Demo</span>
            </div>

            <div className="pt-4 pb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Navigation
            </div>

            {[
              'Alerts',
              'Cases',
              'Screening Search',
              'Entity Search',
              'Dashboards',
              'Scenarios',
              'Custom Lists',
              'Query Templates',
              'Clearance Rules',
              'Data Upload',
              'Configuration',
              'Admin',
            ].map((item, idx) => (
              <div
                key={idx}
                className="px-3 py-2 rounded text-slate-300 hover:text-white hover:bg-[#262c3c] cursor-pointer transition-colors flex items-center justify-between"
              >
                <span>{item}</span>
              </div>
            ))}
          </nav>
        </div>

        <div className="p-3 border-t border-[#2d3343] shrink-0 bg-[#171a23]">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300 mb-0.5">
            <Icon name="user" className="w-4 h-4 text-slate-400" />
            <span>Anton Volkov</span>
          </div>
          <p className="text-[10px] text-slate-500">
            Salv Platform • v19ab8fad
          </p>
        </div>
      </aside>

      {/* 2. MAIN WORKSPACE */}
      <main className="flex-1 bg-[#f4f6f9] text-slate-800 flex flex-col h-full overflow-y-auto">
        {/* TAB 1: PROBLEM & SOLUTION PITCH DECK */}
        {activeTab === 'pitch' && (
          <div className="p-8 max-w-6xl mx-auto space-y-8 text-left">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-8 rounded-2xl text-white shadow-xl border border-indigo-900/50">
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-3">
                Growth & CS Strategy Guide
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight mb-2">
                Why Disjointed Compliance Tools Fail (And How Salv Wins)
              </h1>
              <p className="text-slate-300 text-sm max-w-3xl">
                A summary of market pain points, analyst fatigue, and how Salv's
                Unified Case Management + Network Intelligence transforms
                compliance operations and drives core revenue metrics.
              </p>
            </div>

            {/* NEW KPI & VALUE DRIVER SECTION FOR GROWTH & CS */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-lg border border-indigo-700/40 space-y-4">
              <div className="flex items-center justify-between border-b border-indigo-800/60 pb-3">
                <div className="flex items-center gap-2">
                  <Icon
                    name="trendingUp"
                    className="w-5 h-5 text-emerald-400"
                  />
                  <h2 className="text-lg font-bold">
                    Key Performance Indicators Driven by Salv
                  </h2>
                </div>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold px-2.5 py-1 rounded-full">
                  Measurable Business ROI
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                {/* Metric 1 */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700/80 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    CS Metric
                  </span>
                  <div className="text-2xl font-black text-emerald-400">
                    -45% AHT
                  </div>
                  <h4 className="font-bold text-xs text-slate-200">
                    Average Handling Time
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-snug pt-1">
                    Eliminates context-switching across multiple tabs; unified
                    screen speeds up case disposition.
                  </p>
                </div>

                {/* Metric 2 */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700/80 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Growth Metric
                  </span>
                  <div className="text-2xl font-black text-indigo-400">
                    +35% NRR
                  </div>
                  <h4 className="font-bold text-xs text-slate-200">
                    Expansion Opportunity
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-snug pt-1">
                    Unlocks upsell pathways via premium Salv Bridge
                    collaborative network modules.
                  </p>
                </div>

                {/* Metric 3 */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700/80 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    CS Metric
                  </span>
                  <div className="text-2xl font-black text-amber-400">
                    99% Faster RFI
                  </div>
                  <h4 className="font-bold text-xs text-slate-200">
                    Interbank SLA
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-snug pt-1">
                    Reduces counterparty communication from 2-5 business days
                    down to minutes.
                  </p>
                </div>

                {/* Metric 4 */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700/80 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Growth & CS
                  </span>
                  <div className="text-2xl font-black text-rose-400">
                    0.1s Freeze
                  </div>
                  <h4 className="font-bold text-xs text-slate-200">
                    Mule Loss Prevention
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-snug pt-1">
                    Prevents fraud loss & chargebacks before funds drain to
                    external exchanges.
                  </p>
                </div>
              </div>
            </div>

            {/* Pain Points Grid */}
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Icon name="alert" className="w-5 h-5 text-rose-600" /> 1.
                Current Market Pain Points (The "Tool Fragment" Trap)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                    1
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    Siloed Software Architecture
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Financial institutions buy separate tools for TM
                    (Transaction Monitoring), PEP/Sanctions Screening, and RFI
                    messaging. Analysts waste 30-40% of their day tab-switching
                    and manually copying IBANs across windows.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    2
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    Blind-Spot Decision Making
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    A local bank only sees its own data. They don't know if a
                    recipient account was opened 10 minutes ago and has already
                    drained funds across 3 other banks in 8 seconds.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                    3
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    Alert Fatigue & Slow RFI
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    95%+ false positive rates drown compliance teams. When they
                    need counterparty information, manual emails take 2-5
                    business days — by then, fraud funds are long gone.
                  </p>
                </div>
              </div>
            </div>

            {/* Salv Value Proposition */}
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Icon name="zap" className="w-5 h-5 text-indigo-600" /> 2. The
                Salv Solution: Unified Context + Network Power
              </h2>
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <Icon name="layers" className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        Unified Single-Screen Investigation
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        TM, PEP Screening, and Salv Bridge RFI are merged into
                        one view. Analysts review context, make decisions, and
                        communicate without leaving the case.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <Icon name="network" className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        Collaborative Intelligence (Salv Bridge)
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Cross-bank network graph provides immediate collective
                        risk scoring. Fraudulent mule accounts confirmed by 3
                        member banks are flagged instantly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* New Bridge Power Features */}
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Icon name="cpu" className="w-5 h-5 text-emerald-600" /> 3.
                Next-Gen Bridge Signals (Fast Alert Enrichment)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                      Metric #1
                    </span>
                    <span className="text-[10px] bg-rose-950 text-rose-300 px-2 py-0.5 rounded border border-rose-800">
                      Real-Time
                    </span>
                  </div>
                  <h4 className="font-bold text-sm">Transit Speed (Δt)</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Detects automated scripts moving funds across multiple
                    accounts in under 10 seconds (e.g.{' '}
                    <span className="text-rose-300 font-mono">
                      8.0s Ultra-High
                    </span>
                    ).
                  </p>
                </div>

                <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      Metric #2
                    </span>
                    <span className="text-[10px] bg-amber-950 text-amber-300 px-2 py-0.5 rounded border border-amber-800">
                      Behavioral
                    </span>
                  </div>
                  <h4 className="font-bold text-sm">Account Depletion Rate</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Tracks how rapidly received funds are drained (e.g.{' '}
                    <span className="text-amber-300 font-mono">
                      99.5% in 42s
                    </span>
                    ), identifying classic transit mule accounts.
                  </p>
                </div>

                <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                      Metric #3
                    </span>
                    <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded border border-indigo-800">
                      Device Layer
                    </span>
                  </div>
                  <h4 className="font-bold text-sm">Device & JA3 Hash Match</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Matches SSL/TLS fingerprints across network banks to
                    identify botnet clusters (e.g.{' '}
                    <span className="text-indigo-300 font-mono">
                      Botnet-d9a2
                    </span>
                    ).
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action Banner */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-indigo-950 text-base">
                  Ready to see this in action?
                </h3>
                <p className="text-xs text-indigo-800">
                  Switch to the interactive Live Demo tab to test the High-Risk
                  Mule and False Positive scenarios.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('demo')}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg shadow-md transition-all flex items-center gap-2"
              >
                <span>Launch Live Case Demo</span>
                <Icon name="shield" className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE UNIFIED CASE DEMO (Salesforce Lightning Clean Style) */}
        {activeTab === 'demo' && (
          <div className="flex flex-col h-full overflow-y-auto">
            {/* Top Header Bar matching screenshot structure */}
            <header className="bg-white border-b border-slate-200 px-6 py-3 flex flex-wrap justify-between items-center gap-4 shadow-sm shrink-0">
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h2 className="text-lg font-bold text-slate-900">
                    {activeCase.title}
                  </h2>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                      isDismissed
                        ? 'bg-slate-200 text-slate-700'
                        : isResolved
                        ? 'bg-emerald-100 text-emerald-800'
                        : rfiSent
                        ? 'bg-indigo-100 text-indigo-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {isDismissed
                      ? 'Closed / Dismissed'
                      : isResolved
                      ? 'Resolved: Auto-Frozen'
                      : rfiSent
                      ? 'RFI Received'
                      : 'New'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
                  <span>
                    Customer:{' '}
                    <strong className="text-slate-700">
                      {activeCase.customer}
                    </strong>
                  </span>
                  <span>•</span>
                  <span>
                    Trx:{' '}
                    <strong className="text-slate-700">
                      {activeCase.trxId}
                    </strong>
                  </span>
                  <span>•</span>
                  <span>
                    Flow ID:{' '}
                    <strong className="text-slate-700 font-mono">
                      {activeCase.flowId}
                    </strong>
                  </span>
                </p>
              </div>

              {/* DEMO CASE SWITCHER */}
              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg border border-slate-200 shrink-0">
                <span className="text-[11px] font-bold text-slate-500 px-2 uppercase tracking-wider">
                  Demo Case:
                </span>
                <button
                  onClick={() => handleSwitchCase('mule')}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-all flex items-center gap-1.5 ${
                    selectedCaseId === 'mule'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon name="alert" className="w-3.5 h-3.5" />
                  <span>1. Unified Alert (251122743)</span>
                </button>
                <button
                  onClick={() => handleSwitchCase('falsePositive')}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-all flex items-center gap-1.5 ${
                    selectedCaseId === 'falsePositive'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon name="database" className="w-3.5 h-3.5" />
                  <span>2. Unified Alert (718530218)</span>
                </button>
              </div>
            </header>

            {/* Main Salesforce-style Layout Grid (2 Columns: Left Details, Right Workflow Actions & Bridge) */}
            <div className="p-6 grid grid-cols-12 gap-6 flex-1 items-start">
              {/* LEFT COLUMN: Transaction Details & Screening Table */}
              <div className="col-span-12 lg:col-span-8 space-y-6">
                {/* Transaction details card */}
                <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-[#f8f9fb] px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                      <Icon
                        name="database"
                        className="w-4 h-4 text-indigo-600"
                      />{' '}
                      Transaction details
                    </h3>
                    <button
                      onClick={() => setShowTrxDetails(!showTrxDetails)}
                      className="text-slate-400 hover:text-slate-600 text-xs font-semibold flex items-center gap-1"
                    >
                      <span>{showTrxDetails ? 'Hide' : 'Show'}</span>
                      <Icon
                        name={showTrxDetails ? 'chevronUp' : 'chevronDown'}
                        className="w-3.5 h-3.5"
                      />
                    </button>
                  </div>

                  {showTrxDetails && (
                    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-xs text-left">
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Type
                        </span>
                        <span className="font-medium text-slate-800">
                          {activeCase.trx.type}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Status
                        </span>
                        <span className="font-medium text-emerald-600">
                          {activeCase.trx.status}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Sender Name
                        </span>
                        <span className="font-medium text-indigo-600 break-all">
                          {activeCase.trx.sender}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Amount
                        </span>
                        <span className="font-bold text-slate-900 text-sm">
                          {activeCase.trx.amount}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Sender Account
                        </span>
                        <span className="font-mono text-slate-700">
                          {activeCase.trx.senderAcc}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Receiver Account
                        </span>
                        <span className="font-mono text-slate-700">
                          {activeCase.trx.receiverAcc}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Receiver Name
                        </span>
                        <span className="font-medium text-slate-800">
                          {activeCase.trx.receiverName}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Counterparty Institution Name
                        </span>
                        <span className="font-medium text-slate-800">
                          {activeCase.trx.bank}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Timestamp
                        </span>
                        <span className="text-slate-700">
                          {activeCase.trx.time}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block mb-0.5">
                          Reference
                        </span>
                        <span className="font-mono text-slate-600">
                          {activeCase.trx.ref}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Collaborative investigation card */}
                <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 text-xs">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-slate-700 uppercase tracking-wider">
                      Collaborative investigation
                    </h3>
                    <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-[11px] border border-slate-300">
                      + New request
                    </button>
                  </div>
                  <div className="bg-[#f8f9fb] p-3 rounded border border-slate-200 text-slate-600 flex justify-between items-center">
                    <div>
                      <span className="font-bold text-slate-800 block">
                        Demo Salv • Fraud Information Request (global)
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Last update: Aug 12, 12:26
                      </span>
                    </div>
                    <span className="text-indigo-600 font-bold cursor-pointer hover:underline">
                      Open
                    </span>
                  </div>
                </div>

                {/* Matches Section (Screening results as seen in screenshot) */}
                <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-[#f8f9fb] px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                      <Icon name="user" className="w-4 h-4 text-amber-600" />{' '}
                      Screening Matches • 1 of 1
                    </h3>
                    <button
                      onClick={() => setShowScreening(!showScreening)}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      <Icon
                        name={showScreening ? 'chevronUp' : 'chevronDown'}
                        className="w-4 h-4"
                      />
                    </button>
                  </div>

                  {showScreening && (
                    <div className="p-4 text-xs space-y-3">
                      <div className="flex flex-wrap justify-between items-start p-3 rounded border bg-slate-50 border-slate-200 gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-slate-500">Person:</span>
                            <span className="font-bold text-indigo-600 bg-amber-100 px-1.5 py-0.5 rounded">
                              {activeCase.screening.name}
                            </span>
                          </div>
                          <p className="text-slate-700 mt-1">
                            <strong>Primary Name:</strong>{' '}
                            {activeCase.screening.name}
                          </p>
                          <p className="text-slate-600 mt-1">
                            <strong>Also Known As:</strong>{' '}
                            {activeCase.screening.aka}
                          </p>
                          <p className="text-slate-600 mt-1">
                            <strong>Residency:</strong> United States |{' '}
                            <strong>Citizenship:</strong> Not Known
                          </p>
                        </div>
                        <div className="text-left sm:text-right text-[11px] text-slate-500 space-y-1">
                          <div>
                            <span className="font-bold text-slate-900 text-sm">
                              {activeCase.screening.score}
                            </span>
                          </div>
                          <div className="font-bold text-slate-700">
                            {activeCase.screening.source}
                          </div>
                          <div>Record ID: 4287120</div>
                          <div>Screened: Aug 12, 10:31</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Alert details audit trail table (matching transaction_4.JPG layout) */}
                <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                    Alert details (1)
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                          <th className="pb-2">ID</th>
                          <th className="pb-2">Date</th>
                          <th className="pb-2">Details</th>
                          <th className="pb-2 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr>
                          <td className="py-2.5 font-mono text-indigo-600 font-bold">
                            {activeCase.flowId.substring(0, 8)}
                          </td>
                          <td className="py-2.5 text-slate-600">
                            Aug 12 10:37
                          </td>
                          <td className="py-2.5 text-slate-800 font-mono text-[11px]">
                            {activeCase.rule}
                          </td>
                          <td className="py-2.5 text-right">
                            <span className="px-2 py-1 bg-slate-100 rounded border border-slate-300 font-bold text-slate-700">
                              XXX ▾
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Salesforce Status Panel & Salv Bridge Intelligence */}
              <div className="col-span-12 lg:col-span-4 space-y-6">
                {/* Salesforce Style Status & Assign Box */}
                <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                        Alert Status
                      </span>
                      <span className="px-2.5 py-1 bg-slate-100 border border-slate-300 rounded font-bold text-xs text-slate-800 inline-flex items-center gap-1">
                        {rfiSent ? 'RFI Received ▾' : 'New ▾'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-xs border border-slate-300 flex items-center gap-1">
                        <span>Assign</span> ▾
                      </button>
                      <button className="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-xs border border-slate-300">
                        •••
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-slate-700">
                        Notes
                      </span>
                      <button className="text-[11px] text-indigo-600 font-semibold hover:underline flex items-center gap-1">
                        + Add note
                      </button>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded border border-slate-200 text-xs text-slate-600 italic">
                      No notes added yet for this alert.
                    </div>
                  </div>
                </div>

                {/* Salv Bridge Intelligence Panel */}
                <div className="bg-slate-900 text-white rounded-xl border-2 border-indigo-500 p-5 shadow-lg flex flex-col">
                  <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800">
                    <h3 className="text-sm font-bold flex items-center gap-2 text-indigo-300">
                      <Icon name="zap" className="w-4 h-4 text-amber-400" />{' '}
                      Salv Bridge Intelligence
                    </h3>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap bg-indigo-600 text-white">
                      3 MEMBER BANKS
                    </span>
                  </div>

                  <div className="space-y-2.5 bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/80 mb-4 text-xs">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-slate-400">Transit Speed:</span>
                      <span className="font-bold px-2 py-0.5 rounded border whitespace-nowrap text-right text-rose-300 bg-rose-950/80 border-rose-800">
                        {activeCase.bridge.velocity}
                      </span>
                    </div>

                    <div className="flex justify-between items-center gap-2">
                      <span className="text-slate-400">Account Depletion:</span>
                      <span className="font-bold px-2 py-0.5 rounded border whitespace-nowrap text-right text-rose-300 bg-rose-950/80 border-rose-800">
                        {activeCase.bridge.drainRatio}
                      </span>
                    </div>

                    <div className="flex justify-between items-center gap-2 pt-1 border-t border-slate-700/40">
                      <span className="text-slate-400 flex items-center gap-1">
                        <Icon name="lock" className="w-3 h-3 text-indigo-400" />{' '}
                        Device/JA3 Hash:
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800/80 font-bold">
                        {activeCase.bridge.ja3}
                      </span>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-slate-700/80">
                      <span className="text-slate-200 font-bold">
                        Mule Confidence:
                      </span>
                      <span className="font-bold text-sm text-rose-400">
                        {activeCase.bridge.muleConfidence}
                      </span>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="space-y-2 mt-auto">
                    <button
                      onClick={handleAutoFreeze}
                      disabled={isResolved}
                      className={`w-full py-2.5 px-3 rounded-lg font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all ${
                        isResolved
                          ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                          : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                      }`}
                    >
                      <Icon name="lock" className="w-4 h-4 shrink-0" />
                      <span>
                        {isResolved
                          ? 'Funds Auto-Frozen'
                          : 'Auto-Freeze Funds, no RFI'}
                      </span>
                    </button>

                    <button
                      onClick={() => setShowRfiModal(true)}
                      className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-medium border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Icon
                        name="RFI"
                        className="w-3.5 h-3.5 shrink-0 text-rose-400"
                      />
                      <span>Freeze and RFI</span>
                    </button>

                    <button
                      onClick={() => setShowFpOverrideModal(true)}
                      className="w-full py-2 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 rounded text-xs font-semibold border border-rose-800/60 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Icon
                        name="unlock"
                        className="w-3.5 h-3.5 shrink-0 text-rose-400"
                      />
                      <span>Dismiss as False Positive (With Warning)</span>
                    </button>

                    <button
                      onClick={() => setShowSarModal(true)}
                      className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-medium border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Icon
                        name="fileText"
                        className="w-3.5 h-3.5 shrink-0 text-amber-400"
                      />
                      <span>Generate AI SAR Narrative</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODAL 1: FALSE POSITIVE HIGH-RISK WARNING */}
        {showFpOverrideModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl border border-rose-200 max-w-lg w-full p-6 text-xs text-left">
              <div className="flex items-center gap-3 text-rose-600 mb-3">
                <div className="p-2 bg-rose-100 rounded-full">
                  <Icon name="alert" className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    High Risk Override Warning
                  </h3>
                  <p className="text-xs text-rose-600 font-semibold">
                    Mule Probability Threshold: 99.8%
                  </p>
                </div>
              </div>

              <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 text-slate-700 space-y-2 mb-4">
                <p>
                  <strong>Warning:</strong> You are overriding a high-confidence
                  consensus match from Salv Bridge.
                </p>
                <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-600">
                  <li>
                    3 network banks reported high velocity transfers (8.0s).
                  </li>
                  <li>
                    Matching Bot Proxy JA3 signature detected across nodes.
                  </li>
                  <li>
                    Unfreezing will immediately release funds for withdrawal.
                  </li>
                </ul>
              </div>

              <div className="space-y-2 mb-5">
                <label className="block font-bold text-slate-700">
                  Audit Reason for Override (Required):
                </label>
                <select
                  value={fpReason}
                  onChange={(e) => setFpReason(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                >
                  <option>
                    Verified Business Relationship (KYC Confirmed)
                  </option>
                  <option>Source of Funds Documentation Provided</option>
                  <option>Known Corporate Treasury Sweep</option>
                  <option>Authorized Testing / Whitelisted Entity</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => setShowFpOverrideModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmFpOverride}
                  className={`px-4 py-2 font-bold rounded shadow-md ${
                    rfiMessage.trim()
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Confirm Override & Unfreeze
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL 2: AI SAR NARRATIVE MODAL */}
        {showSarModal && (
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-xl w-full p-6 text-xs text-left">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 mb-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Icon name="fileText" className="w-4 h-4 text-indigo-600" />{' '}
                  Auto-Generated SAR Narrative
                </h3>
                <button
                  onClick={() => setShowSarModal(false)}
                  className="text-slate-400 hover:text-slate-600 text-base font-bold"
                >
                  ×
                </button>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg font-mono text-slate-800 space-y-2 border border-slate-200 text-[11px] leading-relaxed">
                <p>
                  <strong>RE:</strong> Unified Alert 251122743
                </p>
                <p>
                  <strong>SUBJECT:</strong> Selmer Dickens-Denesik (Account:
                  EE7171461309348)
                </p>
                <p>
                  <strong>SUMMARY:</strong> On 14/05/2024 at 05:01, subject
                  received 1,623.00 EUR from Steve H. Karroum (Dow Jones
                  PEP/Sanctions Match Score: 100).
                </p>
                <p>
                  <strong>SALV BRIDGE CONSENSUS:</strong> Collaborative network
                  analysis across 3 member institutions identified an automated
                  mule pattern (Transit Velocity: 8.0s, Balance Drained Ratio:
                  99.5%, JA3 Bot Hash Match).
                </p>
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <button
                  onClick={() => setShowSarModal(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    alert('SAR Narrative Copied!');
                    setShowSarModal(false);
                  }}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded"
                >
                  Copy to FIU Portal
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL 3: FREEZE AND RFI */}
        {showRfiModal && (
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowRfiModal(false);
            }}
          >
            <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 text-xs text-left">
              <div className="flex justify-between items-start pb-3 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <div className="p-2 bg-rose-100 rounded-full">
                      <Icon name="send" className="w-5 h-5 text-rose-600" />
                    </div>
                    Freeze and RFI
                  </h3>
                  <p className="text-xs text-slate-500 mt-2">
                    Freeze the funds and send a Request for Information.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowRfiModal(false);
                    setRfiMessage('');
                  }}
                  className="text-slate-400 hover:text-slate-600 text-xl font-bold leading-none"
                >
                  ×
                </button>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
                <div className="flex gap-2">
                  <Icon
                    name="alert"
                    className="w-4 h-4 text-amber-500 shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="font-bold text-amber-800">
                      Funds will be frozen
                    </p>
                    <p className="text-[11px] text-amber-700 mt-1">
                      Sending this RFI will freeze the funds and dispatch the
                      request through Salv Bridge.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-5">
                <label
                  htmlFor="rfi-message"
                  className="block font-bold text-slate-700 mb-2"
                >
                  RFI Message
                </label>
                <textarea
                  id="rfi-message"
                  rows={7}
                  maxLength={2000}
                  autoFocus
                  placeholder="Enter your request for information..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-800 resize-none focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Provide the information or documentation you are requesting.
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setShowRfiModal(false);
                    setRfiMessage('');
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!rfiMessage.trim()) return;
                    handleAutoFreeze();
                    handleSendRfi();
                    setRfiMessage('');
                  }}
                  disabled={!rfiMessage.trim()}
                  className={`px-4 py-2 font-bold rounded shadow-md ${
                    rfiMessage.trim()
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Send RFI
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Notifications */}
        {showToast && (
          <div className="fixed bottom-6 right-6 bg-slate-900 text-white border border-indigo-500 p-4 rounded-xl shadow-2xl flex items-start gap-3 max-w-md animate-bounce z-50">
            <Icon
              name="check"
              className={`w-5 h-5 shrink-0 mt-0.5 ${
                showToast.includes('fp') || showToast.includes('dismiss')
                  ? 'text-amber-400'
                  : 'text-emerald-400'
              }`}
            />
            <div className="text-xs text-left">
              <p
                className={`font-bold mb-0.5 ${
                  showToast.includes('fp') || showToast.includes('dismiss')
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                {showToast === 'auto-freeze' && 'Case Auto-Resolved in 0.1s!'}
                {showToast === 'fp-override' && 'High-Risk Override Applied'}
                {showToast === 'quick-dismiss' &&
                  'Alert Dismissed as False Positive'}
                {showToast === 'rfi-sent' && 'RFI Dispatched via Salv Bridge'}
              </p>
              <p className="text-slate-300">
                {showToast === 'auto-freeze' &&
                  'Account frozen and delta t (8s) synced via Salv Bridge.'}
                {showToast === 'fp-override' &&
                  'Compliance override logged with mandatory audit reason.'}
                {showToast === 'quick-dismiss' &&
                  'Case closed based on local review and clean Salv Bridge context.'}
                {showToast === 'rfi-sent' &&
                  'Encrypted query dispatched to counterparty bank.'}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
