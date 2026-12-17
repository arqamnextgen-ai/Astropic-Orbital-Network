import React, { useState } from 'react';
import { CreditCard, Smartphone, Wifi, CheckCircle2, ShieldCheck, RefreshCw, Zap, FileText, ArrowRight, AlertCircle } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  category: 'consumer' | 'business' | 'd2d' | 'iot' | 'addon';
  priceINR: number;
  priceUSD: number;
  billingPeriod: string;
  dataAllowance: string;
  speed: string;
  voiceSms: string;
  features: string[];
  popular?: boolean;
}

export const RechargeAndPlans: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'consumer' | 'd2d' | 'business' | 'iot'>('all');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  // Live Recharge State
  const [rechargeType, setRechargeType] = useState<'mobile' | 'satellite'>('satellite');
  const [serviceIdentifier, setServiceIdentifier] = useState('AON-TRM-88421');
  const [mobileNumber, setMobileNumber] = useState('+91 98765 43210');
  const [selectedOperator, setSelectedOperator] = useState('Airtel Satellite Link / OneWeb Partner');
  const [rechargeStatus, setRechargeStatus] = useState<'idle' | 'processing' | 'confirmed' | 'failed'>('idle');
  const [transactionHash, setTransactionHash] = useState('');
  const [idempotencyKey, setIdempotencyKey] = useState('');

  const plans: Plan[] = [
    {
      id: 'plan-d2d-sos',
      name: 'OrbitDirect SOS & Messaging',
      category: 'd2d',
      priceINR: 499,
      priceUSD: 6,
      billingPeriod: 'month',
      dataAllowance: '500 KB (Text/Telemetry)',
      speed: 'Burst 256 Kbps',
      voiceSms: 'Unlimited SOS + 100 Satellite SMS',
      features: [
        'Direct connection to standard 5G smartphones',
        'Global emergency dispatch integration',
        'Automated GPS location beaconing',
        'No dish required — handset compatibility check included',
      ],
    },
    {
      id: 'plan-home-broadband',
      name: 'AeroStream Home 150',
      category: 'consumer',
      priceINR: 3499,
      priceUSD: 42,
      billingPeriod: 'month',
      dataAllowance: 'Unlimited Standard (350 GB High-Speed)',
      speed: 'Up to 150 Mbps Down / 25 Mbps Up',
      voiceSms: 'VoIP Optimized QoS',
      features: [
        'Compact Phased-Array Dish Terminal included on lease',
        'Mean 22ms low-latency LEO laser routing',
        'Dual-band Wi-Fi 6 router integration',
        'Automatic firmware and beam steering updates',
      ],
      popular: true,
    },
    {
      id: 'plan-pro-broadband',
      name: 'AeroStream Enterprise Pro',
      category: 'business',
      priceINR: 11999,
      priceUSD: 145,
      billingPeriod: 'month',
      dataAllowance: '1.2 TB Priority Data',
      speed: 'Up to 320 Mbps Down / 50 Mbps Up',
      voiceSms: 'Multi-line SIP Trunking',
      features: [
        '99.9% Service Level Agreement (SLA)',
        'Static IPv4 and /56 IPv6 delegation',
        'Redundant dual-terminal orbital handover',
        '24/7 dedicated enterprise mission control support',
      ],
    },
    {
      id: 'plan-iot-mesh',
      name: 'Constellation IoT Fleet',
      category: 'iot',
      priceINR: 1899,
      priceUSD: 23,
      billingPeriod: 'month',
      dataAllowance: '10,000 Messages / Month',
      speed: 'Periodic Telemetry Packets',
      voiceSms: 'Sensor Telemetry Only',
      features: [
        'Up to 25 remote IoT nodes supported',
        'LoRaWAN & NB-IoT direct-to-satellite uplink',
        'AES-256 encrypted payload transit',
        'REST / MQTT webhook bridge to Astropic Cloud',
      ],
    },
  ];

  const filteredPlans = plans.filter(
    (p) => selectedCategory === 'all' || p.category === selectedCategory
  );

  const handleInitiateRecharge = (e: React.FormEvent) => {
    e.preventDefault();
    setRechargeStatus('processing');

    const generatedIdempotency = `AON-IDEM-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setIdempotencyKey(generatedIdempotency);

    setTimeout(() => {
      setTransactionHash(`0x7f${Math.random().toString(16).substring(2, 14)}...${Date.now().toString(16)}`);
      setRechargeStatus('confirmed');
    }, 1800);
  };

  return (
    <section id="plans-recharge" className="py-24 border-t border-silk relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-accent tracking-[0.2em] text-[11px] uppercase text-[#8b0000] dark:text-red-400 font-bold block mb-2">
            Division B • Telecom Recharge & Subscriptions
          </span>
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-navy-text font-normal mb-4">
            Transparent Orbital Service Plans
          </h2>
          <p className="font-body text-navy-muted text-sm sm:text-base leading-relaxed">
            Telecom-grade subscription management with verifiable billing ledgers, fair-use policies,
            and instant prepaid recharge workflows.
          </p>

          {/* Billing Toggle (Monthly / Annual with 15% Savings) */}
          <div className="inline-flex items-center p-1 rounded-full border border-silk glass-panel mt-8">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-[#0f172a] text-white dark:bg-white dark:text-slate-900 font-semibold shadow-sm'
                  : 'text-navy-muted hover:text-navy-text'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-[#0f172a] text-white dark:bg-white dark:text-slate-900 font-semibold shadow-sm'
                  : 'text-navy-muted hover:text-navy-text'
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#8b0000] text-white font-bold">
                Save 15%
              </span>
            </button>
          </div>
        </div>

        {/* Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {filteredPlans.map((plan) => {
            const price =
              billingCycle === 'annual'
                ? Math.round(plan.priceINR * 0.85)
                : plan.priceINR;

            return (
              <div
                key={plan.id}
                className={`glass-panel rounded-xl p-6 border transition-all flex flex-col justify-between relative ${
                  plan.popular
                    ? 'border-[#8b0000] dark:border-red-500 shadow-md ring-1 ring-[#8b0000]/20'
                    : 'border-silk hover:border-silk-strong'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#8b0000] text-white font-mono text-[10px] font-bold tracking-wider uppercase">
                    Most Popular
                  </div>
                )}

                <div>
                  <span className="font-mono text-[10px] uppercase text-[#0284c7] font-semibold tracking-wider block mb-1">
                    {plan.category.toUpperCase()} PLAN
                  </span>
                  <h3 className="font-headline text-xl text-navy-text mb-3">{plan.name}</h3>

                  <div className="mb-4">
                    <span className="font-headline text-3xl font-semibold text-navy-text">
                      ₹{price.toLocaleString()}
                    </span>
                    <span className="font-mono text-xs text-navy-faint ml-1.5">
                      / {plan.billingPeriod}
                    </span>
                    <div className="text-[10px] font-mono text-navy-faint mt-0.5">
                      ≈ ${(price / 83).toFixed(1)} USD + local GST
                    </div>
                  </div>

                  <div className="space-y-2 py-3 border-y border-silk text-xs font-mono mb-4">
                    <div className="flex justify-between">
                      <span className="text-navy-faint">Data:</span>
                      <span className="text-navy-text font-semibold">{plan.dataAllowance}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-navy-faint">Speed:</span>
                      <span className="text-[#0284c7] font-semibold">{plan.speed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-navy-faint">Voice/SOS:</span>
                      <span className="text-navy-text">{plan.voiceSms}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs text-navy-muted mb-6">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPlan(plan);
                    const el = document.getElementById('recharge-box');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full !h-9 text-xs justify-center ${
                    plan.popular ? 'btn-primary-36' : 'btn-secondary-36'
                  }`}
                >
                  Select & Recharge
                </button>
              </div>
            );
          })}
        </div>

        {/* INTERACTIVE TELECOM RECHARGE WORKFLOW (MANDATORY IN SEC 15) */}
        <div id="recharge-box" className="glass-panel rounded-2xl p-6 sm:p-10 border border-silk max-w-4xl mx-auto shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-silk mb-8">
            <div>
              <span className="font-mono text-xs text-[#0284c7] font-semibold tracking-wider uppercase block">
                Live Recharge Terminal & Payment Ledger
              </span>
              <h3 className="font-headline text-2xl text-navy-text mt-1">
                Instant Telecom Satellite Subscription Recharge
              </h3>
            </div>
            <div className="flex items-center gap-2 mt-4 sm:mt-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-600 font-mono text-[10px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                PCI-DSS & Idempotent Sandbox
              </span>
            </div>
          </div>

          <form onSubmit={handleInitiateRecharge} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-mono uppercase text-navy-faint mb-2">
                  Connectivity Service Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRechargeType('satellite')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md text-xs font-mono border ${
                      rechargeType === 'satellite'
                        ? 'bg-[#0f172a] text-white dark:bg-white dark:text-slate-950 font-bold border-transparent'
                        : 'border-silk text-navy-muted hover:bg-black/5'
                    }`}
                  >
                    <Wifi className="w-3.5 h-3.5" /> Satellite Broadband
                  </button>
                  <button
                    type="button"
                    onClick={() => setRechargeType('mobile')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md text-xs font-mono border ${
                      rechargeType === 'mobile'
                        ? 'bg-[#0f172a] text-white dark:bg-white dark:text-slate-950 font-bold border-transparent'
                        : 'border-silk text-navy-muted hover:bg-black/5'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" /> Mobile D2D SOS
                  </button>
                </div>
              </div>

              {/* Service Identifier / Terminal ID */}
              <div>
                <label className="block text-xs font-mono uppercase text-navy-faint mb-2">
                  {rechargeType === 'satellite' ? 'Terminal Identifier (MAC / Serial)' : 'Mobile MSISDN Phone Number'}
                </label>
                <input
                  type="text"
                  value={rechargeType === 'satellite' ? serviceIdentifier : mobileNumber}
                  onChange={(e) =>
                    rechargeType === 'satellite'
                      ? setServiceIdentifier(e.target.value)
                      : setMobileNumber(e.target.value)
                  }
                  className="w-full px-3.5 py-2 rounded-md border border-silk bg-white dark:bg-slate-900 text-sm font-mono text-navy-text focus:outline-none focus:border-[#0284c7]"
                  placeholder={rechargeType === 'satellite' ? 'AON-TRM-XXXXX' : '+91 98765 43210'}
                  required
                />
              </div>
            </div>

            {/* Operator Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono uppercase text-navy-faint mb-2">
                  Authorized Ground / Satellite Operator
                </label>
                <select
                  value={selectedOperator}
                  onChange={(e) => setSelectedOperator(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-md border border-silk bg-white dark:bg-slate-900 text-xs font-mono text-navy-text focus:outline-none focus:border-[#0284c7]"
                >
                  <option>Airtel Space / OneWeb Partner Gateway</option>
                  <option>Jio Satellite Communications Partner</option>
                  <option>Iridium Certus Emergency NTN</option>
                  <option>Inmarsat / Viasat Maritime Link</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-navy-faint mb-2">
                  Selected Connectivity Plan
                </label>
                <select
                  value={selectedPlan?.id || 'plan-home-broadband'}
                  onChange={(e) => {
                    const p = plans.find((item) => item.id === e.target.value);
                    if (p) setSelectedPlan(p);
                  }}
                  className="w-full px-3.5 py-2 rounded-md border border-silk bg-white dark:bg-slate-900 text-xs font-mono text-navy-text focus:outline-none focus:border-[#0284c7]"
                >
                  {plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — ₹{p.priceINR}/mo ({p.speed})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Transparent Billing Ledger Breakdown */}
            <div className="p-4 rounded-lg bg-black/5 dark:bg-white/5 border border-silk text-xs font-mono space-y-2">
              <div className="flex justify-between text-navy-muted">
                <span>Base Plan Subtotal:</span>
                <span className="font-semibold text-navy-text">
                  ₹{(selectedPlan?.priceINR || 3499).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-navy-muted">
                <span>Universal Service Obligation Fund (USOF 5%):</span>
                <span>₹{Math.round((selectedPlan?.priceINR || 3499) * 0.05)}</span>
              </div>
              <div className="flex justify-between text-navy-muted">
                <span>Goods and Services Tax (GST 18%):</span>
                <span>₹{Math.round((selectedPlan?.priceINR || 3499) * 0.18)}</span>
              </div>
              <div className="pt-2 border-t border-silk flex justify-between text-sm font-bold text-navy-text">
                <span>Total Payable Amount:</span>
                <span className="text-[#8b0000] dark:text-red-400">
                  ₹{Math.round((selectedPlan?.priceINR || 3499) * 1.23).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Action & Status */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="text-xs text-navy-faint font-mono flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-[#0284c7]" />
                Simulated provider adapter transaction with verifiable hash
              </div>

              <button
                type="submit"
                disabled={rechargeStatus === 'processing'}
                className="btn-primary-36 !h-10 !px-8 text-xs font-semibold w-full sm:w-auto"
              >
                {rechargeStatus === 'processing' ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Transmitting to Gateway...
                  </span>
                ) : (
                  <span>Submit Recharge & Authorize Link</span>
                )}
              </button>
            </div>
          </form>

          {/* Post-Recharge Confirmation Ledger (Idempotent verification) */}
          {rechargeStatus === 'confirmed' && (
            <div className="mt-6 p-4 rounded-lg border border-emerald-500/30 bg-emerald-500/5 text-xs font-mono space-y-2 animate-in fade-in">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                RECHARGE AUTHORIZED & BROADCASTED TO ORBITAL ROUTER
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-navy-muted pt-2 border-t border-emerald-500/20 text-[11px]">
                <div>
                  <span className="text-navy-faint block">Idempotency Key:</span>
                  <span className="text-navy-text font-bold">{idempotencyKey}</span>
                </div>
                <div>
                  <span className="text-navy-faint block">Provider Webhook Ref:</span>
                  <span className="text-[#0284c7]">{transactionHash}</span>
                </div>
                <div>
                  <span className="text-navy-faint block">Terminal Target:</span>
                  <span className="text-navy-text">
                    {rechargeType === 'satellite' ? serviceIdentifier : mobileNumber}
                  </span>
                </div>
                <div>
                  <span className="text-navy-faint block">Service Validity:</span>
                  <span className="text-emerald-600 font-bold">30 Days Active (Auto-Renewal Enabled)</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
