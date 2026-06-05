export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Domain Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
          Search Domains Without<br />
          <span className="text-[#58a6ff]">Alerting Squatters</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Anonymously check domain availability through rotating proxies and distributed WHOIS queries — so registrars and squatters never see what you&apos;re hunting.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors"
        >
          Get Safe Access — $12/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. No domain data stored.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: '🔒', title: 'Anonymous Queries', desc: 'Rotating proxies mask every search from registrar logs.' },
          { icon: '⚡', title: 'Real-Time Results', desc: 'Live WHOIS + multi-registrar API checks in seconds.' },
          { icon: '🌐', title: 'Bulk Search', desc: 'Check hundreds of domains at once without raising flags.' }
        ].map(f => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-[#8b949e] text-sm">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited anonymous domain searches',
              'Rotating proxy network included',
              'Bulk CSV upload (up to 500 domains)',
              'Real-time WHOIS + registrar API checks',
              'No search history stored'
            ].map(item => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Searching Safely
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it prevent domain squatting?',
              a: 'We route all WHOIS and registrar API queries through a rotating pool of residential proxies. This prevents any single registrar from correlating searches to your identity or building a pattern of interest around specific domains.'
            },
            {
              q: 'Do you store my searched domains?',
              a: 'No. Searches are processed in-memory and discarded immediately. We have no logs of which domains you checked, ensuring your research stays private.'
            },
            {
              q: 'Which registrars and TLDs are supported?',
              a: 'We query GoDaddy, Namecheap, Cloudflare Registrar, and public WHOIS servers, covering all major TLDs including .com, .net, .org, .io, .co, and hundreds more.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} Domain Safe Search. All rights reserved.
      </footer>
    </main>
  )
}
