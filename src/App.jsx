import React, { lazy, Suspense } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BuildingStorefrontIcon,
  MegaphoneIcon,
  UserGroupIcon,
  SparklesIcon,
  ArrowRightIcon,
  ChartBarIcon,
  BoltIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { ShieldCheckIcon, CheckBadgeIcon } from '@heroicons/react/24/solid';
import Logo from './components/Logo';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Support from './pages/Support';
import Resources from './pages/Resources';
import Audit from './pages/Audit';
import Agencies from './pages/Agencies';
import Cfo from './pages/Cfo';
import Setup from './pages/Setup';
import AdSentinel from './pages/AdSentinel';
import RoiCalculator from './components/RoiCalculator';

const AiAssistant = lazy(() => import('./components/AiAssistant'));
import MerchantVideoWalkthrough from './components/MerchantVideoWalkthrough';

function usePostMountAnalytics() {
  React.useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-1GZME3VSPB';
    script.async = true;
    document.head.appendChild(script);
  }, []);
}

export function getAppUrl(path = '') {
  let partner = '';
  if (typeof window !== 'undefined') {
    try {
      partner = localStorage.getItem('404killer_partner_ref') || '';
      if (!partner) {
        const match = document.cookie.match(/404killer_partner_ref=([^;]+)/);
        if (match) partner = decodeURIComponent(match[1]);
      }
    } catch (e) {}
  }
  const base = 'https://app.404killer.com' + path;
  if (partner) {
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}ref=${encodeURIComponent(partner)}`;
  }
  return base;
}

export const STRIPE_PAYMENT_LINKS = {
  starter: {
    monthly: 'https://buy.stripe.com/8x23cwd4ifUW3fx7o59oc06', // $29.00/mo
    annual: 'https://buy.stripe.com/bJe5kE9S6cIK5nFaAh9oc07'   // $290.00/yr ($24.16/mo)
  },
  growth: {
    monthly: 'https://buy.stripe.com/8x228s0hw5gig2jgYF9oc08', // $99.00/mo
    annual: 'https://buy.stripe.com/cNiaEY6FU6kmeYffUB9oc09'   // $990.00/yr ($82.50/mo)
  },
  enterprise: {
    monthly: 'https://buy.stripe.com/3cI5kEd4i8subM3bEl9oc0a', // $299.00/mo
    annual: 'https://buy.stripe.com/8x200kaWadMO8zRdMt9oc0b'   // $2,999.00/yr ($249.91/mo)
  },
  // Aliases for existing component compatibility
  pro: {
    monthly: 'https://buy.stripe.com/8x228s0hw5gig2jgYF9oc08',
    annual: 'https://buy.stripe.com/cNiaEY6FU6kmeYffUB9oc09'
  },
  agency: {
    monthly: 'https://buy.stripe.com/3cI5kEd4i8subM3bEl9oc0a',
    annual: 'https://buy.stripe.com/8x200kaWadMO8zRdMt9oc0b'
  }
};

function usePartnerReferralTracking() {
  React.useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref') || params.get('partner') || params.get('via');
      if (ref) {
        localStorage.setItem('404killer_partner_ref', ref.trim());
        document.cookie = `404killer_partner_ref=${encodeURIComponent(ref.trim())};path=/;max-age=5184000;SameSite=Lax`;
      }
    } catch (e) {}
  }, []);
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const openPortal = (subdomain) => {
  const isDev = window.location.hostname === 'localhost';
  let port = 5173;
  if (subdomain === 'brand') port = 5174;
  if (subdomain === 'partner') port = 5175;
  if (subdomain === 'app') port = 5176;

  window.location.href = isDev
    ? `http://localhost:${port}`
    : `https://app.404killer.com`;
};

