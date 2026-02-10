import { useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Clock3,
  Home,
  Menu,
  MessageSquare,
  PiggyBank,
  ShieldCheck,
  Star,
  Users,
  Wrench,
  X,
} from 'lucide-react'

const navLinks = [
  { label: 'For Homeowners', href: '#homeowners' },
  { label: 'For Property Managers', href: '#managers' },
  { label: 'Pricing', href: '#pricing' },
]

const audienceCards = [
  {
    id: 'homeowners',
    icon: Home,
    title: 'For Homeowners',
    description:
      'Stay informed, approve work fast, and protect your property value with transparent maintenance updates.',
    points: ['Real-time maintenance timeline', 'Photo and cost approvals', 'Smart reminders for routine care'],
    cta: 'Explore Homeowner Tools',
  },
  {
    id: 'managers',
    icon: Building2,
    title: 'For Property Managers',
    description:
      'Reduce manual coordination, automate follow-ups, and keep every property guest-ready from one dashboard.',
    points: ['Centralized work order queue', 'Vendor coordination workflows', 'Portfolio-level performance insights'],
    cta: 'Explore Manager Tools',
  },
]

const featureCards = [
  {
    icon: Clock3,
    title: 'Faster Turnarounds',
    text: 'Slash response time with automation that routes tasks instantly to the right vendor.',
  },
  {
    icon: ShieldCheck,
    title: 'Built for Trust',
    text: 'Every task has timestamps, approvals, and documentation so stakeholders stay aligned.',
  },
  {
    icon: BarChart3,
    title: 'Actionable Reporting',
    text: 'Track spend, maintenance trends, and completion rates to optimize operations.',
  },
]

const pricingCards = [
  {
    name: 'Starter',
    price: '$49',
    note: '/month per property',
    features: ['Core maintenance workflows', 'Unlimited homeowner updates', 'Email support'],
  },
  {
    name: 'Growth',
    price: '$99',
    note: '/month per property',
    features: ['Advanced automations', 'Vendor performance analytics', 'Priority support'],
    highlighted: true,
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary">
          <a href="#" className="text-xl font-bold tracking-tight text-blue-700" aria-label="TIDY home">
            TIDY
          </a>

          <button
            type="button"
            className="inline-flex items-center rounded-md border border-slate-300 p-2 text-slate-700 md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm font-medium text-slate-700 transition hover:text-blue-700">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3">
              <button className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                Login
              </button>
              <button className="rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800">
                Get Started
              </button>
            </div>
          </div>
        </nav>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">Login</button>
                <button className="rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white">Get Started</button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14 lg:px-8 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
              <ShieldCheck className="h-4 w-4" /> Trusted by modern property teams
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Property operations that delight homeowners and empower managers.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              TIDY.com unifies maintenance, communication, and performance reporting so every property stays protected,
              profitable, and stress-free.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800">
                Start Free Trial <ArrowRight className="h-4 w-4" />
              </button>
              <button className="inline-flex items-center justify-center rounded-md border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Book a Demo
              </button>
            </div>
            <ul className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-700" /> SOC-2 aligned infrastructure
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-700" /> 99.9% platform uptime
              </li>
            </ul>
          </div>

          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-7" aria-label="Customer proof">
            <p className="text-sm font-semibold text-slate-700">Operations Snapshot</p>
            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">Avg. resolution time</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">-38%</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">Homeowner satisfaction</p>
                <p className="mt-1 flex items-center gap-1 text-2xl font-bold text-slate-900">
                  4.9 <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">Properties managed</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">12,000+</p>
              </div>
            </div>
          </aside>
        </section>

        <section className="border-y border-slate-200 bg-slate-50/70 py-14" aria-labelledby="audience-heading">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 id="audience-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Purpose-built for both sides of property operations
            </h2>
            <p className="mt-3 max-w-3xl text-slate-600">
              One platform, two tailored experiences—so homeowners feel confident and property managers stay in control.
            </p>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {audienceCards.map((audience) => (
                <article key={audience.id} id={audience.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-blue-50 p-2 text-blue-700">
                      <audience.icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl font-semibold text-slate-900">{audience.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">{audience.description}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {audience.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
                    {audience.cta} <ArrowRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Why teams choose TIDY
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featureCards.map((feature) => (
              <article key={feature.title} className="rounded-xl border border-slate-200 p-5">
                <feature.icon className="h-6 w-6 text-blue-700" />
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="border-t border-slate-200 bg-slate-50 py-14" aria-labelledby="pricing-heading">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 id="pricing-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Transparent pricing that scales with you
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {pricingCards.map((plan) => (
                <article
                  key={plan.name}
                  className={`rounded-2xl border p-6 ${
                    plan.highlighted ? 'border-blue-700 bg-white shadow-md' : 'border-slate-200 bg-white'
                  }`}
                >
                  <h3 className="text-xl font-semibold text-slate-900">{plan.name}</h3>
                  <p className="mt-3 flex items-end gap-1 text-slate-900">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="mb-1 text-sm text-slate-600">{plan.note}</span>
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    {plan.features.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-blue-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`mt-6 w-full rounded-md px-4 py-2.5 text-sm font-semibold ${
                      plan.highlighted
                        ? 'bg-blue-700 text-white hover:bg-blue-800'
                        : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Choose {plan.name}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-7 sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Ready to simplify property operations?</h2>
            <p className="mt-3 max-w-2xl text-slate-700">
              Join teams using TIDY to automate tasks, improve communication, and increase homeowner confidence.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800">
                Get Started Today <ArrowRight className="h-4 w-4" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-white">
                <MessageSquare className="h-4 w-4" /> Talk to Sales
              </button>
            </div>
            <div className="mt-6 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
              <p className="flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-700" /> Dedicated onboarding
              </p>
              <p className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-blue-700" /> Setup in under 1 week
              </p>
              <p className="flex items-center gap-2">
                <PiggyBank className="h-4 w-4 text-blue-700" /> No long-term contract
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} TIDY.com. All rights reserved.</p>
          <p>Secure property operations platform for homeowners and managers.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
