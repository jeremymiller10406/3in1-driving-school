import { Phone, Mail } from 'lucide-react';

export default function ThreeInOneDrivingSchool() {
  return (
    <div className="min-h-screen w-full bg-white text-slate-800">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
              <defs>
                <radialGradient id="g" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(60 60) rotate(90) scale(60)">
                  <stop stopColor="#06b6d4"/>
                  <stop offset="1" stopColor="#3b82f6"/>
                </radialGradient>
              </defs>
              <path d="M60 16 C45 42 70 62 60 104 C50 62 75 42 60 16 Z" stroke="url(#g)" strokeWidth="8" fill="none" strokeLinejoin="round"/>
              <path d="M18 60 C44 45 64 70 104 60 C64 50 44 75 18 60 Z" stroke="url(#g)" strokeWidth="8" fill="none" strokeLinejoin="round"/>
              <path d="M60 16 C75 42 50 62 60 104 C70 62 45 42 60 16 Z" stroke="url(#g)" strokeWidth="8" fill="none" strokeLinejoin="round"/>
            </svg>
            <div>
              <div className="text-xl font-bold tracking-tight">3 in 1 Driving School</div>
              <div className="text-xs -mt-1 text-slate-500">Safe. Skilled. Spirit-led.</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a className="hover:text-slate-900 text-slate-600" href="#process">Our Process</a>
            <a className="hover:text-slate-900 text-slate-600" href="#pricing">Packages & Pricing</a>
            <a className="hover:text-slate-900 text-slate-600" href="#book">Book Online</a>
            <a className="hover:text-slate-900 text-slate-600" href="#faq">FAQ</a>
            <a className="hover:text-slate-900 text-slate-600" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="tel:+18648099722" className="hidden sm:inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold ring-1 ring-slate-300 text-slate-700 bg-white hover:bg-slate-50">
              <Phone className="w-5 h-5 text-cyan-600" /> Call Us
            </a>
            <a href="#book" className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-4 py-2 text-white text-sm font-semibold shadow hover:bg-slate-800">Register</a>
          </div>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-slate-50 to-indigo-50">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">South Carolina’s trusted path to safe, confident driving.</h1>
              <p className="mt-5 text-lg text-slate-600 max-w-prose">We help teens and adults master real-world driving with patient instructors, state-approved curriculum, and a simple process from permit to road test. Our name reflects our approach: <span className="font-medium text-slate-800">one mission, three essentials</span>—knowledge, practice, and character.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#book" className="rounded-2xl bg-slate-900 text-white px-5 py-3 text-sm font-semibold shadow hover:bg-slate-800">Book a Class</a>
                <a href="#pricing" className="rounded-2xl ring-1 ring-slate-300 px-5 py-3 text-sm font-semibold hover:bg-white">View Packages</a>
              </div>
            </div>
            <div className="relative">
              <div className="relative mx-auto w-full max-w-[520px] rounded-3xl border border-slate-200 shadow-xl bg-white p-4">
                <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-100 flex items-center justify-center">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <defs>
                      <radialGradient id="grad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(100 100) rotate(90) scale(110)">
                        <stop stopColor="#0ea5e9"/>
                        <stop offset="1" stopColor="#6366f1"/>
                      </radialGradient>
                    </defs>
                    <circle cx="100" cy="100" r="78" stroke="#e5e7eb" strokeWidth="4" fill="none"/>
                    <path d="M100 36 C74 80 121 108 100 170 C79 108 126 80 100 36 Z" stroke="url(#grad)" strokeWidth="8" fill="none"/>
                    <path d="M36 100 C80 74 108 121 170 100 C108 79 80 126 36 100 Z" stroke="url(#grad)" strokeWidth="8" fill="none"/>
                    <path d="M100 36 C126 80 79 108 100 170 C121 108 74 80 100 36 Z" stroke="url(#grad)" strokeWidth="8" fill="none"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-4 py-16">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight">Our Process</h2>
          <p className="mt-3 text-slate-600">Clear steps from permit to road test—mirroring what families love about top SC programs.</p>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            {n: '1', t: 'Classroom Foundations', d: 'Interactive 8-hour course covering rules, risk management, and defensive driving.'},
            {n: '2', t: 'Behind-the-Wheel', d: 'Private drives focused on awareness, spacing, and smooth control in real traffic.'},
            {n: '3', t: 'Test-Ready Support', d: 'Permit help, practice routes, and checklists so test day feels familiar.'},
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-slate-200 p-6 shadow-sm bg-white">
              <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">{s.n}</div>
              <h3 className="mt-4 font-semibold text-lg">{s.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight">Packages & Pricing</h2>
            <p className="mt-3 text-slate-600">Competitive rates that meet SC teen minimums—and flexible options for adults.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {name: 'Basic Driver Training', price: 350, features: ['8 hr classroom', '6 hr driving', 'Road test prep']},
              {name: 'Basic + Permit Test', price: 375, features: ['Everything in Basic', 'On-site written permit test']},
              {name: 'Basic PLUS', price: 400, features: ['Everything in Basic', '+ extra behind-the-wheel session']},
            ].map((p, i) => (
              <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mt-1 text-xl font-semibold">{p.name}</h3>
                <div className="mt-3 text-4xl font-extrabold tracking-tight">${p.price}</div>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {p.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500"/> {f}
                    </li>
                  ))}
                </ul>
                <a href="#book" className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-slate-900 px-4 py-2.5 text-white text-sm font-semibold shadow hover:bg-slate-800">Book Now</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Book Online</h2>
              <p className="mt-3 text-slate-300">Choose a package, pick a class date, and we’ll follow up with confirmation and drive scheduling.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 text-slate-800 shadow-xl">
              <form className="grid gap-4">
                <div className="grid gap-1">
                  <label className="text-sm font-medium" htmlFor="pkg">Package</label>
                  <select id="pkg" className="rounded-xl border border-slate-300 px-3 py-2">
                    <option>Basic Driver Training — $350</option>
                    <option>Basic + Permit Test — $375</option>
                    <option>Basic PLUS — $400</option>
                  </select>
                </div>
                <div className="grid gap-1">
                  <label className="text-sm font-medium" htmlFor="date">Preferred Class Date</label>
                  <input id="date" type="date" className="rounded-xl border border-slate-300 px-3 py-2"/>
                </div>
                <div className="grid gap-1">
                  <label className="text-sm font-medium" htmlFor="name">Student Name</label>
                  <input id="name" type="text" placeholder="Full name" className="rounded-xl border border-slate-300 px-3 py-2"/>
                </div>
                <div className="grid gap-1">
                  <label className="text-sm font-medium" htmlFor="email">Parent / Student Email</label>
                  <input id="email" type="email" placeholder="you@example.com" className="rounded-xl border border-slate-300 px-3 py-2"/>
                </div>
                <div className="grid gap-1">
                  <label className="text-sm font-medium" htmlFor="phone">Phone</label>
                  <input id="phone" type="tel" placeholder="(xxx) xxx-xxxx" className="rounded-xl border border-slate-300 px-3 py-2"/>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const pkg = document.getElementById('pkg')?.value || '';
                    const date = document.getElementById('date')?.value || '';
                    const name = document.getElementById('name')?.value || '';
                    const email = document.getElementById('email')?.value || '';
                    const phone = document.getElementById('phone')?.value || '';
                    const subject = encodeURIComponent(`Registration — ${name || 'New Student'} — ${pkg}${date ? ' on ' + date : ''}`);
                    const body = encodeURIComponent(
`Package: ${pkg}
Preferred Class Date: ${date}

Student Name: ${name}
Email: ${email}
Phone: ${phone}

Message: Please confirm availability and next steps.`
                    );
                    window.location.href = `mailto:jeremymiller0406@icloud.com?subject=${subject}&bcc=jeremymiller0406@icloud.com&body=${body}`;
                  }}
                  className="mt-2 rounded-2xl bg-slate-900 px-4 py-2 text-white font-semibold shadow hover:bg-slate-800"
                >
                  Email Registration
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight">FAQ</h2>
            <p className="mt-3 text-slate-600">Answers to common questions about classes, drives, and testing.</p>
          </div>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[
              {q:'Do you offer the on-site permit test?', a:'Yes. With the Basic + Permit Test package, students can take the written exam with us.'},
              {q:'Are adults welcome?', a:'Absolutely. We coach new and returning adult drivers with custom lesson plans.'},
              {q:'When are classes held?', a:'Most classes run on select Saturdays from 8:00 am to 4:00 pm. Lunch is provided.'},
              {q:'What do I bring to class?', a:'Bring your permit, a pen, and any required forms or payment confirmation.'},
            ].map((f, i) => (
              <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
            <p className="mt-3 text-slate-600">Have questions? We’d love to help you get started.</p>
            <ul className="mt-6 space-y-2 text-sm text-slate-700">
              <li><span className="font-medium">General:</span> <a href="mailto:jeremymiller0406@icloud.com" className="text-slate-900 font-medium">jeremymiller0406@icloud.com</a></li>
              <li><span className="font-medium">Phone:</span> <a href="tel:+18648099722" className="text-slate-900 font-medium">(864) 809-9722</a></li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a href="tel:+18648099722" className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold ring-1 ring-slate-300 text-slate-700 bg-white hover:bg-slate-50">
                <Phone className="w-5 h-5 text-cyan-600" /> Call Now
              </a>
              <a href="mailto:jeremymiller0406@icloud.com?subject=Inquiry%20from%203%20in%201%20Driving%20School" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-white text-sm font-semibold shadow hover:bg-slate-800">
                <Mail className="w-5 h-5 text-blue-400" /> Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-2 gap-6 items-center">
          <div className="flex items-center gap-3">
            <svg width="28" height="28" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M60 16 C45 42 70 62 60 104 C50 62 75 42 60 16 Z" stroke="#475569" strokeWidth="7" fill="none"/>
              <path d="M18 60 C44 45 64 70 104 60 C64 50 44 75 18 60 Z" stroke="#475569" strokeWidth="7" fill="none"/>
              <path d="M60 16 C75 42 50 62 60 104 C70 62 45 42 60 16 Z" stroke="#475569" strokeWidth="7" fill="none"/>
            </svg>
            <div className="font-semibold">3 in 1 Driving School</div>
          </div>
          <div className="text-sm text-slate-500 md:text-right">© {new Date().getFullYear()} 3 in 1 Driving School. All rights reserved.</div>
        </div>
        <div className="border-t border-slate-200 bg-slate-50 py-4 flex justify-center gap-4">
          <a href="tel:+18648099722" className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold ring-1 ring-slate-300 text-slate-700 bg-white hover:bg-slate-100">
            <Phone className="w-5 h-5 text-cyan-600" /> Call Now
          </a>
          <a href="mailto:jeremymiller0406@icloud.com?subject=Inquiry%20from%203%20in%201%20Driving%20School" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-white text-sm font-semibold shadow hover:bg-slate-800">
            <Mail className="w-5 h-5 text-blue-400" /> Email Us
          </a>
        </div>
      </footer>
    </div>
  );
}
