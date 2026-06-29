import { useState, useEffect, useRef } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const NAV_LINKS = {
  "For Working Professionals": [
    { label: "Data Analytics", sub: "With GenAI · IIT Certification" },
    { label: "Software Development", sub: "Job Bootcamp · AI Integrated" },
    { label: "Generative AI", sub: "Advanced Multi-Agent Systems" },
    { label: "Data Science", sub: "ML + AI · Industry Projects" },
  ],
  "For College Students": [
    { label: "Full Stack Web Dev", sub: "React, Node, MongoDB" },
    { label: "DSA & System Design", sub: "Interview Preparation" },
    { label: "Competitive Programming", sub: "CP + Contests" },
    { label: "Core CS Fundamentals", sub: "OS, DBMS, Networks" },
  ],
};

const COURSES = [
  {
    tag: "Data Analytics",
    institute: "IITM Pravartak · IIT Madras",
    title: "Professional Certification in Data Analytics with GenAI",
    duration: "6 months",
    enrolled: "20K+ Enrolled",
    badge: "IIT Certification",
    tools: "10+ AI Tools",
    color: "from-orange-500 to-rose-600",
    icon: "📊",
  },
  {
    tag: "Software Development",
    institute: "Coding Ninjas",
    title: "Software Development Job Bootcamp with GenAI",
    duration: "9 months",
    enrolled: "50K+ Enrolled",
    badge: "Job Bootcamp",
    tools: "15+ AI Tools",
    color: "from-violet-600 to-indigo-700",
    icon: "💻",
  },
  {
    tag: "Generative AI",
    institute: "Coding Ninjas",
    title: "Advanced Certification in GenAI and Multi-Agent Systems",
    duration: "4 months",
    enrolled: "12K+ Enrolled",
    badge: "Industry Ready",
    tools: "8+ AI Tools",
    color: "from-emerald-500 to-teal-700",
    icon: "🤖",
  },
  {
    tag: "Data Science",
    institute: "E&ICT Academy · IIT Guwahati",
    title: "PG Certification in Data Science with Machine Learning",
    duration: "8 months",
    enrolled: "18K+ Enrolled",
    badge: "IIT Certification",
    tools: "12+ AI Tools",
    color: "from-sky-500 to-blue-700",
    icon: "🔬",
  },
  {
    tag: "Data Analytics",
    institute: "IBM & Microsoft",
    title: "Data Analytics with GenAI — IBM Certification Program",
    duration: "6 months",
    enrolled: "7K+ Enrolled",
    badge: "IBM Certified",
    tools: "10+ AI Tools",
    color: "from-orange-400 to-amber-600",
    icon: "📈",
  },
  {
    tag: "Software Development",
    institute: "Coding Ninjas",
    title: "Full Stack Web Dev Bootcamp — React, Node & Cloud",
    duration: "7 months",
    enrolled: "30K+ Enrolled",
    badge: "Job Bootcamp",
    tools: "10+ AI Tools",
    color: "from-pink-500 to-purple-700",
    icon: "🌐",
  },
];

const STATS = [
  { value: "8+", label: "Years of excellence" },
  { value: "500K+", label: "Students trained" },
  { value: "95%", label: "Placement rate" },
  { value: "1500+", label: "Hiring partners" },
];

const COMPANIES = ["Google", "Amazon", "Microsoft", "Meta", "Adobe", "Flipkart", "Swiggy", "Zomato", "Paytm", "Uber", "Atlassian", "Oracle"];

