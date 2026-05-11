import { useState } from "react";

const features = [
  ["QR/RFID Attendance", "Fast and accurate student check-ins using smart ID cards."],
  ["Instant Parent Alerts", "Notify parents when a child is absent, late, or leaves unexpectedly."],
  ["Geolocation Monitoring", "View student movement status through a clean school safety map."],
  ["Teacher Dashboard", "Simple tools for teachers to monitor student attendance."],
  ["Attendance Analytics", "Track attendance trends and improve school monitoring."],
  ["School-Parent Communication", "Keep parents informed in real time with safety updates."],
];

const steps = [
  ["01", "Student scans ID", "Students scan their QR/RFID smart ID at school."],
  ["02", "Status updates instantly", "Attendance is recorded in the teacher dashboard."],
  ["03", "Location and alerts sync", "Parents receive instant updates with attendance and safety status."],
];

const students = [
  ["Reo Andohuyan", "Present", "text-emerald-300", "bg-emerald-400/10"],
  ["Ibhan Calubag", "Late", "text-yellow-300", "bg-yellow-400/10"],
  ["Tyron Reid Brasileno", "Absent", "text-red-300", "bg-red-400/10"],
  ["Ana Reyes", "Left School", "text-violet-300", "bg-violet-400/10"],
];

const stats = [
  ["500 to 3,000", "Students"],
  ["Real-time", "Alerts"],
  ["QR/RFID", "Tracking"],
  ["Geo", "Safety Map"],
];

const geoBenefits = [
  ["Campus Boundary", "Monitor if a student is inside or outside the school zone."],
  ["Live Safety Status", "See present, late, absent, and left-school indicators."],
  ["Parent Peace of Mind", "Give parents faster awareness during safety concerns."],
  ["Faster School Action", "Help staff respond quickly when movement looks unusual."],
];

const pricingItems = [
  "QR/RFID Attendance",
  "Parent Alerts",
  "Geolocation View",
  "Attendance Reports",
];