function Home() {
  const [showMerchantVideo, setShowMerchantVideo] = React.useState(false);
  const [billingCycle, setBillingCycle] = React.useState('monthly');
  const [activeRole, setActiveRole] = React.useState('dtc'); // 'dtc', 'agency', 'cfo', 'publisher'

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('video') || params.get('walkthrough') || params.get('playground')) {
      setShowMerchantVideo(true);
    }

    const handleOpenEvent = () => setShowMerchantVideo(true);
    const handleCloseEvent = () => setShowMerchantVideo(false);
    window.addEventListener('open-walkthrough', handleOpenEvent);
    window.addEventListener('close-walkthrough', handleCloseEvent);
    return () => {
      window.removeEventListener('open-walkthrough', handleOpenEvent);
      window.removeEventListener('close-walkthrough', handleCloseEvent);
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-36 md:pt-44 pb-20 px-6 relative">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-transparent blur-[120px] rounded-full pointer-events-none -z-10"></div>

        <div className="max-w-5xl mx-auto text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-sm shadow-xl text-xs md:text-sm font-bold text-emerald-400 mb-1">
            <ShieldCheckIcon className="w-4 h-4 text-emerald-400" />
            <span>Autonomous Edge Yield &amp; Signal Recovery • Sentinel Included 100% Free</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.05] drop-shadow-2xl">
            <span className="block text-theme">RECOVER 30%–50% OF LOST REVENUE BLEEDING TO</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 py-1">
              AD BLOCKERS &amp; DEAD 404 LINKS
            </span>
            <span className="block text-theme">ACROSS ANY PLATFORM.</span>
          </h1>

          {/* Interactive Role / Persona Selector */}
          <div className="pt-2 max-w-4xl mx-auto">
            <div className="text-[11px] font-black uppercase tracking-widest text-theme-muted mb-2.5 flex items-center justify-center gap-2">
              <span>🎯</span>
              <span>SELECT YOUR PERSPECTIVE:</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 p-1.5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
              <button
                type="button"
                onClick={() => setActiveRole('dtc')}
                className={`px-3 py-2.5 rounded-xl text-xs md:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeRole === 'dtc'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-lg scale-[1.02]'
                    : 'text-theme-muted hover:text-theme hover:bg-white/5'
                }`}
              >
                <span>🛍️</span>
                <span>DTC Brands</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveRole('agency')}
                className={`px-3 py-2.5 rounded-xl text-xs md:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeRole === 'agency'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 shadow-lg scale-[1.02]'
                    : 'text-theme-muted hover:text-theme hover:bg-white/5'
                }`}
              >
                <span>🤝</span>
                <span>Agency Resellers</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveRole('cfo')}
                className={`px-3 py-2.5 rounded-xl text-xs md:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeRole === 'cfo'
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg scale-[1.02]'
                    : 'text-theme-muted hover:text-theme hover:bg-white/5'
                }`}
              >
                <span>🏛️</span>
                <span>Brand CFOs</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveRole('publisher')}
                className={`px-3 py-2.5 rounded-xl text-xs md:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeRole === 'publisher'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg scale-[1.02]'
                    : 'text-theme-muted hover:text-theme hover:bg-white/5'
                }`}
              >
                <span>🏢</span>
                <span>Enterprise &amp; High-SKU</span>
              </button>
            </div>
          </div>

          {/* Dynamic Role Card */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-6 md:p-8 max-w-4xl mx-auto shadow-2xl backdrop-blur-xl transition-all text-left">
            {activeRole === 'dtc' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    <span>🛍️</span>
                    <span>For On-Line DTC Merchants &amp; E-Commerce Brands</span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400">
                    Works with Shopify, BigCommerce, Magento, WooCommerce &amp; Custom Headless
                  </span>
                </div>
                <p className="text-base md:text-lg text-theme leading-relaxed">
                  Never lose another customer or paid ad click to a dead URL or sold-out item. <strong className="text-emerald-400">404 Killer™ Sentinel</strong> intercepts broken links in &lt;50ms, auto-redirects buyers to the closest matching in-stock SKU, and keeps Meta/TikTok UTM attribution 100% intact.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-theme-muted">
                  <span className="flex items-center gap-1.5"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> Zero manual CSV redirects</span>
                  <span className="flex items-center gap-1.5"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> Out-of-Stock ad salvage</span>
                  <span className="flex items-center gap-1.5"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> 1-Click install (3 mins)</span>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <a
                    href="#pricing"
                    className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:brightness-110 text-slate-950 rounded-full font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    Start Free 7-Day Trial ($29/mo) <ArrowRightIcon className="w-4 h-4" />
                  </a>
                  <Link
                    to="/audit"
                    className="w-full sm:w-auto px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-theme rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2"
                  >
                    ⚡ Run Free Storefront Audit
                  </Link>
                  <button
                    type="button"
                    onClick={() => setShowMerchantVideo(true)}
                    className="w-full sm:w-auto px-5 py-3.5 text-xs text-emerald-400 font-bold hover:underline flex items-center justify-center gap-1"
                  >
                    <span>▶</span> Watch Interactive Video Tour
                  </button>
                </div>
              </div>
            )}

            {activeRole === 'agency' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                    <span>🤝</span>
                    <span>Authorized Wholesale Reseller Partner Program</span>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                    20% Wholesale Margin
                  </span>
                </div>
                <p className="text-base md:text-lg text-theme leading-relaxed">
                  Protect your clients' ROAS against dead landing pages and Safari ITP attribution loss. Authorized agencies receive a <strong className="text-cyan-400">20% wholesale discount off MSRP</strong> on all fixed subscription licenses (<strong className="text-white">$239.20/mo</strong> vs $299/mo MSRP) to bundle directly into your monthly client management retainers.
                </p>
                <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-3 text-[11px] text-slate-300">
                  <strong className="text-cyan-400">Partner Policy:</strong> Wholesale 20% discount applies strictly to fixed SaaS subscription licensing. Agencies register their agency and client domains in the Partner Portal.
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <Link
                    to="/agencies"
                    className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:brightness-110 text-slate-950 rounded-full font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    Open Agency Reseller Portal &rarr;
                  </Link>
                  <Link
                    to="/audit"
                    className="w-full sm:w-auto px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-theme rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2"
                  >
                    Co-Branded Client Audit Scanner
                  </Link>
                </div>
              </div>
            )}

            {activeRole === 'cfo' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase tracking-wider">
                    <span>🏛️</span>
                    <span>Chief Financial Officers &amp; Finance Leaders</span>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                    Fiduciary P&amp;L Recovery
                  </span>
                </div>
                <p className="text-base md:text-lg text-theme leading-relaxed">
                  Stop the silent 15%–30% post-click revenue bleed on paid Meta, Google, and TikTok acquisition spend. <strong className="text-purple-400">DevRevIQ operates with strict fiduciary governance:</strong> zero PII collection, strict PCI-DSS `/checkout` exclusion, transparent enterprise terms, and zero undisclosed fees.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-theme-muted">
                  <span className="flex items-center gap-1.5"><CheckBadgeIcon className="w-4 h-4 text-purple-400 shrink-0" /> Mathematical dual-ledger audit</span>
                  <span className="flex items-center gap-1.5"><CheckBadgeIcon className="w-4 h-4 text-purple-400 shrink-0" /> 30-Day risk-free guarantee</span>
                  <span className="flex items-center gap-1.5"><CheckBadgeIcon className="w-4 h-4 text-purple-400 shrink-0" /> Instant EBITDA expansion</span>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <Link
                    to="/cfo"
                    className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-purple-500 to-indigo-500 hover:brightness-110 text-white rounded-full font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    View CFO Playbook &amp; Financial Model &rarr;
                  </Link>
                  <Link
                    to="/audit"
                    className="w-full sm:w-auto px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-theme rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2"
                  >
                    Run Executive Store Bleed Audit
                  </Link>
                </div>
              </div>
            )}

            {activeRole === 'publisher' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                    <span>🏢</span>
                    <span>High-Volume Retail Fleets &amp; 10,000+ SKU Catalogs</span>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                    Custom Multi-Store Fleet
                  </span>
                </div>
                <p className="text-base md:text-lg text-theme leading-relaxed">
                  Never let seasonal catalog migrations, out-of-stock product lines, or broken influencer links bleed your checkout revenue. <strong className="text-amber-400">404 Killer™ Enterprise</strong> intercepts dead URLs at the edge in &lt;15ms, auto-routing high-intent shoppers to live in-stock alternatives while preserving 100% of Meta, Google, and TikTok UTM campaign attribution.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-theme-muted">
                  <span className="flex items-center gap-1.5"><CheckBadgeIcon className="w-4 h-4 text-amber-400 shrink-0" /> Unlimited SKUs &amp; 1,000+ store fleets</span>
                  <span className="flex items-center gap-1.5"><CheckBadgeIcon className="w-4 h-4 text-amber-400 shrink-0" /> Real-time out-of-stock AI routing</span>
                  <span className="flex items-center gap-1.5"><CheckBadgeIcon className="w-4 h-4 text-amber-400 shrink-0" /> Dedicated SLA &amp; custom webhooks</span>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <Link
                    to="/audit"
                    className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 text-slate-950 rounded-full font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    Run Multi-Store Fleet Bleed Audit &rarr;
                  </Link>
                  <a
                    href="mailto:djohnson@404killer.com?subject=Enterprise%20Store%20Fleet%20Inquiry"
                    className="w-full sm:w-auto px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-theme rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2"
                  >
                    Contact Enterprise Solutions
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 flex items-center justify-center gap-3 text-theme-muted text-xs font-bold uppercase tracking-wider">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            Universal Edge CDN (&lt;15ms) • 3-Min Universal GTM Tag • 7-Day Free Pilot
          </div>
        </div>
      </section>

      {/* Live Social Proof Benchmark Bar */}
      <div className="border-y border-white/5 bg-white/5 backdrop-blur-sm py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl md:text-3xl font-black text-emerald-400">50,000+ SKUs</div>
            <div className="text-xs text-theme-muted uppercase tracking-wider font-semibold mt-1">Audited & Monitored Daily</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-cyan-400">0 Active 404s</div>
            <div className="text-xs text-theme-muted uppercase tracking-wider font-semibold mt-1">100% Auto-Healed at Edge</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-purple-400">AI AEO Schema</div>
            <div className="text-xs text-theme-muted uppercase tracking-wider font-semibold mt-1">Live for Google Overviews</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-emerald-400">$0 Wasted</div>
            <div className="text-xs text-theme-muted uppercase tracking-wider font-semibold mt-1">Ad Spend Protected</div>
          </div>
        </div>
      </div>

      {/* Core Revenue Shield Pillars */}
      <section id="features" className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-black uppercase tracking-widest mb-3">
              Autonomous Storefront Sentinel
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-theme tracking-tight mb-4">
              Six Automated Shields. Zero Leaked Revenue.
            </h2>
            <p className="text-theme-muted text-lg max-w-2xl mx-auto">
              E-commerce stores and digital platforms lose thousands every month to broken URLs, expired SSL certificates, and out-of-stock ad bounces. 404 Killer handles it all autonomously.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Shield 1: 404 Auto-Healer */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-8 rounded-3xl relative overflow-hidden backdrop-blur-sm hover:border-emerald-500/40 transition-all group">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                <ShieldCheckIcon className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-theme">Autonomous 404 Healer</h3>
              <p className="text-theme-muted mb-6 leading-relaxed text-sm">
                Crawls your storefront 24/7. When a shopper hits a deleted product, expired promo link, or 404 URL, it instantly applies a sub-15ms 301 redirect to the closest category match.
              </p>
              <ul className="space-y-2.5 text-xs text-theme-muted">
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-400" /> Zero manual CSV imports or spreadsheets
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-400" /> Protects Google SEO keyword rankings
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-400" /> Instant edge-level redirect resolution
                </li>
              </ul>
            </div>

            {/* Shield 2: Ad Campaign Protector */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-8 rounded-3xl relative overflow-hidden backdrop-blur-sm hover:border-cyan-500/40 transition-all group">
              <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6 border border-cyan-500/20">
                <BoltIcon className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-theme">Paid Ad Spend Sentinel</h3>
              <p className="text-theme-muted mb-6 leading-relaxed text-sm">
                Intercepts inbound ad traffic from Meta, TikTok, and Google Ads. If a promoted product URL changes or breaks, shoppers are routed to matching active products with full UTM attribution intact.
              </p>
              <ul className="space-y-2.5 text-xs text-theme-muted">
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-cyan-400" /> Never burn paid ad clicks on 404 errors
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-cyan-400" /> Preserves full UTM campaign tracking
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-cyan-400" /> Safeguards ROAS and conversion rates
                </li>
              </ul>
            </div>

            {/* Shield 3: Out-of-Stock Ad Salvage (PRO) */}
            <div className="bg-[var(--card-bg)] border border-emerald-500/30 p-8 rounded-3xl relative overflow-hidden backdrop-blur-sm hover:border-emerald-500/60 transition-all group shadow-lg">
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-wider mb-4 border border-emerald-500/30">
                Pro Sentinel
              </div>
              <div className="w-14 h-14 bg-rose-500/10 rounded-2xl flex items-center justify-center mb-6 border border-rose-500/20">
                <BuildingStorefrontIcon className="w-7 h-7 text-rose-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-theme">Out-of-Stock Ad Guard</h3>
              <p className="text-theme-muted mb-6 leading-relaxed text-sm">
                When paid ad traffic lands on sold-out SKUs (<code className="text-emerald-400 text-xs">inventory &le; 0</code>), automatically displays high-converting in-stock recommendations and back-in-stock capture.
              </p>
              <ul className="space-y-2.5 text-xs text-theme-muted">
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-rose-400" /> Rescues shoppers from dead-end sold out pages
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-rose-400" /> Recommends similar in-stock catalog items
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-rose-400" /> Recovers \$2.50–\$5.00 CPC cost per click
                </li>
              </ul>
            </div>

            {/* Shield 4: Redirect Chain & Loop Compressor (PRO) */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-8 rounded-3xl relative overflow-hidden backdrop-blur-sm hover:border-cyan-500/40 transition-all group">
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-wider mb-4 border border-cyan-500/30">
                Pro Sentinel
              </div>
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20">
                <ArrowRightIcon className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-theme">Loop & Chain Compressor</h3>
              <p className="text-theme-muted mb-6 leading-relaxed text-sm">
                Detects multi-hop 301 chains (A &rarr; B &rarr; C) and resolves them into direct 1-step redirects. Automatically breaks circular redirect loops that crash mobile browsers.
              </p>
              <ul className="space-y-2.5 text-xs text-theme-muted">
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-blue-400" /> Eliminates "Too Many Redirects" errors
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-blue-400" /> Prevents Google SEO crawl-budget penalties
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-blue-400" /> Compresses slow multi-hop lag down to zero
                </li>
              </ul>
            </div>

            {/* Shield 5: Zombie Script & Media Sentinel (PRO) */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-8 rounded-3xl relative overflow-hidden backdrop-blur-sm hover:border-amber-500/40 transition-all group">
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-black uppercase tracking-wider mb-4 border border-amber-500/30">
                Pro Sentinel
              </div>
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 border border-amber-500/20">
                <ChartBarIcon className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-theme">Zombie Script & Media Guard</h3>
              <p className="text-theme-muted mb-6 leading-relaxed text-sm">
                Audits your storefront theme for broken CDN media, 0-byte images, and orphaned JavaScript left behind by uninstalled apps that cause 500 errors and stall page loads.
              </p>
              <ul className="space-y-2.5 text-xs text-theme-muted">
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-amber-400" /> Catches 404 broken product image thumbnails
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-amber-400" /> Identifies ghost tracking scripts slowing DOM
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-amber-400" /> Boosts Google Core Web Vitals speed score
                </li>
              </ul>
            </div>

            {/* Shield 6: AEO & AI Search Schema */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] p-8 rounded-3xl relative overflow-hidden backdrop-blur-sm hover:border-purple-500/40 transition-all group">
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/20">
                <SparklesIcon className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-theme">1-Click AI Search Schema</h3>
              <p className="text-theme-muted mb-6 leading-relaxed text-sm">
                Injects Google AI Overview, Perplexity, and ChatGPT structured JSON-LD schemas (<code className="text-emerald-400 text-xs">Product</code>, <code className="text-emerald-400 text-xs">FAQPage</code>, <code className="text-emerald-400 text-xs">BreadcrumbList</code>) so conversational AI engines cite your store.
              </p>
              <ul className="space-y-2.5 text-xs text-theme-muted">
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-purple-400" /> Formatted for Google AI Overviews
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-purple-400" /> Automatic seasonal FAQ schema generation
                </li>
                <li className="flex items-center gap-2 text-theme font-medium">
                  <CheckCircleIcon className="w-4 h-4 text-purple-400" /> Unlocks rich product snippet rankings
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive ROI Calculator */}
      <RoiCalculator />

      {/* Pricing Section (3 Tiers: Core, Enterprise Sentinel, and Performance Yield Recovery) */}
      <section id="pricing" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-widest mb-3">
              Transparent Performance & Platform Pricing
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-theme tracking-tight mb-4">
              Predictable Infrastructure. Aligned Performance Upside.
            </h2>
            <p className="text-theme-muted text-lg max-w-2xl mx-auto">
              Deploy autonomous broken-link healing on self-serve licensing, or activate our <strong className="text-emerald-400">Hybrid Enterprise Model ($299/mo base + 15% of verified recovered revenue)</strong> to align our incentives 100% with your bottom-line ROAS.
            </p>

            {/* Monthly / Annual Billing Toggle */}
            <div className="mt-8 inline-flex items-center p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black shadow-md'
                    : 'text-theme-muted hover:text-theme'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-6 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  billingCycle === 'annual'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black shadow-md'
                    : 'text-theme-muted hover:text-theme'
                }`}
              >
                <span>Annual Billing</span>
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                  billingCycle === 'annual' ? 'bg-slate-950 text-emerald-300' : 'bg-emerald-500/20 text-emerald-400'
                }`}>
                  Save up to 44%
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
            {/* Tier 1: Sentinel Core (Self-Serve) */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-8 flex flex-col justify-between backdrop-blur-sm hover:border-emerald-500/30 transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs uppercase font-bold text-emerald-400 tracking-wider">Self-Serve Core</div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-theme">7-Day Free Trial</span>
                </div>
                <h3 className="text-2xl font-black text-theme mb-3">Sentinel Core</h3>
                <p className="text-sm text-theme-muted mb-6">
                  Perfect for emerging e-commerce stores (up to 1,000 SKUs) wanting automated broken URL healing and paid ad UTM protection without complexity.
                </p>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-theme">
                      {billingCycle === 'annual' ? '$290.00' : '$29.00'}
                    </span>
                    <span className="text-theme-muted text-sm font-semibold">
                      {billingCycle === 'annual' ? '/ year' : '/ month'}
                    </span>
                  </div>
                  <div className="text-theme-muted text-xs mt-1">
                    {billingCycle === 'annual' ? (
                      <>Billed annually (<strong className="text-emerald-400">$24.16/mo</strong>) • Save $58/yr</>
                    ) : (
                      <>or <strong className="text-emerald-400">$290/year</strong> ($24.16/mo) • Cancel anytime</>
                    )}
                  </div>
                </div>

                <ul className="space-y-3.5 text-xs text-theme-muted mb-8">
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> Autonomous 24/7 404 broken URL crawl & healing (Up to 1,000 SKUs)</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>SSL Certificate & Domain Sentinel:</strong> 24/7 TLS check & expiry alerts</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> Meta, Google & TikTok ad spend UTM link protector</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> Instant 301 redirects to closest active categories</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> 1-Click AEO & Google AI Overview structured data</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>Universal Compatibility:</strong> 3-Minute Google Tag Manager (GTM) or 1-Line Tag</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> 7-Day Free Trial • 30-Day Money-Back Guarantee</li>
                </ul>
              </div>
              <div>
                <a
                  href={billingCycle === 'annual' ? STRIPE_PAYMENT_LINKS.starter.annual : STRIPE_PAYMENT_LINKS.starter.monthly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-theme font-black text-center transition-all block text-sm shadow-md cursor-pointer"
                >
                  {billingCycle === 'annual' ? 'Start Free Trial ($290/yr)' : 'Start Free Trial ($29/mo)'}
                </a>
                <div className="text-center text-[11px] text-theme-muted mt-2.5 font-medium">
                  ⚡ 3-Min GTM Tag • 7-Day Free Trial
                </div>
              </div>
            </div>

            {/* Tier 2: Sentinel Enterprise (Hybrid Performance Model) */}
            <div className="bg-gradient-to-b from-emerald-950/40 via-[var(--card-bg)] to-[var(--card-bg)] border-2 border-emerald-500 rounded-3xl p-8 flex flex-col justify-between backdrop-blur-md relative shadow-[0_0_50px_-10px_rgba(16,185,129,0.3)]">
              <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black text-[11px] px-3.5 py-1 rounded-full uppercase tracking-wider shadow-lg">
                ⭐ Most Popular • Hybrid Model
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs uppercase font-bold text-emerald-400 tracking-wider">Enterprise Performance Partner</div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Base + Aligned 15% Lift
                  </span>
                </div>
                <h3 className="text-2xl font-black text-theme mb-3">Sentinel Enterprise (Hybrid)</h3>
                <p className="text-sm text-theme-muted mb-6">
                  Engineered for high-SKU retailers, performance advertisers, and brands managing $500k to $50M+ in paid Google &amp; Meta ad spend.
                </p>

                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-theme">
                      {billingCycle === 'annual' ? '$2,999.00' : '$299.00'}
                    </span>
                    <span className="text-theme-muted text-sm font-semibold">
                      {billingCycle === 'annual' ? '/ year base' : '/ month base'}
                    </span>
                  </div>
                  <div className="text-sm font-black text-emerald-400 mt-1.5 flex items-center gap-1.5">
                    <span>+ 15% Fee on Verified Recovered Revenue</span>
                  </div>
                  <div className="text-theme-muted text-[11px] mt-1">
                    {billingCycle === 'annual' ? (
                      <>Billed annually base (<strong className="text-emerald-400">$249.91/mo</strong>) • Save $589/yr on base platform fee</>
                    ) : (
                      <>or <strong className="text-emerald-400">$2,999/year</strong> base ($249.91/mo) • Instant GTM Tag Activation</>
                    )}
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-emerald-500/20 flex flex-col gap-1">
                    <span className="text-[11px] text-emerald-300 font-bold flex items-center gap-1">
                      <span>✓</span> Up to 25,000+ Active SKUs or 5 Client Brands Included
                    </span>
                    <span className="text-[11px] text-cyan-300 font-bold flex items-center gap-1">
                      <span>✓</span> 15% Performance Fee strictly on net audited sales lift
                    </span>
                    <span className="text-[11px] text-theme-muted font-medium flex items-center gap-1">
                      <span>✓</span> Pure Found Money: You only pay when dead clicks turn into sales
                    </span>
                  </div>
                </div>

                <ul className="space-y-3.5 text-xs text-theme-muted mb-8">
                  <li className="flex items-center gap-2 text-theme font-semibold"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>Up to 25,000+ Active SKUs or 5 Client Brands Included</strong></li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>Universal GTM &amp; Edge Proxy:</strong> 3-min deploy on Shopify, Magento, BigCommerce, Custom</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>Ad Landing Page Sentinel:</strong> Real-time monitoring &amp; instant healing of Google Shopping &amp; Meta URLs</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>Dynamic In-Stock Fitment Rerouting:</strong> Automatically directs out-of-stock items to nearest active SKU</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>Closed-Loop DSP &amp; Ad Attribution:</strong> Restores Meta CAPI &amp; Google PMax conversion tracking</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>Audit-Grade Dual-Ledger Verification:</strong> 5% synthetic holdout proves 100% incremental revenue lift</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>Email Pre-Flight QA:</strong> Klaviyo / ESP test send auditor</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-emerald-400 shrink-0" /> <strong>Multi-Store Agency Portal:</strong> Single dashboard for all warehouses &amp; domains</li>
                </ul>
              </div>
              <div>
                <a
                  href={billingCycle === 'annual' ? STRIPE_PAYMENT_LINKS.enterprise.annual : STRIPE_PAYMENT_LINKS.enterprise.monthly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:brightness-110 text-slate-950 font-black text-center transition-all block shadow-lg text-sm cursor-pointer"
                >
                  {billingCycle === 'annual' ? 'Activate Hybrid Enterprise ($2,999/yr Base + 15%)' : 'Activate Hybrid Enterprise ($299/mo Base + 15%)'}
                </a>
                <div className="flex items-center justify-center gap-2 text-center text-[11px] text-theme-muted mt-2 font-medium">
                  <span>Fixed Annual PO Available (Excludes Rev-Share)</span>
                  <span>•</span>
                  <Link to="/agencies" className="text-cyan-400 hover:underline">
                    Agency Wholesale (20% Off) &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Tier 3: Corporate HoldCo & Apex Networks */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-8 flex flex-col justify-between backdrop-blur-sm hover:border-cyan-500/40 transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs uppercase font-bold text-cyan-400 tracking-wider">Corporate HoldCo &amp; Networks</div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    Custom Architecture
                  </span>
                </div>
                <h3 className="text-2xl font-black text-theme mb-3">404 Killer™ Enterprise Fleet &amp; HoldCo</h3>
                <p className="text-sm text-theme-muted mb-6">
                  Tailored for enterprise DTC brands, multi-store holding companies (100k+ SKUs), and high-volume merchant fleets requiring dedicated edge healing nodes.
                </p>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4 mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-theme">
                      Custom
                    </span>
                    <span className="text-theme-muted text-sm font-semibold">
                      / platform base
                    </span>
                  </div>
                  <div className="text-sm font-black text-cyan-400 mt-1.5 flex items-center gap-1.5">
                    <span>+ Tiered Enterprise Performance Floor</span>
                  </div>
                  <div className="text-theme-muted text-[11px] mt-1">
                    Custom MSA &amp; SLA for enterprise holdcos, multi-brand fleets, &amp; retail networks
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-cyan-500/20 flex flex-col gap-1">
                    <span className="text-[11px] text-cyan-300 font-bold flex items-center gap-1">
                      <span>✓</span> Unlimited SKUs &amp; Enterprise Multi-Domain Fleet (1,000+ Stores)
                    </span>
                    <span className="text-[11px] text-emerald-300 font-bold flex items-center gap-1">
                      <span>✓</span> Dedicated Global Edge Compute (Cloudflare / Fastly / AWS)
                    </span>
                  </div>
                </div>

                <ul className="space-y-3.5 text-xs text-theme-muted mb-8">
                  <li className="flex items-center gap-2 text-theme font-semibold"><CheckBadgeIcon className="w-4 h-4 text-cyan-400 shrink-0" /> <strong>Unlimited SKUs &amp; Enterprise Multi-Domain Fleet (1,000+ Stores)</strong></li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-cyan-400 shrink-0" /> <strong>Dedicated Global Edge Healing Nodes:</strong> Sub-15ms autonomous redirect &amp; payload delivery</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-cyan-400 shrink-0" /> <strong>Out-of-Stock AI Auto-Recovery:</strong> Zero-latency substitution matching &amp; cart rescue</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-cyan-400 shrink-0" /> <strong>Paid Campaign URL Guardian:</strong> Rescues broken UTMs, TikTok, Meta &amp; Google Shopping ads</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-cyan-400 shrink-0" /> <strong>Multi-Store Real-Time Health Dashboard:</strong> Global SKU inventory &amp; 404 leakage monitoring</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-cyan-400 shrink-0" /> <strong>White-Glove Engineering &amp; Catalog Migration:</strong> Custom staging QA sandbox &amp; ERP integration</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-cyan-400 shrink-0" /> <strong>Custom Legal SLA &amp; Compliance Rider:</strong> 99.99% uptime guarantee &amp; security indemnification</li>
                  <li className="flex items-center gap-2 text-theme font-medium"><CheckBadgeIcon className="w-4 h-4 text-cyan-400 shrink-0" /> <strong>Quarterly Board-Ready EBITDA Lift Audits:</strong> Independent CPA/BI-ready report exports</li>
                </ul>
              </div>
              <div>
                <a
                  href="mailto:djohnson@404killer.com?subject=Enterprise%20HoldCo%20Architecture%20Inquiry"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:brightness-110 text-slate-950 font-black text-center transition-all block shadow-lg text-sm cursor-pointer"
                >
                  Schedule Enterprise Architecture Briefing &rarr;
                </a>
                <div className="flex items-center justify-center gap-2 text-center text-[11px] text-theme-muted mt-2 font-medium">
                  <span>Dedicated Solutions Architect</span>
                  <span>•</span>
                  <span className="text-cyan-400">Direct: (775) 525-6711</span>
                </div>
              </div>
            </div>
          </div>

          {/* Legal Acceptance Notice */}
          <div className="mt-12 text-center max-w-3xl mx-auto px-4">
            <p className="text-xs text-theme-muted leading-relaxed">
              By activating 404 Killer™ App, you agree to our{' '}
              <Link to="/terms" className="text-emerald-400 underline font-semibold hover:text-emerald-300">
                Master Customer Agreement & Terms of Service
              </Link>{' '}
              and our{' '}
              <Link to="/privacy" className="text-emerald-400 underline font-semibold hover:text-emerald-300">
                Strict Privacy Guarantee
              </Link>
              . Specific customer and merchant data is strictly confidential and <strong>never shared or sold</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Video Walkthrough Modal */}
      {showMerchantVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6"
          onClick={() => setShowMerchantVideo(false)}
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-5xl">
            <Suspense fallback={<div className="p-12 text-center text-white font-bold">Loading Video Walkthrough...</div>}>
              <MerchantVideoWalkthrough onClose={() => setShowMerchantVideo(false)} />
            </Suspense>
          </div>
        </div>
      )}
    </>
  );
}

