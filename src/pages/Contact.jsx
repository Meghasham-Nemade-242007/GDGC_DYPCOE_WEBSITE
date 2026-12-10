import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Github, Instagram, Linkedin, Mail, MapPin, Phone, Send, Users, AlertCircle } from "lucide-react";

const EMAIL = "dsc.dypcoe@gmail.com";
const TEAM = [
  { name: "Tejas Babar", phone: "8928473062" },
  { name: "Sharayu Shelke", phone: "9373890032" },
  { name: "Viraj Patil", phone: "8261075597" },
];
const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/gdgc.dypcoe/", Icon: Instagram },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/dsc-dypcoe/", Icon: Linkedin },
  { name: "GitHub", href: "https://github.com/DSC-DYPCOE", Icon: Github },
];
const EMPTY = { name: "", email: "", subject: "General enquiry", message: "" };

function InfoCard({ icon: Icon, title, subtitle, href, color }) {
  const content = <>
    <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-black ${color}`}><Icon size={23} strokeWidth={2.3} /></span>
    <h3 className="mt-4 text-lg font-bold text-zinc-950">{title}</h3>
    <p className="mt-1 break-words text-sm text-zinc-600">{subtitle}</p>
    {href && <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700">Get in touch <ArrowUpRight size={15}/></span>}
  </>;
  const classes = "block rounded-2xl border-2 border-zinc-950 bg-white p-5 shadow-[4px_4px_0_#191919] transition-transform hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-blue-500";
  return href ? <a className={classes} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>{content}</a> : <div className={classes}>{content}</div>;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(false);

  function update(event) {
    const { name, value } = event.target;
    setForm(old => ({ ...old, [name]: value }));
    setErrors(old => ({ ...old, [name]: undefined }));
    setPrepared(false);
  }

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    // This intentionally opens the visitor's email app. No backend is configured,
    // so do not claim that the message was automatically delivered.
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nSubject: ${form.subject}\n\n${form.message.trim()}`;
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`[GDGC Website] ${form.subject}`)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
    window.location.href = mailto;
  }

  const fieldClass = "w-full rounded-xl border-2 border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
  return <div className="min-h-screen bg-[#f8f9fc] text-zinc-950">
    <section className="relative overflow-hidden border-b-2 border-zinc-900 bg-white px-5 py-16 sm:py-20">
      <div aria-hidden="true" className="absolute -right-14 -top-20 h-64 w-64 rounded-full bg-blue-100 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-20 left-0 h-52 w-52 rounded-full bg-yellow-100 blur-3xl" />
      <div className="relative mx-auto max-w-6xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-zinc-900 bg-[#fbbc04] px-4 py-1.5 text-xs font-bold uppercase tracking-widest shadow-[3px_3px_0_#191919]">Let's connect</span>
        <h1 className="mt-7 text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">Get in <span className="text-[#4285f4]">Touch</span><span className="text-[#ea4335]">.</span></h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">Have an idea, a question, or an opportunity to collaborate? We'd love to hear from you. Connect with the GDG On Campus DYPCOE community.</p>
        <div className="mx-auto mt-7 flex w-40 overflow-hidden rounded-full border border-zinc-900">{["#4285f4", "#ea4335", "#fbbc04", "#34a853"].map(c => <span key={c} style={{ backgroundColor: c }} className="h-2 flex-1" />)}</div>
      </div>
    </section>

    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14" aria-label="Contact information and message form">
      <div>
        <p className="font-semibold uppercase tracking-widest text-blue-700 text-xs">Contact information</p>
        <h2 className="mt-2 text-3xl font-extrabold">Let's start a conversation</h2>
        <p className="mt-3 text-zinc-600">Choose the way that works best for you.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <InfoCard icon={Mail} title="Email our team" subtitle={EMAIL} href={`mailto:${EMAIL}`} color="bg-[#dce8ff]" />
          <InfoCard icon={MapPin} title="Find us on campus" subtitle="D. Y. Patil College of Engineering, Akurdi, Pune, India" href="https://www.google.com/maps/search/?api=1&query=D+Y+Patil+College+of+Engineering+Akurdi+Pune" color="bg-[#def5e4]" />
        </div>
        <div className="mt-6 rounded-2xl border-2 border-zinc-950 bg-white p-6 shadow-[4px_4px_0_#191919]">
          <h3 className="flex items-center gap-2 text-lg font-bold"><Users size={21} className="text-red-500" /> Talk to our team</h3>
          <div className="mt-4 space-y-3">{TEAM.map(person => <a key={person.phone} href={`tel:+91${person.phone}`} className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 p-3 hover:border-blue-500 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-500"><span className="min-w-0"><span className="block font-semibold">{person.name}</span><span className="text-sm text-zinc-600">+91 {person.phone}</span></span><Phone size={19} className="shrink-0 text-green-600" /></a>)}</div>
        </div>
      </div>

      <div className="self-start rounded-3xl border-2 border-zinc-950 bg-white p-5 shadow-[6px_6px_0_#191919] sm:p-8">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white"><Send size={23}/></span>
        <h2 className="mt-4 text-3xl font-extrabold">Send us a message</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">Fill out the form and we'll prepare an email in your email app. You will need to press Send there to deliver your message.</p>
        <form onSubmit={submit} noValidate className="mt-7 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="contact-name" className="mb-2 block text-sm font-bold">Full name <span className="text-red-600">*</span></label><input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={update} className={fieldClass} placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined}/>{errors.name && <p id="contact-name-error" className="mt-1 text-sm text-red-600">{errors.name}</p>}</div>
            <div><label htmlFor="contact-email" className="mb-2 block text-sm font-bold">Email address <span className="text-red-600">*</span></label><input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} className={fieldClass} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined}/>{errors.email && <p id="contact-email-error" className="mt-1 text-sm text-red-600">{errors.email}</p>}</div>
          </div>
          <div><label htmlFor="contact-subject" className="mb-2 block text-sm font-bold">What is this about?</label><select id="contact-subject" name="subject" value={form.subject} onChange={update} className={fieldClass}><option>General enquiry</option><option>Collaboration or partnership</option><option>Events and workshops</option><option>Joining the community</option><option>Other</option></select></div>
          <div><label htmlFor="contact-message" className="mb-2 block text-sm font-bold">Your message <span className="text-red-600">*</span></label><textarea id="contact-message" name="message" rows="6" maxLength={3000} value={form.message} onChange={update} className={`${fieldClass} resize-y`} placeholder="Tell us what's on your mind..." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined}/><div className="mt-1 flex items-center justify-between gap-2">{errors.message ? <p id="contact-message-error" className="text-sm text-red-600">{errors.message}</p> : <span className="text-xs text-zinc-500">At least 10 characters</span>}<span className="text-xs text-zinc-500">{form.message.length}/3000</span></div></div>
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-zinc-950 bg-[#4285f4] px-6 py-3.5 font-bold text-white shadow-[4px_4px_0_#191919] transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-4 focus-visible:outline-yellow-400">Continue to email app <ArrowUpRight size={19}/></button>
          {prepared && <p role="status" className="flex items-start gap-2 rounded-xl bg-blue-50 p-3 text-sm text-blue-900"><CheckCircle2 size={19} className="mt-0.5 shrink-0"/> Your email draft has been prepared. Check your email application and press Send. If it didn't open, use the email link on this page.</p>}
          <p className="flex items-start gap-2 text-xs leading-relaxed text-zinc-500"><AlertCircle size={16} className="shrink-0"/> This form does not store or send messages directly from the website. An email application must be configured on your device.</p>
        </form>
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-5 pb-16" aria-label="Community social media"><div className="rounded-2xl border-2 border-zinc-950 bg-[#fbbc04] p-6 shadow-[4px_4px_0_#191919] sm:flex sm:items-center sm:justify-between sm:gap-5"><div><h2 className="text-xl font-extrabold">Stay connected with GDGC</h2><p className="mt-1 text-sm">Follow our community for upcoming events and updates.</p></div><div className="mt-4 flex flex-wrap gap-3 sm:mt-0">{SOCIALS.map(({name,href,Icon}) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit our ${name}`} title={name} className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-zinc-950 bg-white shadow-[3px_3px_0_#191919] hover:-translate-y-0.5 transition"><Icon size={22}/></a>)}</div></div></section>
  </div>;
}