export default function App() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  const openDemoForm = () => {
    setDemoSubmitted(false);
    setIsDemoOpen(true);
  };

  const closeDemoForm = () => {
    setIsDemoOpen(false);
  };

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    setDemoSubmitted(true);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute left-[-10rem] top-[-8rem] h-[34rem] w-[34rem] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-10rem] top-[20rem] h-[34rem] w-[34rem] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:56px_56px] opacity-30" />
      </div>

      {/* PREMIUM NAVBAR */}
      <nav className="fixed left-0 top-0 z-50 w-full px-4 pt-4">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/75 shadow-[0_20px_80px_rgba(0,0,0,.35)] backdrop-blur-2xl">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,.10),transparent_30%)]" />

            <div className="relative z-10 flex items-center justify-between px-4 py-3 md:px-5">
              <a href="#" className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-cyan-300/20 blur-xl" />
                  <img
                    src="/logo1.png"
                    alt="Class Guard Logo"
                    className="relative h-14 w-14 object-contain drop-shadow-[0_0_25px_rgba(34,211,238,.35)]"
                  />
                </div>

                <div className="leading-tight">
                  <h1 className="text-lg font-black tracking-tight text-white">
                    Class Guard
                  </h1>
                  <p className="text-xs font-medium text-slate-400">
                    Secure School Management
                  </p>
                </div>
              </a>

              <div className="hidden items-center rounded-2xl border border-white/10 bg-white/[0.04] p-1 text-sm font-semibold text-slate-300 lg:flex">
                {[
                  ["Features", "#features"],
                  ["Geolocation", "#geo"],
                  ["How It Works", "#how"],
                  ["Pricing", "#pricing"],
                  ["Contact", "#contact"],
                ].map(([label, link]) => (
                  <a
                    key={label}
                    href={link}
                    className="group relative rounded-xl px-4 py-2 transition duration-300 hover:bg-cyan-300/10 hover:text-cyan-200"
                  >
                    {label}
                    <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-cyan-300 transition-all duration-300 group-hover:w-8" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-300 md:flex">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  GPS Active
                </div>

                <button
                  type="button"
                  onClick={openDemoForm}
                  className="premium-button group relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-300 to-blue-400 px-5 py-3 text-sm font-black text-slate-950 shadow-[0_0_35px_rgba(34,211,238,.25)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_55px_rgba(34,211,238,.35)]"
                >
                  <span className="relative z-10">Request Demo</span>
                  <div className="absolute inset-0 translate-y-full bg-white/30 transition-transform duration-500 group-hover:translate-y-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-5 pb-24 pt-44 md:pt-52">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="fade-up">
            <div className="mb-6 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100">
              ● Real-time attendance, safety alerts, and geolocation visibility
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              Safer school days start with{" "}
              <span className="block bg-gradient-to-r from-cyan-200 to-blue-400 bg-clip-text text-transparent">
                Class Guard
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Class Guard helps schools monitor attendance using QR/RFID smart IDs,
              instant parent alerts, and geolocation-based safety visibility for student movement.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={openDemoForm}
                className="premium-button rounded-2xl bg-cyan-300 px-7 py-4 text-center font-black text-slate-950 shadow-[0_0_45px_rgba(34,211,238,.25)] hover:bg-cyan-200"
              >
                Book a Demo
              </button>

              <a
                href="#features"
                className="premium-button rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-center font-bold hover:bg-white/10"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map(([value, label]) => (
                <div
                  key={label}
                  className="premium-card rounded-3xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <p className="text-xl font-black">{value}</p>
                  <p className="mt-1 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative fade-up">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl hero-glow">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Live Monitoring</p>
                    <h2 className="text-2xl font-black">Morning Attendance</h2>
                  </div>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                    Online
                  </span>
                </div>

                <div className="premium-card mb-5 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-4">
                  <p className="font-bold text-cyan-100">Parent alert sent instantly</p>
                  <p className="mt-1 text-sm text-cyan-100/70">
                    Absence, late, and location safety alerts are delivered in real time.
                  </p>
                </div>

                {students.map(([name, status, color, bg]) => (
                  <div
                    key={name}
                    className="premium-row mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div>
                      <p className="font-bold">{name}</p>
                      <p className="text-sm text-slate-500">Grade 10 Student</p>
                    </div>
                    <p className={`rounded-full px-3 py-1 text-xs font-black ${bg} ${color}`}>
                      {status}
                    </p>
                  </div>
                ))}

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {[
                    ["96%", "Rate"],
                    ["18", "Present"],
                    ["4", "Alerts"],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      className="premium-card rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center"
                    >
                      <p className="text-xl font-black">{value}</p>
                      <p className="text-xs text-slate-500">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* GEOLOCATION SECTION */}
      <section id="geo" className="px-5 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
              Geolocation Safety
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              Visual student movement monitoring for faster response.
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-slate-400">
              Class Guard includes a premium geolocation dashboard concept that helps schools
              and parents understand student status, school boundary activity, and unexpected exits.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {geoBenefits.map(([title, text]) => (
                <div
                  key={title}
                  className="premium-card rounded-3xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <h3 className="font-black text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-cyan-400/20 to-blue-600/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-900/90 p-5 shadow-2xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">School Safety Map</p>
                  <h3 className="text-2xl font-black">Butuan City Campus</h3>
                </div>

                <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-200">
                  GPS Active
                </span>
              </div>

              <div className="relative h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950">
                <div className="absolute inset-0 opacity-70">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,.08)_1px,transparent_1px)] bg-[size:42px_42px]" />
                  <div className="absolute left-10 top-14 h-36 w-52 rounded-[2rem] border border-cyan-300/25 bg-cyan-300/10" />
                  <div className="absolute right-12 top-20 h-48 w-48 rounded-[2rem] border border-blue-300/25 bg-blue-300/10" />
                  <div className="absolute bottom-14 left-24 h-40 w-64 rounded-[2rem] border border-emerald-300/20 bg-emerald-300/10" />
                  <div className="absolute bottom-12 right-16 h-28 w-44 rounded-[2rem] border border-violet-300/20 bg-violet-300/10" />
                </div>

                <div className="absolute left-[18%] top-[32%] z-20 geo-move-green">
                  <div className="relative">
                    <span className="absolute -inset-4 animate-ping rounded-full bg-emerald-400/30" />
                    <span className="relative block h-5 w-5 rounded-full border-2 border-white bg-emerald-400 shadow-[0_0_25px_rgba(52,211,153,.9)]" />
                  </div>
                  <p className="mt-2 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-emerald-200">
                    Inside Campus
                  </p>
                </div>

                <div className="absolute right-[24%] top-[44%] z-20 geo-move-yellow">
                  <div className="relative">
                    <span className="absolute -inset-4 animate-ping rounded-full bg-yellow-400/30" />
                    <span className="relative block h-5 w-5 rounded-full border-2 border-white bg-yellow-400 shadow-[0_0_25px_rgba(250,204,21,.9)]" />
                  </div>
                  <p className="mt-2 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-yellow-200">
                    Late Arrival
                  </p>
                </div>

                <div className="absolute bottom-[22%] right-[16%] z-20 geo-move-red">
                  <div className="relative">
                    <span className="absolute -inset-5 animate-ping rounded-full bg-rose-500/30" />
                    <span className="relative block h-5 w-5 rounded-full border-2 border-white bg-rose-500 shadow-[0_0_25px_rgba(244,63,94,.9)]" />
                  </div>
                  <p className="mt-2 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-rose-200">
                    Outside Boundary
                  </p>
                </div>

                <div className="absolute left-6 bottom-6 z-30 rounded-2xl border border-white/10 bg-slate-950/85 p-4 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Map Legend
                  </p>

                  <div className="mt-3 space-y-2 text-xs text-slate-200">
                    <p>
                      <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      Inside campus
                    </p>
                    <p>
                      <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      Late arrival
                    </p>
                    <p>
                      <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-rose-500" />
                      Outside boundary
                    </p>
                  </div>
                </div>

                <div className="absolute right-6 bottom-6 z-30 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-300/15">
                  <p className="text-xs text-cyan-100/70">Active Students</p>
                  <p className="text-2xl font-black text-cyan-100">24</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FEATURES */}
      <section id="features" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">Features</p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">Built for safer and smarter schools</h2>
            <p className="mt-5 leading-8 text-slate-400">
              Class Guard combines digital attendance, geolocation visibility, parent communication,
              and student safety monitoring in one simple platform.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map(([title, text]) => (
              <div
                key={title}
                className="premium-card group rounded-[2rem] border border-white/10 bg-white/[0.04] p-6"
              >
                <div className="premium-icon mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/10 text-xl text-cyan-300">
                  ✓
                </div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="px-5 py-24">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8 shadow-2xl md:p-12">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">How It Works</p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">From scan to parent alert in seconds</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map(([num, title, text]) => (
              <div
                key={num}
                className="premium-card rounded-3xl border border-white/10 bg-white/[0.04] p-6"
              >
                <p className="text-4xl font-black text-cyan-300">{num}</p>
                <h3 className="mt-5 text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-5 py-24">
        <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-cyan-300/20 bg-cyan-300/10 p-6 shadow-[0_0_70px_rgba(34,211,238,.16)]">
          <div className="rounded-[2rem] bg-slate-950/80 p-8 text-center md:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">Simple Pricing</p>
            <h2 className="mt-4 text-5xl font-black">₱5,000</h2>
            <p className="mt-2 text-slate-400">per school / month</p>

            <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
              {pricingItems.map((item) => (
                <div
                  key={item}
                  className="premium-card rounded-2xl border border-white/10 bg-white/[0.04] p-4 font-semibold"
                >
                  ✓ {item}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={openDemoForm}
              className="premium-button mt-8 inline-flex rounded-2xl bg-cyan-300 px-8 py-4 font-black text-slate-950 hover:bg-cyan-200"
            >
              Start With a Demo
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-5 py-24">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-8 text-center md:p-14">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">Contact</p>
          <h2 className="mt-4 text-4xl font-black md:text-6xl">Bring Class Guard to your school</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-400">
            Schedule a demo and see how Class Guard can improve attendance accuracy,
            geolocation safety visibility, and school-parent communication.
          </p>

          <button
            type="button"
            onClick={openDemoForm}
            className="premium-button mt-8 inline-flex rounded-2xl bg-cyan-300 px-8 py-4 font-black text-slate-950 hover:bg-cyan-200"
          >
            Request Demo Form
          </button>
        </div>
      </section>

      {/* DEMO MODAL */}
      {isDemoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8">
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl"
            onClick={closeDemoForm}
          />

          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white/10 bg-slate-950 p-6 shadow-[0_30px_100px_rgba(0,0,0,.65)] md:p-8">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />

            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
                  Demo Request
                </p>

                <h3 className="mt-3 text-3xl font-black md:text-4xl">
                  Schedule a Class Guard demo
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                  Fill out the form below and our team will contact your school for a product walkthrough.
                </p>
              </div>

              <button
                type="button"
                onClick={closeDemoForm}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-bold text-slate-300 hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            {demoSubmitted ? (
              <div className="rounded-[1.5rem] border border-emerald-400/20 bg-emerald-400/10 p-8 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-400 text-2xl text-slate-950">
                  ✓
                </div>

                <h4 className="mt-5 text-2xl font-black text-emerald-200">
                  Demo request received!
                </h4>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-emerald-100/80">
                  Thank you for your interest in Class Guard. We will contact you soon to schedule your school demo.
                </p>

                <button
                  type="button"
                  onClick={closeDemoForm}
                  className="mt-6 rounded-2xl bg-emerald-300 px-6 py-3 font-black text-slate-950 hover:bg-emerald-200"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-300">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50 focus:bg-cyan-300/5"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-300">
                    School Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter school name"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50 focus:bg-cyan-300/5"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-300">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="school@email.com"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50 focus:bg-cyan-300/5"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-300">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="09XXXXXXXXX"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50 focus:bg-cyan-300/5"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-300">
                    Role
                  </label>
                  <select
                    required
                    className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-300/50 focus:bg-cyan-300/5"
                  >
                    <option value="">Select role</option>
                    <option>School Administrator</option>
                    <option>Teacher</option>
                    <option>Parent Representative</option>
                    <option>IT Coordinator</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-300">
                    Number of Students
                  </label>
                  <select
                    required
                    className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-300/50 focus:bg-cyan-300/5"
                  >
                    <option value="">Select range</option>
                    <option>Below 500</option>
                    <option>500 to 1,000</option>
                    <option>1,001 to 2,000</option>
                    <option>2,001 to 3,000</option>
                    <option>Above 3,000</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-bold text-slate-300">
                    Message
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Tell us about your school’s attendance and safety needs..."
                    className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50 focus:bg-cyan-300/5"
                  />
                </div>

                <div className="mt-2 flex flex-col gap-3 md:col-span-2 sm:flex-row">
                  <button
                    type="submit"
                    className="premium-button rounded-2xl bg-cyan-300 px-7 py-4 font-black text-slate-950 hover:bg-cyan-200"
                  >
                    Submit Demo Request
                  </button>

                  <button
                    type="button"
                    onClick={closeDemoForm}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-7 py-4 font-bold text-slate-300 hover:bg-white/10"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">
        © 2026 Class Guard. Smart Attendance & Student Safety System.
      </footer>
    </div>
  );
}