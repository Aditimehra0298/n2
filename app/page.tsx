"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import sftLogo from "../sft-logo.png";

const faqs = [
  {
    q: "1. What is ETI Code of Conduct?",
    a: "ETI Code of Conduct is a globally recognized standard for ethical labor practices and social compliance.",
  },
  {
    q: "2. Can I become an APSCA auditor after this course?",
    a: "This course prepares you with the required knowledge and skills to move toward APSCA certification.",
  },
  {
    q: "3. Is this course suitable for beginners?",
    a: "Yes, both beginners and professionals can join to build a strong foundation in auditing.",
  },
  {
    q: "4. What career opportunities are available?",
    a: "You can work as a social auditor, compliance officer, or consultant in global organizations.",
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (!target) return;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
  };

  const openApplyModal = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setFormStatus(null);
    setShowApplyModal(true);
  };

  const closeApplyModal = () => {
    setShowApplyModal(false);
  };

  const handleFormInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          course: "ETI Code of Conduct Training",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !data.ok) {
        throw new Error(data.message || "Submission failed.");
      }

      setFormStatus({
        type: "success",
        message: "Application submitted successfully.",
      });
      setFormData({ name: "", phone: "", email: "", message: "" });
      setTimeout(() => {
        setShowApplyModal(false);
      }, 1200);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to submit form.";
      setFormStatus({ type: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-[#fcfcfd] text-slate-900">
      <header className="fixed z-50 w-full border-b border-slate-200/50 glass-nav">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Image
              src={sftLogo}
              alt="Sustainable Futures Training logo"
              className="h-12 w-auto object-contain"
              priority
            />
          </div>
          <nav className="hidden gap-10 font-semibold text-slate-600 lg:flex">
            <a href="#about" onClick={(e) => onNavClick(e, "#about")} className="transition-colors hover:text-blue-600">About</a>
            <a href="#choose" onClick={(e) => onNavClick(e, "#choose")} className="transition-colors hover:text-blue-600">Why Us</a>
            <a href="#learn" onClick={(e) => onNavClick(e, "#learn")} className="transition-colors hover:text-blue-600">Curriculum</a>
            <a href="#principles" onClick={(e) => onNavClick(e, "#principles")} className="transition-colors hover:text-blue-600">Principles</a>
          </nav>
          <div className="flex items-center gap-4">
            <button
              onClick={openApplyModal}
              className="rounded-full bg-blue-600 px-7 py-2.5 font-bold text-white shadow-lg shadow-blue-200 transition-all hover:scale-105 hover:bg-blue-700"
            >
              Apply Now
            </button>
          </div>
        </div>
      </header>

      <section
        className="relative overflow-hidden bg-cover bg-center pb-24 pt-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(29, 78, 216, 0.42), rgba(30, 58, 138, 0.48)), url('/hero-bg-2.png')",
        }}
      >
        <div className="absolute right-0 top-0 h-full w-1/2 translate-x-1/4 skew-x-12 transform bg-white/5"></div>
        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 backdrop-blur-md">
              Exemplar Global Certified Training
            </div>
            <h1 className="mb-8 text-4xl font-extrabold leading-[1.15] tracking-tight text-white md:text-7xl">
              ETI Code of Conduct
              <br />
              Auditor Training Course
            </h1>
            <p className="mb-6 text-xl font-medium text-white opacity-90 md:text-2xl">Become a Certified Social Auditor &amp; Build a Global Career</p>
            <div className="mb-10 inline-block animate-bounce rounded-full bg-yellow-400 px-8 py-2.5 text-2xl font-black text-blue-900 shadow-xl">
              FEE: INR 9999/- Only
            </div>
            <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
              <button
                onClick={openApplyModal}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-10 py-5 text-lg font-extrabold text-blue-700 shadow-2xl transition-all hover:bg-blue-50 sm:w-auto"
              >
                Apply Now 🚀
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-8 max-w-5xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Accredition and Recognised By
            </h2>
          </div>
          <div className="mx-auto max-w-5xl rounded-3xl border-2 border-blue-100 bg-blue-50/30 p-5 md:p-8">
            <div className="grid grid-cols-2 place-items-center gap-x-6 gap-y-8 md:grid-cols-4">
            {[
              { src: "/logos/logo-1-new.png", alt: "Accreditation logo 1" },
              { src: "/logos/logo-2.jpg", alt: "Accreditation logo 2" },
              { src: "/logos/logo-3.jpg", alt: "Accreditation logo 3" },
              { src: "/logos/logo-4-new.png", alt: "Accreditation logo 4" },
            ].map((item, index) => (
              <div
                key={index}
                className={`${index % 2 === 1 ? "md:mt-10" : ""} flex h-44 w-full max-w-[190px] flex-col items-center justify-center rounded-2xl border border-blue-100 bg-white/80`}
              >
                <div
                  className={`hexagon flex items-center justify-center overflow-hidden text-center text-xs font-black uppercase text-slate-400 shadow-sm ${
                    index === 3 ? "h-40 w-40 p-2" : "h-36 w-36 p-4"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`object-contain ${
                      index === 3
                        ? "h-[72%] w-[72%]"
                        : "max-h-full max-w-full"
                    }`}
                    loading="eager"
                  />
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-slate-50/50 py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
              <img
                src="/about-eti.png"
                alt="ETI Code of Conduct training visual"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <div className="mb-6 inline-block rounded-lg bg-blue-100 px-4 py-1 text-xs font-black uppercase tracking-widest text-blue-600">About the Course</div>
              <h2 className="mb-8 text-3xl font-extrabold italic leading-tight text-slate-900 md:text-5xl">What is ETI Code of Conduct Training?</h2>
              <div className="space-y-6 text-lg font-medium leading-relaxed text-slate-600">
                <p>
                  The <span className="font-bold text-blue-600">ETI (Ethical Trading Initiative) Code of Conduct Training Course</span> is designed to help professionals develop expertise in ethical auditing, social compliance, and sustainability practices.
                </p>
                <p className="rounded-r-2xl border-l-4 border-blue-600 bg-white py-2 pl-6 shadow-sm">
                  This course focuses on real-world auditing scenarios, documentation, and reporting techniques required to succeed as a professional social auditor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="border-b border-slate-100 bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row">
            <div className="lg:w-2/3">
              <h2 className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-blue-600">Strategic Mastery</h2>
              <h3 className="mb-7 text-4xl font-extrabold tracking-tight text-slate-900">Course Structure</h3>
              <p className="mb-9 max-w-3xl text-2xl leading-relaxed text-slate-600">
                A comprehensive 16-hour intensive program designed to transform professionals into skilled social auditors. Rooted in <span className="font-bold text-blue-600">real-world auditing scenarios</span>, this course ensures you master the practical application of ethical standards.
              </p>

              <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600 shadow-sm">A</div>
                  <div>
                    <h4 className="mb-1 text-xl font-bold text-slate-800">Technical Expertise</h4>
                    <p className="text-slate-500">Full immersion in ETI Base Code and ISO 19011 guidelines.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600 shadow-sm">B</div>
                  <div>
                    <h4 className="mb-1 text-xl font-bold text-slate-800">Reporting Skills</h4>
                    <p className="text-slate-500">Learn professional verification and NC reporting.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2.25rem] bg-gradient-to-r from-[#0b173a] to-[#09142f] p-9 text-white shadow-2xl">
                <h4 className="mb-4 text-4xl font-bold">Learning Format</h4>
                <p className="mb-7 text-lg text-slate-300">Our training advantage is built on interactive sessions and practical drills.</p>
                <ul className="grid grid-cols-1 gap-y-4 text-lg md:grid-cols-2 md:gap-x-8">
                  {[
                    "Accredited by Exemplar Global",
                    "Industry expert trainers",
                    "Learning by Doing approach",
                    "Powered by advanced DMS",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-200">
                      <span className="font-bold text-blue-400">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:w-1/3">
              <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
                <h4 className="mb-8 text-center text-sm font-black uppercase tracking-[0.2em] text-slate-900">Course at a Glance</h4>
                <div className="space-y-7">
                  <div className="flex items-end justify-between border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Duration</p>
                      <p className="text-3xl font-bold text-slate-800">16 Hours (2 Days)</p>
                    </div>
                    <span className="text-xl text-blue-600">◷</span>
                  </div>
                  <div className="flex items-end justify-between border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Mode</p>
                      <p className="text-3xl font-bold text-slate-800">Online / Offline</p>
                    </div>
                    <span className="text-xl text-blue-600">⊕</span>
                  </div>
                  <div className="rounded-2xl bg-blue-600 p-6 text-white shadow-lg shadow-blue-200">
                    <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Investment</p>
                    <p className="text-5xl font-black">INR 9999/-</p>
                    <p className="mt-2 text-xs italic opacity-75">*No hidden costs. All inclusive fee.</p>
                  </div>
                  <button
                    onClick={openApplyModal}
                    className="block w-full rounded-2xl bg-slate-900 py-4 text-center text-lg font-bold text-white shadow-xl transition hover:bg-slate-800"
                  >
                    Apply Now 🚀
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="certificate" className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-6xl">
            <h2 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-blue-600">
              Certification
            </h2>
            <h3 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              Earn Your Certificate of Attainment
            </h3>
          </div>
          <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white p-6 shadow-lg md:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                <img
                  src="/certificate.jpg"
                  alt="Sustainable Futures certificate sample"
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div>
                <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-blue-600">Professional Credibility</p>
                <h3 className="mb-5 text-4xl font-extrabold tracking-tight text-slate-900">Globally Recognized Certification</h3>
                <p className="mb-6 text-lg leading-relaxed text-slate-600">
                  Upon successful completion of the course and assessment, participants receive a formal certificate of achievement recognized by compliance and social auditing stakeholders.
                </p>
                <ul className="space-y-4 text-slate-700">
                  {[
                    "Exemplar Global aligned recognition",
                    "APSCA-focused competency documentation",
                    "Unique certificate details for verification",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 h-3 w-3 rounded-full bg-blue-600" />
                      <span className="font-semibold">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ideal-for" className="bg-[#f5f6f8] py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-4xl font-black uppercase tracking-tight text-slate-900 md:text-5xl">
              IDEAL FOR
            </h2>
            <div className="flex flex-wrap gap-4">
              {[
                "HR Professionals",
                "Compliance & Audit Experts",
                "Aspiring SEDEX Auditors",
                "Social Compliance Consultants",
                "APSCA Candidates",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-blue-100 bg-[#dfe5ec] px-7 py-3 text-lg font-bold text-blue-700 md:text-2xl"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="choose" className="border-b border-slate-200/50 bg-slate-50 py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-16 max-w-4xl text-center">
            <h2 className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-blue-600">Advance Your Career</h2>
            <h3 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900">Why Choose This Course?</h3>
            <p className="font-medium text-slate-500">Build a world-class career in social compliance auditing with these targeted benefits.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Become a Skilled Auditor", "Master the complex art of evaluating social compliance with confidence."],
              ["APSCA Readiness", "Detailed preparation for the APSCA Auditor Certification process."],
              ["ISO 19011 Training", "Learn auditing based on globally accepted ISO 19011 guidelines."],
              ["Hands-on Experience", "Gain practical experience through simulated audit drills and data."],
              ["Global Opportunities", "Enhance your professional value in over 40 countries worldwide."],
              ["SEDEX Alignment", "Work seamlessly within SEDEX and international compliance frameworks."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:shadow-md">
                <div className="mb-4 text-2xl font-black text-blue-600">✔</div>
                <h4 className="mb-2 font-bold text-slate-800">{title}</h4>
                <p className="text-sm text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="learn" className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row">
            <div className="lg:w-1/2">
              <h2 className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-blue-600">Core Curriculum</h2>
              <h3 className="mb-8 text-4xl font-extrabold tracking-tight text-slate-900">Key Learning Outcomes</h3>
              <p className="mb-8 text-lg text-slate-600">Our syllabus is designed by active social auditors to cover every critical phase of the audit cycle.</p>
              <div className="space-y-4">
                {[
                  "ETI Code of Conduct Principles",
                  "Social Audit Process & Methodology",
                  "Identifying Non-Conformities (NCs)",
                  "Audit Documentation & Verification",
                ].map((text, i) => (
                  <div key={text} className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">{`0${i + 1}`}</div>
                    <span className="font-bold text-slate-800">{text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="space-y-4">
                {[
                  "Conducting Opening & Closing Meetings",
                  "Writing Professional Audit Reports",
                  "Real-life Case Studies & Practical Exercises",
                ].map((text, i) => (
                  <div key={text} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-white">{`0${i + 5}`}</div>
                    <span className="font-bold text-slate-800">{text}</span>
                  </div>
                ))}
                <div className="mt-8 rounded-[2rem] border-2 border-dashed border-slate-200 p-6 text-center">
                  <p className="text-sm font-bold italic text-slate-500">"Our graduates are recognized for their technical precision and ethical integrity."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="principles" className="bg-slate-900 py-24 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-4xl font-extrabold">ETI Base Code Principles</h2>
          <div className="grid grid-cols-1 gap-6 text-sm md:grid-cols-3">
            {[
              "01 - Employment is freely chosen",
              "02 - Freedom of association & collective bargaining",
              "03 - Safe and hygienic working conditions",
              "04 - No child labor",
              "05 - Living wages are paid",
              "06 - Working hours are controlled",
              "07 - No discrimination",
              "08 - Regular employment is provided",
              "09 - No harsh or inhumane treatment",
            ].map((text) => (
              <div key={text} className="rounded-2xl border border-slate-700 bg-slate-800 p-6">
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-slate-50 py-24">
        <div className="container mx-auto max-w-4xl px-4 text-sm">
          <h2 className="mb-10 text-center text-sm font-black uppercase tracking-[0.2em] text-blue-600">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={faq.q} className={`accordion group cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm ${openFaq === i ? "accordion-open" : ""}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="flex items-center justify-between p-7">
                  <h4 className="text-lg font-bold text-slate-800">{faq.q}</h4>
                  <svg className="chevron h-6 w-6 text-slate-400 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <div className="accordion-content px-7 pb-6 font-medium text-slate-600">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 py-16 text-slate-300">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 border-b border-slate-700/70 pb-10 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <Image
                src={sftLogo}
                alt="Sustainable Futures Training logo"
                className="mb-4 h-14 w-auto object-contain"
              />
              <h4 className="mb-3 text-lg font-extrabold text-white">About Us</h4>
              <p className="text-sm leading-relaxed text-slate-300">
                Sustainable Futuristic Training LLP is a team of management systems professionals delivering experiential training in online and offline modes.
              </p>
              <p className="mt-3 text-sm text-slate-400">info@sftrainings.org , bdm@sftrainings.org</p>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-extrabold text-white">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:text-white">About Us</a></li>
                <li><a href="#learn" className="hover:text-white">Our Courses</a></li>
                <li><a href="#faq" className="hover:text-white">Contact Us</a></li>
                <li><a href="https://www.sftrainings.org/Privacy%20Policy/" target="_blank" rel="noreferrer" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="https://www.sftrainings.org/terms-and-conditions/" target="_blank" rel="noreferrer" className="hover:text-white">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-extrabold text-white">Discover Growth</h4>
              <p className="mb-4 text-sm text-slate-300">
                Fill out the form and our team will get in touch to guide your training journey.
              </p>
              <button
                onClick={openApplyModal}
                className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Book a Call
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-slate-400 md:flex-row md:items-center">
            <p>© Sustainable Futures Trainings 2024, All Rights Reserved</p>
            <a
              href="https://www.sftrainings.org/about-us/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              Visit Main Website
            </a>
          </div>
        </div>
      </footer>

      {showApplyModal && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/60 p-4"
          onClick={closeApplyModal}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl font-extrabold text-slate-900">Apply Now</h3>
              <button
                onClick={closeApplyModal}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-600 hover:bg-slate-200"
              >
                Close
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleApplySubmit}>
              <div>
                <label className="mb-1 block text-sm font-bold text-slate-700">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormInput}
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none ring-blue-600 focus:ring-2"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold text-slate-700">
                  Phone No *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormInput}
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none ring-blue-600 focus:ring-2"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold text-slate-700">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormInput}
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none ring-blue-600 focus:ring-2"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold text-slate-700">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleFormInput}
                  required
                  rows={4}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none ring-blue-600 focus:ring-2"
                  placeholder="Write your message"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-blue-600 px-5 py-3 text-base font-bold text-white transition hover:bg-blue-700"
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>

              {formStatus && (
                <p
                  className={`text-center text-sm font-semibold ${
                    formStatus.type === "success"
                      ? "text-emerald-600"
                      : "text-red-600"
                  }`}
                >
                  {formStatus.message}
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      <div className="floating-stack">
        <button id="back-to-top" className={`float-btn ${showTop ? "visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
        <a href="https://wa.me/919056742782" target="_blank" rel="noreferrer" className="float-btn whatsapp-btn">
          <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
        <a href="tel:+919056742782" className="float-btn phone-btn">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>
      </div>
    </main>
  );
}
