"use client";

import React from "react";
import Link from "next/link";
import {
  Truck, BarChart3, Shield, Users, MapPin, CreditCard, Clock, ArrowRight,
  CheckCircle2, Menu, X, Zap, Globe, Phone, Mail
} from "lucide-react";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                <Truck size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Largify</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900">Features</Link>
              <Link href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900">Pricing</Link>
              <Link href="#about" className="text-sm font-medium text-gray-600 hover:text-gray-900">About</Link>
              <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-gray-900">Contact</Link>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <Link href="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900">Sign In</Link>
              <Link href="/register" className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">Start Free Trial</Link>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-gray-600">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-3">
            <Link href="#features" className="block text-sm font-medium text-gray-600 py-2">Features</Link>
            <Link href="#pricing" className="block text-sm font-medium text-gray-600 py-2">Pricing</Link>
            <Link href="#about" className="block text-sm font-medium text-gray-600 py-2">About</Link>
            <Link href="/contact" className="block text-sm font-medium text-gray-600 py-2">Contact</Link>
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <Link href="/login" className="block text-sm font-medium text-gray-700 py-2">Sign In</Link>
              <Link href="/register" className="block w-full text-center px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg">Start Free Trial</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-700 text-sm font-medium mb-8">
              <Zap size={16} /> Trusted by 500+ trucking companies
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.1]">
              Dispatch smarter.{" "}<span className="text-blue-600">Deliver faster.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              The all-in-one ERP platform for trucking companies. Manage dispatch, fleet, drivers, invoicing, and customer shipments from a single dashboard.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-lg">
                Start Free Trial <ArrowRight size={20} />
              </Link>
              <Link href="/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-lg">
                Contact Sales
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">14-day free trial · No credit card required</p>
          </div>

          {/* Dashboard preview */}
          <div className="mt-20 relative">
            <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl border border-gray-200 shadow-2xl p-4 sm:p-8">
              <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: "Active Loads", value: "847", color: "bg-blue-500" },
                    { label: "Fleet Size", value: "234", color: "bg-emerald-500" },
                    { label: "Revenue (MTD)", value: "Rs 1.2Cr", color: "bg-violet-500" },
                    { label: "On-Time Rate", value: "98.5%", color: "bg-amber-500" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-gray-50 rounded-xl p-4">
                      <div className={`w-2 h-2 rounded-full ${stat.color} mb-3`} />
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="h-48 bg-gradient-to-r from-blue-50 via-blue-100/50 to-emerald-50 rounded-xl flex items-center justify-center text-sm text-gray-400">
                  Interactive Dispatch Board
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Everything you need to run your fleet</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">From dispatch to delivery, our platform handles every aspect of your trucking operations.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <MapPin size={24} />, title: "Dispatch Management", desc: "Create loads, assign drivers, and manage your dispatch board with drag-and-drop simplicity." },
              { icon: <Truck size={24} />, title: "Fleet Tracking", desc: "Real-time GPS tracking, maintenance alerts, and fuel management for your entire fleet." },
              { icon: <Users size={24} />, title: "Driver Management", desc: "Track driver performance, manage schedules, handle settlements, and monitor compliance." },
              { icon: <CreditCard size={24} />, title: "Financial Automation", desc: "Automated invoicing, expense tracking, profit & loss reports, and driver settlements." },
              { icon: <BarChart3 size={24} />, title: "Analytics & Reports", desc: "Comprehensive dashboards with dispatch efficiency, fleet utilization, and revenue analytics." },
              { icon: <Shield size={24} />, title: "Customer Portal", desc: "Give your clients direct access to shipment tracking, delivery requests, and invoices." },
              { icon: <Globe size={24} />, title: "Multi-Company SaaS", desc: "Multi-tenant architecture supporting unlimited companies with independent environments." },
              { icon: <Clock size={24} />, title: "Route Optimization", desc: "Smart algorithms calculate efficient routes to reduce fuel costs and delivery time." },
              { icon: <Zap size={24} />, title: "Automated Alerts", desc: "Maintenance reminders, delivery updates, payment notifications, and more—all automated." },
            ].map((feature) => (
              <div key={feature.title} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">How it works</h2>
            <p className="mt-4 text-lg text-gray-600">Get started in minutes with our simple onboarding process.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Sign Up & Choose Plan", desc: "Create your account, pick a subscription plan or activate a license key to get started." },
              { step: "02", title: "Set Up Your Company", desc: "Configure your company profile, add your fleet, register drivers, and invite your team." },
              { step: "03", title: "Start Dispatching", desc: "Create loads, dispatch drivers, track shipments, and manage finances—all in real time." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold mx-auto mb-6">{item.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Simple, transparent pricing</h2>
            <p className="mt-4 text-lg text-gray-600">Choose the plan that fits your fleet size. Scale as you grow.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Starter", price: "Rs 3,500", desc: "Perfect for small fleet companies", features: ["Up to 10 trucks", "Up to 5 users", "Dispatch management", "Basic reporting", "Email support", "5 GB storage"], cta: "Start Free Trial", popular: false },
              { name: "Professional", price: "Rs 15,000", desc: "For growing logistics businesses", features: ["Up to 50 trucks", "Up to 25 users", "Advanced dispatch board", "Full analytics suite", "Priority support", "25 GB storage", "Customer portal", "Route optimization"], cta: "Start Free Trial", popular: true },
              { name: "Enterprise", price: "Rs 50,000", desc: "For large fleet operators", features: ["Unlimited trucks", "Unlimited users", "Everything in Professional", "White-label branding", "Dedicated account manager", "100 GB storage", "API access", "Custom integrations"], cta: "Contact Sales", popular: false },
            ].map((plan) => (
              <div key={plan.name} className={`bg-white rounded-2xl border p-8 relative ${plan.popular ? "border-blue-600 shadow-xl ring-1 ring-blue-600" : "border-gray-200"}`}>
                {plan.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">Most Popular</div>}
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{plan.desc}</p>
                <div className="mt-6"><span className="text-4xl font-bold text-gray-900">{plan.price}</span><span className="text-gray-500">/month</span></div>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-600"><CheckCircle2 size={18} className="text-blue-600 shrink-0 mt-0.5" /> {f}</li>
                  ))}
                </ul>
                <Link href={plan.name === "Enterprise" ? "/contact" : "/register"} className={`mt-8 block text-center py-3 rounded-lg font-medium text-sm transition-colors ${plan.popular ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Built for the modern trucking industry</h2>
              <p className="mt-6 text-gray-600 leading-relaxed">Largify was created to solve the real challenges trucking companies face every day. From managing dispatch operations to keeping customers informed, our platform digitizes the entire logistics workflow.</p>
              <p className="mt-4 text-gray-600 leading-relaxed">With multi-tenant SaaS architecture, every company gets its own secure environment while the platform owner maintains central control over subscriptions, licensing, and analytics.</p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                {[
                  { value: "500+", label: "Companies" },
                  { value: "12K+", label: "Trucks Tracked" },
                  { value: "99.9%", label: "Uptime" },
                  { value: "24/7", label: "Support" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-bold text-blue-600">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <div className="space-y-6">
                {[
                  { title: "Multi-Level Administration", desc: "Super Admin, Company Admin, and Customer portals—each with role-specific access." },
                  { title: "License-Based Access", desc: "Flexible licensing system with subscription plans and manual key activation." },
                  { title: "Cloud-Native Architecture", desc: "Built on Firebase for real-time data sync, scalability, and reliability." },
                  { title: "Complete ERP Suite", desc: "Dispatch, fleet, finance, maintenance, fuel tracking, and more in one platform." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <CheckCircle2 size={22} className="text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-blue-600 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to modernize your trucking operations?</h2>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">Join hundreds of trucking companies already using Largify to streamline dispatch, improve fleet visibility, and grow revenue.</p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors text-lg">
              Start Free Trial <ArrowRight size={20} />
            </Link>
            <Link href="/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors text-lg">
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"><Truck size={16} className="text-white" /></div>
                <span className="text-lg font-bold text-white">Largify</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">Cloud-based ERP and logistics platform for modern trucking companies.</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2">
                {["Features", "Pricing", "Integrations", "API Docs"].map((item) => (
                  <li key={item}><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                {["About", "Blog", "Careers", "Contact"].map((item) => (
                  <li key={item}><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{item}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-gray-400"><Mail size={16} /> support@largify.com</li>
                <li className="flex items-center gap-2 text-sm text-gray-400"><Phone size={16} /> +1 (800) 555-0199</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Largify. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-gray-500 hover:text-gray-300">Privacy Policy</Link>
              <Link href="#" className="text-sm text-gray-500 hover:text-gray-300">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