const TESTIMONIALS = [
  {
    name: "Riya Sharma",
    role: "SDE-2 @ Amazon",
    prev: "Previously: Support Engineer",
    text: "The structured DSA curriculum and 1:1 doubt sessions helped me crack Amazon in just 6 months. The mentors are incredibly responsive.",
    hike: "240% salary hike",
    avatar: "RS",
    color: "bg-orange-500",
  },
  {
    name: "Arjun Mehta",
    role: "Data Analyst @ Google",
    prev: "Previously: Finance Analyst",
    text: "Coming from a non-tech background, the GenAI-integrated Data Analytics program gave me the exact skills that top companies want right now.",
    hike: "3x salary growth",
    avatar: "AM",
    color: "bg-violet-600",
  },
  {
    name: "Priya Nair",
    role: "ML Engineer @ Microsoft",
    prev: "Previously: CS Final Year",
    text: "The placement support was phenomenal. Mock interviews, resume reviews, and direct referrals to top MNCs — everything was taken care of.",
    hike: "₹28 LPA package",
    avatar: "PN",
    color: "bg-emerald-600",
  },
  {
    name: "Karan Gupta",
    role: "Backend Dev @ Flipkart",
    prev: "Previously: Fresher",
    text: "The live projects and industry-grade assignments gave me real experience. I built 12+ projects that I still demo in interviews today.",
    hike: "₹22 LPA package",
    avatar: "KG",
    color: "bg-sky-600",
  },
];

const FEATURES = [
  {
    icon: "🎯",
    title: "Outcome-focused curriculum",
    desc: "Every module is built backwards from what top companies test. No filler content, only what gets you hired.",
  },
  {
    icon: "⚡",
    title: "Fastest 1-on-1 doubt resolution",
    desc: "Average response time under 30 minutes. Real mentors, not bots — available 7 days a week.",
  },
  {
    icon: "🤝",
    title: "MAANG faculty & mentors",
    desc: "Learn from engineers who've worked at Google, Amazon, Meta, and Microsoft. Real experience, practical insight.",
  },
  {
    icon: "🛡️",
    title: "Job guarantee programs",
    desc: "If you complete the program and don't get placed, we refund your fee. That's how confident we are.",
  },
  {
    icon: "🧠",
    title: "AI tools built into every course",
    desc: "ChatGPT, Gemini, LangChain, CrewAI — not separate add-ons, they're woven into every project and assignment.",
  },
  {
    icon: "🏆",
    title: "IIT & IBM certifications",
    desc: "Earn certificates from IIT Madras, IIT Guwahati, IIT Patna, and IBM that carry real weight on your resume.",
  },
];

const TOOLS = [
  "ChatGPT", "Gemini", "LangChain", "CrewAI", "FastAPI",
  "Node.js", "React", "TensorFlow", "PyTorch", "AWS",
  "Docker", "Kubernetes", "MongoDB", "PostgreSQL", "Redis",
];