function WalkthroughPage() {
  const navigate = useNavigate();
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-6 flex items-center justify-between">
        <Link to="/" className="text-sm font-semibold text-emerald-400 hover:underline flex items-center gap-2">
          &larr; Back to 404 Killer™ App Home
        </Link>
      </div>
      <div className="rounded-3xl overflow-hidden border border-[var(--card-border)] bg-[var(--card-bg)] shadow-2xl p-6">
        <Suspense fallback={<div className="p-12 text-center text-white font-bold">Loading Video Walkthrough...</div>}>
          <MerchantVideoWalkthrough onClose={() => navigate('/')} />
        </Suspense>
      </div>
    </div>
  );
}

function App() {
  usePostMountAnalytics();
  usePartnerReferralTracking();
  const location = useLocation();
  const [isLoginOpen, setIsLoginOpen] = React.useState(false);
  const [theme, setTheme] = React.useState(document.documentElement.getAttribute('data-theme') || '');

  const toggleTheme = () => {
    const newTheme = theme === 'enterprise' ? '' : 'enterprise';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-theme selection:bg-emerald-500 selection:text-white font-sans overflow-x-hidden flex flex-col transition-colors duration-500">
      {/* Navigation */}
      <nav
        className="fixed w-full z-50 bg-[var(--color-bg)]/80 backdrop-blur-md border-b border-[var(--card-border)]"
        style={{ WebkitTransform: 'translateZ(0)', transform: 'translateZ(0)', willChange: 'transform' }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          <Link 
            to="/" 
            className="shrink-0 flex items-center mr-4 lg:mr-8"
            onClick={() => { if (window.location.pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <Logo className="h-8 md:h-12" textColor="text-theme" theme={theme} />
          </Link>
          <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8 text-xs lg:text-sm font-medium text-theme-muted shrink-0">
            <Link 
              to="/audit" 
              state={{ resetTime: Date.now() }}
              onClick={() => {
                window.dispatchEvent(new CustomEvent('reset-audit-scan'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 cursor-pointer"
            >
              <span>⚡</span> Free Store Audit
            </Link>
            <a 
              href="/#features" 
              onClick={(e) => {
                window.dispatchEvent(new CustomEvent('close-walkthrough'));
                if (location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                  window.history.pushState(null, '', '/#features');
                }
              }}
              className="hover:text-theme transition-colors whitespace-nowrap"
            >
              Features
            </a>
            <a 
              href="/#roi-calculator" 
              onClick={(e) => {
                window.dispatchEvent(new CustomEvent('close-walkthrough'));
                if (location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('roi-calculator')?.scrollIntoView({ behavior: 'smooth' });
                  window.history.pushState(null, '', '/#roi-calculator');
                }
              }}
              className="hover:text-theme transition-colors whitespace-nowrap hidden lg:inline-block"
            >
              ROI Calculator
            </a>
            <a 
              href="/#pricing" 
              onClick={(e) => {
                window.dispatchEvent(new CustomEvent('close-walkthrough'));
                if (location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                  window.history.pushState(null, '', '/#pricing');
                }
              }}
              className="hover:text-theme transition-colors whitespace-nowrap"
            >
              Pricing
            </a>
            <Link to="/agencies" className="hover:text-theme transition-colors font-medium whitespace-nowrap hidden xl:inline-block">Agency Resellers (20% Off)</Link>
            <Link to="/cfo" className="text-cyan-400 hover:text-cyan-300 transition-colors font-bold whitespace-nowrap hidden xl:inline-block">CFO Playbook</Link>
            <Link to="/resources" className="hover:text-theme transition-colors whitespace-nowrap hidden 2xl:inline-block">Guides & Docs</Link>
            <button
              type="button"
              onClick={() => {
                if (window.location.pathname !== '/') {
                  window.location.href = '/walkthrough';
                } else {
                  const event = new CustomEvent('open-walkthrough');
                  window.dispatchEvent(event);
                }
              }}
              className="text-emerald-400 hover:text-emerald-300 transition-colors hidden xl:flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              <span>▶</span> Watch Video
            </button>
          </div>
          <div className="flex items-center gap-3 shrink-0 ml-auto md:ml-0">
            <a
              href="/#pricing"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault();
                  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                  window.history.pushState(null, '', '/#pricing');
                }
              }}
              className="px-5 md:px-7 py-2 md:py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:brightness-110 text-slate-950 rounded-full text-xs md:text-sm font-black transition-all shadow-[0_0_25px_rgba(16,185,129,0.35)] cursor-pointer whitespace-nowrap"
            >
              Start Free Trial &rarr;
            </a>
          </div>
        </div>
      </nav>

      {/* Main Routing Content */}
      <main className="flex-grow pt-20">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/audit" element={<Audit key={location.key} />} />
          <Route path="/adsentinel" element={<AdSentinel />} />
          <Route path="/ad-sentinel" element={<AdSentinel />} />
          <Route path="/agencies" element={<Agencies />} />
          <Route path="/cfo" element={<Cfo />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="/install" element={<Setup />} />
          <Route path="/walkthrough" element={<WalkthroughPage />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer
        className="border-t border-[var(--card-border)] py-12 text-center text-theme-muted text-sm mt-12 bg-[var(--card-bg)]/50 backdrop-blur-sm"
        style={{ WebkitTransform: 'translateZ(0)', transform: 'translateZ(0)' }}
      >
        <div className="flex justify-center mb-6 opacity-75 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
          <Link to="/">
            <Logo className="h-10" showText={false} theme={theme} />
          </Link>
        </div>
        <p className="mb-2 text-theme-muted">© 2026 404 Killer™ App: Revenue Shield. A DevRevIQ, LLC Enterprise Asset. All Rights Reserved.</p>
        <p className="mb-4 text-xs text-theme-muted/70">404 Killer™ and AdSentinel™ are trademarks of DevRevIQ, LLC.</p>
        <div className="flex justify-center gap-6 flex-wrap">
          <Link 
            to="/audit" 
            state={{ resetTime: Date.now() }}
            onClick={() => {
              window.dispatchEvent(new CustomEvent('reset-audit-scan'));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-emerald-400 hover:text-emerald-300 transition-colors font-bold"
          >
            ⚡ Free Store Audit
          </Link>
          <a href="https://adsentinelai.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors font-bold">⚡ AdSentinel AI™ (Enterprise Ad-Tech) &rarr;</a>
          <a href="https://devreviq.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-300 transition-colors">DevRevIQ Corporate</a>
          <Link to="/setup" className="text-emerald-400 hover:text-emerald-300 transition-colors font-bold">🛠️ Tag Setup &amp; Verifier</Link>
          <Link to="/cfo" className="text-cyan-400 hover:text-cyan-300 transition-colors font-bold">🏛️ CFO Playbook &amp; P&amp;L Model</Link>
          <Link to="/agencies" className="text-theme-muted hover:text-theme transition-colors font-semibold">Agency Resellers (20% Wholesale)</Link>
          <Link to="/support" className="text-theme-muted hover:text-theme transition-colors font-bold">Support</Link>
          <Link to="/privacy" className="text-theme-muted hover:text-theme transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="text-theme-muted hover:text-theme transition-colors">Terms of Service</Link>
          <Link to="/resources" className="text-theme-muted hover:text-theme transition-colors">Downloadable Guides</Link>
        </div>
      </footer>

      <Suspense fallback={null}>
        <AiAssistant />
      </Suspense>
    </div>
  );
}

export default App;
