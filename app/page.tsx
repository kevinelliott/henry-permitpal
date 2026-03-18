import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="font-bold text-gray-900 text-xl">PermitPal</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="#features" className="text-gray-600 hover:text-gray-900 text-sm">Features</Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900 text-sm">Pricing</Link>
            <Link href="/login" className="text-gray-600 hover:text-gray-900 text-sm">Sign in</Link>
            <Link
              href="/login?signup=1"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 rounded-full px-4 py-1.5 text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            Built for residential contractors
          </div>
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            Stop losing <span className="text-blue-600">$500-2K/week</span> to<br />permit delays and crew calls
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Permit delays cost residential contractors thousands in idle crew time. Homeowners call 3x/week asking
            where things stand. PermitPal gives every project its own tracking link — like UPS for their home.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/login?signup=1"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Start Free — No Card Required
            </Link>
            <Link
              href="/permit/demo"
              className="border border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors"
            >
              See Homeowner View
            </Link>
          </div>
          <p className="text-gray-400 text-sm mt-4">Free for up to 3 active permits · No credit card</p>
        </div>
      </section>

      {/* Social proof / stats */}
      <section className="border-y border-gray-100 px-6 py-12">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-extrabold text-gray-900">73%</div>
            <div className="text-gray-500 text-sm mt-1">of permit delays go unreported to homeowners until crew shows up</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-gray-900">$1,200</div>
            <div className="text-gray-500 text-sm mt-1">average weekly cost of idle crew time during permit holds</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-gray-900">3x/week</div>
            <div className="text-gray-500 text-sm mt-1">how often homeowners call contractors for status updates</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="features" className="px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Two sides, one tool</h2>
            <p className="text-gray-600 text-lg">Contractors get a pipeline. Homeowners get a tracking page.</p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {/* Contractor side */}
            <div className="bg-slate-900 rounded-2xl p-8 text-white">
              <div className="text-blue-400 text-sm font-semibold uppercase tracking-wide mb-4">Contractor Portal</div>
              <h3 className="text-2xl font-bold mb-6">Your permit pipeline, organized</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <div>
                    <div className="font-medium">Create permits in 60 seconds</div>
                    <div className="text-slate-400 text-sm">Address, permit type, homeowner info — done</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <div>
                    <div className="font-medium">Move permits through stages</div>
                    <div className="text-slate-400 text-sm">Submitted → Under Review → Approved → Complete</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <div>
                    <div className="font-medium">Schedule inspections</div>
                    <div className="text-slate-400 text-sm">Framing, electrical, plumbing, final — all tracked</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <div>
                    <div className="font-medium">Set &ldquo;What happens next&rdquo;</div>
                    <div className="text-slate-400 text-sm">One field. Homeowner sees it instantly on their page.</div>
                  </div>
                </li>
              </ul>
            </div>

            {/* Homeowner side */}
            <div className="bg-white border-2 border-gray-100 rounded-2xl p-8">
              <div className="text-emerald-600 text-sm font-semibold uppercase tracking-wide mb-4">Homeowner Tracking Page</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Like package tracking — for their home</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">No login required</div>
                    <div className="text-gray-500 text-sm">Send them a link. They bookmark it. Done.</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Visual progress bar</div>
                    <div className="text-gray-500 text-sm">They see exactly where the permit is in the process</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Upcoming inspection dates</div>
                    <div className="text-gray-500 text-sm">They know when inspectors are coming</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">&ldquo;What happens next&rdquo; message</div>
                    <div className="text-gray-500 text-sm">Your note, shown clearly. Stops the calls.</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple pricing</h2>
            <p className="text-gray-600">Pay less than an hour of idle crew time</p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <div className="text-gray-500 text-sm font-medium mb-2">Starter</div>
              <div className="text-4xl font-extrabold text-gray-900 mb-1">Free</div>
              <div className="text-gray-400 text-sm mb-6">Forever</div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 3 active permits</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Homeowner tracking pages</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Inspection scheduling</li>
              </ul>
              <Link href="/login?signup=1" className="block text-center border border-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                Get Started Free
              </Link>
            </div>
            <div className="bg-blue-600 rounded-2xl p-8 text-white relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Most Popular</div>
              <div className="text-blue-200 text-sm font-medium mb-2">Pro</div>
              <div className="text-4xl font-extrabold mb-1">$29<span className="text-xl font-normal text-blue-200">/mo</span></div>
              <div className="text-blue-200 text-sm mb-6">Per contractor</div>
              <ul className="space-y-3 text-sm text-blue-100 mb-8">
                <li className="flex items-center gap-2"><span className="text-blue-300">✓</span> Unlimited permits</li>
                <li className="flex items-center gap-2"><span className="text-blue-300">✓</span> Everything in Starter</li>
                <li className="flex items-center gap-2"><span className="text-blue-300">✓</span> Email notifications</li>
                <li className="flex items-center gap-2"><span className="text-blue-300">✓</span> Custom branding on homeowner page</li>
              </ul>
              <Link href="/login?signup=1" className="block text-center bg-white text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors">
                Start 14-day Trial
              </Link>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <div className="text-gray-500 text-sm font-medium mb-2">Team</div>
              <div className="text-4xl font-extrabold text-gray-900 mb-1">$79<span className="text-xl font-normal text-gray-400">/mo</span></div>
              <div className="text-gray-400 text-sm mb-6">Up to 5 contractors</div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Everything in Pro</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 5 contractor seats</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Team dashboard</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Priority support</li>
              </ul>
              <Link href="/login?signup=1" className="block text-center border border-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                Start 14-day Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Stop the status calls. Ship the permit.</h2>
          <p className="text-gray-600 mb-8">PermitPal pays for itself the first week a permit gets delayed.</p>
          <Link
            href="/login?signup=1"
            className="inline-block bg-blue-600 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
          >
            Try PermitPal Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">P</span>
            </div>
            <span className="font-medium text-gray-600">PermitPal</span>
            <span>— Building permit tracking for residential contractors</span>
          </div>
          <div className="flex gap-6">
            <Link href="/login" className="hover:text-gray-600">Sign in</Link>
            <Link href="/login?signup=1" className="hover:text-gray-600">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