const FAQS = [
  {
    q: "Who are the courses designed for?",
    a: "We have separate tracks for working professionals (both tech and non-tech roles) and college students (from 1st year through final year). Each track is designed with the right depth and pacing for its audience.",
  },
  {
    q: "What makes Coding Ninjas different from other platforms?",
    a: "Three things: 1) Our doubt resolution is the fastest in the industry — average < 30 min. 2) Our curriculum is outcome-first, designed backwards from what MAANG companies actually test. 3) We integrate real AI tools into every project, not as optional extras.",
  },
  {
    q: "Are the IIT certifications legitimate?",
    a: "Yes. Programs with IIT Madras (IITM Pravartak), IIT Guwahati (E&ICT Academy), and IIT Patna (Vishlesan i-hub) are officially run in collaboration with these institutions. You receive a certificate issued by the IIT body.",
  },
  {
    q: "What is the Job Guarantee, exactly?",
    a: "For qualifying Job Bootcamp programs: complete all assessments and projects, maintain the required attendance, and if you're not placed within 6 months of graduation, we process a full refund of your course fee.",
  },
  {
    q: "Can I learn while working full-time?",
    a: "Absolutely. All programs are designed for working professionals with live classes on weekends plus recorded sessions. Most students spend 8–12 hours/week and complete without disrupting their job.",
  },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-gray-950 shadow-lg shadow-black/40" : "bg-gray-950/95 backdrop-blur"}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-rose-600 rounded-lg flex items-center justify-center text-white font-black text-sm">CN</div>
          <span className="text-white font-bold text-lg tracking-tight">Coding<span className="text-orange-500">Ninjas</span></span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {Object.keys(NAV_LINKS).map((menu) => (
            <div key={menu} className="relative" onMouseEnter={() => setActiveMenu(menu)} onMouseLeave={() => setActiveMenu(null)}>
              <button className="flex items-center gap-1 text-gray-300 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 text-sm font-medium transition-colors">
                {menu}
                <svg className={`w-3.5 h-3.5 transition-transform ${activeMenu === menu ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {activeMenu === menu && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-gray-900 border border-white/10 rounded-xl shadow-2xl shadow-black/50 p-2 animate-fadeIn">
                  {NAV_LINKS[menu].map((item) => (
                    <a key={item.label} href="#" className="flex flex-col px-4 py-3 rounded-lg hover:bg-white/5 group transition-colors">
                      <span className="text-white text-sm font-medium group-hover:text-orange-400 transition-colors">{item.label}</span>
                      <span className="text-gray-500 text-xs mt-0.5">{item.sub}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href="#" className="text-gray-300 hover:text-white px-4 py-2 text-sm font-medium">Studio</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button className="text-gray-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/5 transition-colors">Log in</button>
          <button className="bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-all shadow-lg shadow-orange-500/20">
            Sign up free
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? "opacity-0" : ""}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-gray-950 border-t border-white/10 px-4 py-4 space-y-4">
          {Object.keys(NAV_LINKS).map((menu) => (
            <div key={menu}>
              <p className="text-orange-400 text-xs font-semibold uppercase tracking-wider mb-2">{menu}</p>
              {NAV_LINKS[menu].map((item) => (
                <a key={item.label} href="#" className="block text-gray-300 py-1.5 text-sm hover:text-white">{item.label}</a>
              ))}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button className="flex-1 border border-white/20 text-white text-sm py-2 rounded-lg">Log in</button>
            <button className="flex-1 bg-gradient-to-r from-orange-500 to-rose-600 text-white text-sm font-semibold py-2 rounded-lg">Sign up</button>
          </div>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  const [formData, setFormData] = useState({ experience: "", interest: "", name: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (formData.name && formData.phone) setSubmitted(true);
  };

  return (
    <section className="relative min-h-screen bg-gray-950 pt-16 overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-violet-700/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-rose-600/10 rounded-full blur-3xl"></div>
        {/* Grid lines */}
        <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)", backgroundSize: "40px 40px"}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-28 flex flex-col lg:flex-row items-center gap-16">
        {/* Left */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-orange-400 text-xs font-semibold uppercase tracking-widest">⚡ Ready to 10X your career</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
            Give your career an{" "}
            <span className="bg-gradient-to-r from-orange-400 to-rose-500 bg-clip-text text-transparent">unfair AI</span>
            <br />advantage
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-8 mx-auto lg:mx-0">
            The right AI tools integrated into your curriculum. 8 years of outcome-focused upskilling with MAANG faculty.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-white">{s.value}</div>
                <div className="text-gray-500 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* AI tools ticker */}
          <div className="overflow-hidden">
            <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">AI Tools in curriculum</p>
            <div className="flex gap-3 flex-wrap">
              {TOOLS.slice(0, 8).map((t) => (
                <span key={t} className="bg-white/5 border border-white/10 text-gray-300 text-xs px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Lead form */}
        <div className="w-full lg:w-[420px] bg-gray-900 border border-white/10 rounded-2xl p-8 shadow-2xl shadow-black/50">
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-white text-xl font-bold mb-2">We've found your course!</h3>
              <p className="text-gray-400 text-sm mb-6">Software Development Job Bootcamp with GenAI — 95% placement rate, 50K+ enrolled.</p>
              <button className="w-full bg-gradient-to-r from-orange-500 to-rose-600 text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity">Visit course page →</button>
              <button className="w-full mt-3 border border-white/20 text-gray-300 py-3 rounded-xl text-sm hover:bg-white/5 transition-colors">Book a free webinar</button>
            </div>
          ) : (
            <>
              <h3 className="text-white font-bold text-xl mb-1">Find the right course</h3>
              <p className="text-gray-500 text-sm mb-6">Answer 3 quick questions — we'll match you instantly.</p>

              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">Your experience</label>
                  <select className="w-full bg-gray-800 border border-white/10 text-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                    value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})}>
                    <option value="">Select your background</option>
                    <option>Working Professional — Technical</option>
                    <option>Working Professional — Non-Technical</option>
                    <option>College Student — Final Year</option>
                    <option>College Student — 1st to Pre-Final Year</option>
                    <option>Others</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">Topic of interest</label>
                  <select className="w-full bg-gray-800 border border-white/10 text-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                    value={formData.interest} onChange={e => setFormData({...formData, interest: e.target.value})}>
                    <option value="">Select a domain</option>
                    <option>Software Development</option>
                    <option>Data Analytics</option>
                    <option>Data Science & ML</option>
                    <option>Generative AI</option>
                    <option>DSA & Interview Prep</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">Full name</label>
                  <input type="text" placeholder="Your name" className="w-full bg-gray-800 border border-white/10 text-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500 placeholder-gray-600 transition-colors"
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>

                <div>
                  <label className="text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">Phone number</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-gray-800 border border-white/10 text-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange-500 placeholder-gray-600 transition-colors"
                    value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>

                <button onClick={handleSubmit} className="w-full bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-600 hover:to-rose-700 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-orange-500/25 mt-2">
                  Find my course →
                </button>

                <p className="text-gray-600 text-xs text-center">By continuing, you agree to our Privacy Policy & Terms of use.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function CoursesSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Data Analytics", "Software Development", "Generative AI", "Data Science"];

  const filtered = activeFilter === "All" ? COURSES : COURSES.filter(c => c.tag === activeFilter);

  return (
    <section className="bg-gray-950 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-orange-400 text-xs font-semibold uppercase tracking-widest">Our Programs</span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2 mb-4">Explore all our courses</h2>
          <p className="text-gray-400 max-w-xl mx-auto">For working professionals and college students — every program is built to get you hired.</p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap justify-center mb-10">
          {filters.map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === f ? "bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-lg shadow-orange-500/20" : "bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10"}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course, i) => (
            <div key={i} className="group bg-gray-900 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 hover:shadow-xl hover:shadow-black/40 transition-all cursor-pointer">
              {/* Banner */}
              <div className={`h-36 bg-gradient-to-br ${course.color} relative flex items-center justify-center`}>
                <span className="text-6xl opacity-30">{course.icon}</span>
                <div className="absolute top-4 left-4">
                  <span className="bg-black/30 backdrop-blur text-white text-xs px-3 py-1 rounded-full border border-white/20">{course.tag}</span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="bg-black/40 backdrop-blur text-white text-xs px-3 py-1 rounded-full font-semibold">{course.badge}</span>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-500 text-xs mb-2">{course.institute}</p>
                <h3 className="text-white font-bold text-base leading-snug mb-4 group-hover:text-orange-400 transition-colors">{course.title}</h3>

                <div className="flex items-center gap-4 text-sm text-gray-400 mb-5">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0"/></svg>
                    {course.enrolled}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-5">
                  <span className="bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs px-3 py-1 rounded-full">🤖 {course.tools}</span>
                </div>

                <button className="w-full bg-white/5 hover:bg-gradient-to-r hover:from-orange-500 hover:to-rose-600 border border-white/10 hover:border-transparent text-gray-300 hover:text-white text-sm font-semibold py-2.5 rounded-xl transition-all">
                  View program →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="bg-gradient-to-r from-orange-500 to-rose-600 hover:opacity-90 text-white font-semibold px-8 py-3.5 rounded-xl transition-opacity shadow-lg shadow-orange-500/20">
            View all programs
          </button>
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <section className="bg-gray-950 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-400 text-xs font-semibold uppercase tracking-widest">Why Coding Ninjas</span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2 mb-4">Built different. By design.</h2>
          <p className="text-gray-400 max-w-xl mx-auto">Not another video library. A structured, outcome-first program that ends with a job offer.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div key={i} className="bg-gray-900 border border-white/10 rounded-2xl p-7 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 transition-all group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-white font-bold text-base mb-3 group-hover:text-orange-400 transition-colors">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompaniesSection() {
  return (
    <section className="bg-gray-900/50 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm uppercase tracking-widest mb-8">Our alumni work at</p>
        <div className="flex flex-wrap justify-center gap-4">
          {COMPANIES.map((c) => (
            <div key={c} className="bg-gray-900 border border-white/10 rounded-xl px-6 py-3 text-gray-300 text-sm font-semibold hover:border-orange-500/30 hover:text-white transition-all">
              {c}
            </div>
          ))}
        </div>
        <p className="text-gray-600 text-sm mt-8">and 1500+ more hiring partners</p>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-gray-950 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-orange-400 text-xs font-semibold uppercase tracking-widest">Student Success</span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2 mb-4">Real outcomes. Real people.</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-gray-900 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all">
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-12 h-12 ${t.color} rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>{t.avatar}</div>
                <div>
                  <p className="text-white font-bold">{t.name}</p>
                  <p className="text-orange-400 text-sm">{t.role}</p>
                  <p className="text-gray-600 text-xs">{t.prev}</p>
                </div>
                <div className="ml-auto">
                  <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs px-3 py-1 rounded-full">🚀 {t.hike}</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">"{t.text}"</p>
              <div className="flex gap-0.5 mt-4">
                {[...Array(5)].map((_, i) => <span key={i} className="text-orange-400 text-sm">★</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState(null);
  return (
    <section className="bg-gray-900/50 py-24 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-orange-400 text-xs font-semibold uppercase tracking-widest">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">Common questions</h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-gray-900 border border-white/10 rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left group">
                <span className="text-white font-medium text-sm group-hover:text-orange-400 transition-colors">{faq.q}</span>
                <svg className={`w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ml-4 ${open === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {open === i && (
                <div className="px-6 pb-5 border-t border-white/5">
                  <p className="text-gray-400 text-sm leading-relaxed pt-4">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="bg-gray-950 py-20 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="relative bg-gradient-to-r from-orange-500/10 to-rose-600/10 border border-orange-500/20 rounded-3xl p-12 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-rose-600/15 rounded-full blur-3xl"></div>
          </div>
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to 10X your career?</h2>
            <p className="text-gray-400 text-lg mb-8">Join 500,000+ learners who've transformed their careers with Coding Ninjas.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-orange-500 to-rose-600 hover:opacity-90 text-white font-semibold px-8 py-4 rounded-xl text-base transition-opacity shadow-2xl shadow-orange-500/30">
                Explore programs →
              </button>
              <button className="bg-white/5 hover:bg-white/10 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl text-base transition-colors">
                Book a free webinar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const links = {
    Programs: ["Data Analytics", "Software Development", "Generative AI", "Data Science", "DSA & Algo", "System Design"],
    Company: ["About us", "Careers", "Blog", "Press", "Partners", "Referral"],
    Support: ["Help center", "Contact us", "Student portal", "Doubt resolution", "Community"],
    Legal: ["Privacy policy", "Terms of use", "Refund policy", "Cookie policy"],
  };

  return (
    <footer className="bg-gray-900 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-rose-600 rounded-lg flex items-center justify-center text-white font-black text-sm">CN</div>
              <span className="text-white font-bold text-lg">Coding<span className="text-orange-500">Ninjas</span></span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">Get the career you deserve, faster. AI-integrated programs by MAANG faculty.</p>
            <div className="flex gap-3">
              {["𝕏", "in", "▶", "📷"].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors text-sm">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <p className="text-white font-semibold text-sm mb-4">{heading}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}><a href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">© 2024 Coding Ninjas. All rights reserved.</p>
          <p className="text-gray-700 text-xs">Powered by 8+ years of structured, outcome-focused education</p>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen font-sans antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.15s ease-out; }
        html { scroll-behavior: smooth; }
      `}</style>
      <Navbar />
      <HeroSection />
      <CoursesSection />
      <WhySection />
      <CompaniesSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaBanner />
      <Footer />
    </div>
  );
}
