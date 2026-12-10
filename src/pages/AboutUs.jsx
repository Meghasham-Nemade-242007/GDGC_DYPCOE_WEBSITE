import { useContext, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
    MotionConfig,
    animate,
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";
import {
    ArrowRight,
    ArrowUpRight,
    Globe2,
    Hammer,
    Images,
    Users,
} from "lucide-react";
import { Button } from "@/shadcn/ui/button.jsx";
import Gallery from "@/Components/Gallery/Gallery.jsx";
import { getTechDomainsList, getNonTechDomainsList } from "@/data/domains";
import { IntroContext } from "@/context/IntroContext";
import leftBracket from "@/assets/EventsSectionAssets/leftBracket.svg";
import rightBracket from "@/assets/EventsSectionAssets/rightBracket.svg";
import wheel from "@/assets/EventsSectionAssets/wheel.svg";
import learn from "@/assets/learn.svg";
import build from "@/assets/build.png";
import "@/Components/EventsSection/events.css";
import "./AboutUs.css";

const COMMUNITY_URL =
    "https://gdg.community.dev/gdg-on-campus-dy-patil-college-of-engineering-pune-india/";

const TECH = getTechDomainsList();
const NON_TECH = getNonTechDomainsList();

const EASE = [0.22, 1, 0.36, 1];

const STATS = [
    { value: TECH.length + NON_TECH.length, label: "teams in one chapter", color: "#4285F4" },
    { value: TECH.length, label: "tech teams", color: "#EA4335" },
    { value: NON_TECH.length, label: "non-tech teams", color: "#FBBC04" },
    { value: 2024, from: 2000, label: "became GDG on Campus", color: "#34A853" },
];

const STATEMENT = [
    { word: "A" },
    { word: "student" },
    { word: "community" },
    { word: "that" },
    { word: "learns,", color: "#4285F4" },
    { word: "builds", color: "#EA4335" },
    { word: "and" },
    { word: "grows", color: "#34A853" },
    { word: "together", squiggle: true },
    { word: "at" },
    { word: "DYPCOE." },
];

const OFFERS = [
    {
        icon: Users,
        color: "#4285F4",
        title: "Peer-led technical growth",
        text: "Students advance their technical knowledge of Google technologies and industry tools through hands-on, peer-to-peer workshops and collaborative events.",
    },
    {
        icon: Hammer,
        color: "#EA4335",
        title: "Real-world problems",
        text: "Members build professional portfolios by developing technology-based solutions for local organizations, turning theoretical knowledge into practical industry experience.",
    },
    {
        icon: Globe2,
        color: "#34A853",
        title: "Global visibility and inspiration",
        text: "The community provides a platform to showcase prototypes to industry leaders while connecting students with success stories that inspire them to become world-class change makers.",
    },
];

const MARQUEE = [
    { text: "#learn", color: "#4285F4" },
    { text: "#build", color: "#EA4335" },
    { text: "#grow", color: "#34A853" },
    { text: "Google Developer Groups on Campus", color: "#FBBC04" },
    { text: "DYPCOE Akurdi", color: "#4285F4" },
    { text: "Workshops", color: "#EA4335" },
    { text: "Speaker sessions", color: "#FBBC04" },
];

const JOURNEY = [
    {
        title: "Developer Student Clubs",
        when: "Where it started",
        text: "Our chapter began as DSC DYPCOE. Our oldest handles still carry that name.",
        color: "#4285F4",
    },
    {
        title: "Google Developer Student Clubs",
        when: "GDSC",
        text: "The programme became GDSC, and so did we: @GDSC_DYPCOE.",
        color: "#EA4335",
    },
    {
        title: "GDG on Campus",
        when: "2024",
        text: "Google renamed the programme Google Developer Groups on Campus.",
        color: "#FBBC04",
    },
];

const reveal = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6, ease: EASE },
};

/** Darker text colour for yellow, so dates stay readable on white. */
const textColor = (color) => (color === "#FBBC04" ? "#B06000" : color);

export default function AboutUs() {
    return (
        <MotionConfig reducedMotion="user">
            <ScrollProgress />
            <div className="w-full overflow-x-hidden bg-white text-black">
                <Hero />
                <Stats />
                <Offers />
                <Marquee />
                <Journey />
                <GallerySection />
                <JoinBanner />
            </div>
        </MotionConfig>
    );
}

/* ---------- small animated pieces ---------- */

/** A thin bar in Google colours at the top of the screen that fills as you scroll. */
function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed inset-x-0 top-0 z-[100] h-1 origin-left bg-linear-to-r from-[#4285F4] via-[#EA4335] via-50% to-[#34A853]"
        />
    );
}

/** Counts up to `value` the first time it scrolls into view. */
function CountUp({ value, from = 0 }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    const reduce = useReducedMotion();
    const ready = useContext(IntroContext);

    useEffect(() => {
        if (!ready || !inView || reduce || !ref.current) return;
        const node = ref.current;
        const controls = animate(from, value, {
            duration: 1.4,
            ease: EASE,
            onUpdate: (v) => {
                node.textContent = String(Math.round(v));
            },
        });
        return () => controls.stop();
    }, [ready, inView, reduce, from, value]);

    return (
        <>
            <span ref={ref} aria-hidden="true">{reduce ? value : from}</span>
            <span className="sr-only">{value}</span>
        </>
    );
}

/** Tilts its content towards the mouse pointer in 3D. Does nothing for touch or reduced motion. */
function TiltCard({ children, className = "" }) {
    const reduce = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const spring = { stiffness: 160, damping: 16 };
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), spring);
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), spring);

    function onPointerMove(e) {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
    }
    function onPointerLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/** Outlined Google-colour shapes that drift slowly behind a section. */
function FloatingShapes() {
    const base = "about-drift pointer-events-none absolute -z-10 select-none";
    return (
        <div aria-hidden="true">
            <span className={`${base} left-[30%] top-[2%] h-6 w-6 rounded-full border-2 border-black bg-[#4285F4] sm:h-8 sm:w-8`} />
            <span className={`${base} right-[46%] top-[6%] hidden h-5 w-5 rotate-12 border-2 border-black bg-[#FBBC04] lg:block`} style={{ animationDelay: "-2s" }} />
            <svg className={`${base} bottom-[10%] left-[42%] hidden h-8 w-8 lg:block`} style={{ animationDelay: "-4s" }} viewBox="0 0 24 24">
                <path d="M12 3 22 20H2Z" fill="#EA4335" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            <svg className={`${base} bottom-[6%] right-[6%] h-7 w-7 sm:h-9 sm:w-9`} style={{ animationDelay: "-1s" }} viewBox="0 0 24 24">
                <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z" fill="#34A853" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
            </svg>
        </div>
    );
}

/* ---------- shared headings ---------- */

/** The site's "Who We Are" style heading, with the bars, circles and arrow animating in. */
function BarsHeading({ as = "h2", children, className = "" }) {
    const Tag = as;
    const pop = (delay) => ({
        variants: {
            hidden: { scale: 0 },
            show: { scale: 1, transition: { type: "spring", stiffness: 420, damping: 14, delay } },
        },
    });
    return (
        <div className={`flex items-center gap-3 sm:gap-4 ${className}`}>
            <div className="flex gap-0.5" aria-hidden="true">
                {[0, 1].map((i) => (
                    <motion.div
                        key={i}
                        variants={{
                            hidden: { scaleY: 0 },
                            show: { scaleY: 1, transition: { duration: 0.45, ease: EASE, delay: i * 0.08 } },
                        }}
                        className="h-9 w-3.5 origin-bottom -skew-x-12 border border-[#555] bg-[#FBBC04] sm:h-12 sm:w-5"
                    />
                ))}
            </div>
            <Tag className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-5xl">{children}</Tag>
            <div className="flex items-center -space-x-3" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                    <motion.div key={i} {...pop(0.25 + i * 0.1)} className="h-6 w-6 rounded-full border border-[#555] bg-[#FBBC04] sm:h-9 sm:w-9" />
                ))}
            </div>
            <motion.svg
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
            >
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
        </div>
    );
}

/** The site's "Events" / "FAQs" style heading: spinning wheels and yellow brackets that slide in. */
function BracketHeading({ children, id }) {
    const slide = (dir) => ({
        initial: { opacity: 0, x: dir * 24 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, amount: 0.6 },
        transition: { duration: 0.5, ease: EASE },
    });
    return (
        <div className="mx-auto mb-10 flex w-full max-w-4xl items-center justify-between sm:mb-14">
            <img src={wheel} alt="" aria-hidden="true" className="wheel-rotate pointer-events-none h-12 w-12 shrink-0 select-none motion-reduce:animate-none sm:h-20 sm:w-20 md:h-28 md:w-28" />
            <div className="flex items-center justify-center gap-2 px-2 sm:gap-4 md:gap-8">
                <motion.img {...slide(1)} src={leftBracket} alt="" aria-hidden="true" className="pointer-events-none h-10 shrink-0 select-none sm:h-16 md:h-22" />
                <motion.h2
                    id={id}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
                    className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-black sm:text-3xl md:text-4xl"
                >
                    {children}
                </motion.h2>
                <motion.img {...slide(-1)} src={rightBracket} alt="" aria-hidden="true" className="pointer-events-none h-10 shrink-0 select-none sm:h-16 md:h-22" />
            </div>
            <img src={wheel} alt="" aria-hidden="true" className="wheel-rotate pointer-events-none h-12 w-12 shrink-0 select-none motion-reduce:animate-none sm:h-20 sm:w-20 md:h-28 md:w-28" />
        </div>
    );
}

function ColorBar({ className = "" }) {
    return (
        <div className={`flex gap-1.5 ${className}`} aria-hidden="true">
            {["#4285F4", "#EA4335", "#FBBC04", "#34A853"].map((c, i) => (
                <motion.div
                    key={c}
                    variants={{
                        hidden: { scaleX: 0 },
                        show: { scaleX: 1, transition: { duration: 0.4, ease: EASE, delay: 0.9 + i * 0.1 } },
                    }}
                    className="h-1.5 w-8 origin-left rounded-full"
                    style={{ background: c }}
                />
            ))}
        </div>
    );
}

/* ---------- 1. hero ---------- */

function Hero() {
    // Hold the intro until the splash screen opens, so it isn't played behind it.
    const ready = useContext(IntroContext);
    return (
        <motion.section initial="hidden" animate={ready ? "show" : "hidden"} className="relative isolate">
            <FloatingShapes />
            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:pb-24">
                <div>
                    <BarsHeading as="h1" className="mb-6">About Us</BarsHeading>
                    <Statement />
                    <ColorBar className="my-6" />
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 16 },
                            show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 1 } },
                        }}
                    >
                        <p className="max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                            Google Developer Groups on Campus are university-based community groups for students
                            interested in Google developer technologies. Students from all undergraduate or graduate
                            programs with an interest in growing as a developer are welcome.
                        </p>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
                            By joining a GDGC, students grow their knowledge in a peer-to-peer learning environment and
                            build solutions for local businesses and their communities.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button asChild className="rounded-full bg-linear-to-r from-emerald-300 to-green-400 px-6 font-semibold text-black hover:from-emerald-400 hover:to-green-500">
                                <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer">
                                    Join the community <ArrowUpRight />
                                </a>
                            </Button>
                            <Button asChild variant="neutral" className="rounded-full px-6 font-semibold">
                                <a href="#gallery">
                                    <Images /> See the gallery
                                </a>
                            </Button>
                        </div>
                    </motion.div>
                </div>

                <HeroPhoto />
            </div>
        </motion.section>
    );
}

/** The big line, revealed word by word, with a hand-drawn underline under "together". */
function Statement() {
    return (
        <motion.p
            variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } } }}
            className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-[2.6rem]"
        >
            {STATEMENT.map(({ word, color, squiggle }, i) => (
                <span key={word}>
                    <span className="inline-block overflow-hidden pb-1 align-bottom">
                        <motion.span
                            variants={{
                                hidden: { y: "110%", rotate: 8 },
                                show: { y: 0, rotate: 0, transition: { duration: 0.55, ease: EASE } },
                            }}
                            whileHover={color ? { scale: 1.12, rotate: -4 } : undefined}
                            className={`relative inline-block ${color ? "cursor-default" : ""}`}
                            style={color ? { color } : undefined}
                        >
                            {word}
                            {squiggle && (
                                <svg aria-hidden="true" viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-3 w-full">
                                    <motion.path
                                        d="M3 14 C 30 2, 50 2, 70 12 S 110 22, 130 10 S 175 2, 197 12"
                                        fill="none"
                                        stroke="#FBBC04"
                                        strokeWidth="5"
                                        strokeLinecap="round"
                                        variants={{
                                            hidden: { pathLength: 0 },
                                            show: { pathLength: 1, transition: { duration: 0.8, ease: "easeInOut", delay: 0.6 } },
                                        }}
                                    />
                                </svg>
                            )}
                        </motion.span>
                    </span>
                    {i < STATEMENT.length - 1 && " "}
                </span>
            ))}
        </motion.p>
    );
}

/** A stack of offset colour cards with the team photo on top. It tilts with the mouse and the stickers float. */
function HeroPhoto() {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, scale: 0.9, rotate: -4 },
                show: { opacity: 1, scale: 1, rotate: 2, transition: { duration: 0.9, ease: EASE, delay: 0.2 } },
            }}
            className="relative mx-auto w-full max-w-xl"
        >
            <TiltCard className="relative">
                <motion.div
                    aria-hidden="true"
                    variants={{
                        hidden: { rotate: 0 },
                        show: { rotate: -7, transition: { duration: 0.8, ease: EASE, delay: 0.6 } },
                    }}
                    className="absolute inset-0 rounded-3xl border-2 border-black bg-[#4285F4]"
                />
                <motion.div
                    aria-hidden="true"
                    variants={{
                        hidden: { rotate: 0 },
                        show: { rotate: -3.5, transition: { duration: 0.8, ease: EASE, delay: 0.7 } },
                    }}
                    className="absolute inset-0 rounded-3xl border-2 border-black bg-[#EA4335]"
                />
                <div className="relative rounded-3xl border-2 border-black bg-white p-2 shadow-[8px_8px_0_0_#111] sm:p-3">
                    <img
                        src="/gallery/team-auditorium.webp"
                        alt="All the GDGC DYPCOE members together in front of the auditorium stage, holding up big GDGC letters"
                        width={1600}
                        height={900}
                        fetchPriority="high"
                        className="aspect-[16/9] w-full rounded-2xl bg-slate-100 object-cover"
                    />
                </div>
            </TiltCard>
            <motion.img
                src={learn}
                alt=""
                aria-hidden="true"
                animate={{ y: [0, -10, 0], rotate: [-12, -6, -12] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -bottom-8 -left-5 w-20 select-none sm:w-28"
            />
            <motion.img
                src={build}
                alt=""
                aria-hidden="true"
                animate={{ y: [0, 10, 0], rotate: [12, 18, 12] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="pointer-events-none absolute -right-4 -top-9 w-20 select-none sm:w-28"
            />
        </motion.div>
    );
}

/* ---------- 2. numbers ---------- */

function Stats() {
    return (
        <section aria-label="GDGC DYPCOE in numbers" className="border-y-2 border-black bg-[#FFF8E1] px-5 py-10 sm:px-8 sm:py-12">
            <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {STATS.map((stat, i) => (
                    <motion.li
                        key={stat.label}
                        initial={{ opacity: 0, y: 30, rotate: i % 2 ? 4 : -4 }}
                        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                        whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ type: "spring", stiffness: 220, damping: 18, delay: i * 0.08 }}
                        className="overflow-hidden rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_0_#111]"
                    >
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.08 }}
                            className="h-2.5 origin-left"
                            style={{ background: stat.color }}
                        />
                        <div className="px-4 py-4 sm:px-5 sm:py-5">
                            <p className="text-3xl font-extrabold tabular-nums tracking-tight sm:text-4xl">
                                <CountUp value={stat.value} from={stat.from} />
                            </p>
                            <p className="mt-1 text-sm font-semibold text-slate-600">{stat.label}</p>
                        </div>
                    </motion.li>
                ))}
            </ul>
        </section>
    );
}

/* ---------- 3. what you get ---------- */

function Offers() {
    return (
        <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="offers-title">
            <BracketHeading id="offers-title">What GDGC gives you</BracketHeading>
            <div className="grid gap-6 md:grid-cols-3">
                {OFFERS.map(({ icon, color, title, text }, i) => {
                    const Icon = icon;
                    return (
                        <motion.article
                            key={title}
                            initial={{ opacity: 0, y: 50, rotate: (i - 1) * 5 }}
                            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ type: "spring", stiffness: 160, damping: 17, delay: i * 0.12 }}
                            className="group relative overflow-hidden rounded-2xl border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#111] transition-[translate,box-shadow] duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-none sm:p-7"
                        >
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-2 -top-4 select-none text-8xl font-extrabold leading-none opacity-10 transition-transform duration-300 group-hover:-translate-x-2 group-hover:translate-y-2"
                                style={{ color }}
                            >
                                0{i + 1}
                            </span>
                            <div
                                className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border-2 border-black text-white shadow-[2px_2px_0_0_#111] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
                                style={{ background: color }}
                                aria-hidden="true"
                            >
                                <Icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-extrabold tracking-tight">{title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{text}</p>
                            <span
                                aria-hidden="true"
                                className="absolute bottom-0 left-0 h-1.5 w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                                style={{ background: color }}
                            />
                        </motion.article>
                    );
                })}
            </div>
        </section>
    );
}

/* ---------- 4. ticker ---------- */

/** A black strip of tags that scrolls sideways forever. Pauses on hover. Decorative only. */
function Marquee() {
    const row = (copy) => (
        <ul className="flex shrink-0 items-center" aria-hidden={copy ? "true" : undefined}>
            {MARQUEE.map((item) => (
                <li key={item.text} className="flex items-center gap-6 pr-6 text-lg font-extrabold tracking-tight text-white sm:text-2xl">
                    <span className="whitespace-nowrap">{item.text}</span>
                    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true">
                        <path d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4Z" fill={item.color} />
                    </svg>
                </li>
            ))}
        </ul>
    );
    return (
        <div aria-hidden="true" className="about-marquee-wrap -rotate-1 overflow-hidden border-y-2 border-black bg-black py-4 sm:py-5">
            <div className="about-marquee flex w-max">
                {row(false)}
                {row(true)}
            </div>
        </div>
    );
}

/* ---------- 5. journey ---------- */

function JourneyCard({ step, desktop }) {
    return (
        <div className={`h-full rounded-2xl border-2 border-black bg-white p-4 shadow-[3px_3px_0_0_#111] transition-[translate,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-[5px_5px_0_0_#111]`}>
            <p className="text-xs font-extrabold uppercase tracking-wide" style={{ color: textColor(step.color) }}>
                {step.when}
            </p>
            <h3 className={`mt-1 text-base font-extrabold ${desktop ? "leading-snug" : ""}`}>{step.title}</h3>
            {step.text ? (
                <p className={`${desktop ? "mt-2" : "mt-1.5"} text-sm leading-relaxed text-slate-600`}>{step.text}</p>
            ) : (
                <Link to="/allEvents" className={`${desktop ? "mt-2" : "mt-1.5"} group/link inline-flex items-center gap-1 text-sm font-bold text-slate-700 underline-offset-2 hover:underline`}>
                    Chapter event <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                </Link>
            )}
        </div>
    );
}

function Journey() {
    const mobileRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: mobileRef, offset: ["start 85%", "end 60%"] });
    const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

    return (
        <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="journey-title">
            <div className="mx-auto max-w-6xl">
                <BracketHeading id="journey-title">Our journey</BracketHeading>

                {/* Desktop: the line draws itself between two big brackets, then the stops pop in */}
                <div className="hidden items-stretch gap-3 lg:flex">
                    <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="flex items-center text-7xl font-extrabold leading-none text-[#4285F4]"
                    >
                        &lt;
                    </motion.span>
                    <ol className="relative grid flex-1 gap-4 pt-10" style={{ gridTemplateColumns: `repeat(${JOURNEY.length}, minmax(0, 1fr))` }}>
                        <motion.div
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 1.4, ease: EASE }}
                            className="absolute left-0 right-0 top-[19px] h-1 origin-left rounded-full bg-black"
                        />
                        {JOURNEY.map((step, i) => (
                            <motion.li
                                key={step.title}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.5, ease: EASE, delay: 0.25 + i * 0.18 }}
                                className="relative"
                            >
                                <motion.span
                                    aria-hidden="true"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ type: "spring", stiffness: 500, damping: 12, delay: 0.2 + i * 0.18 }}
                                    className="absolute -top-[30px] left-4 h-5 w-5 rounded-full border-2 border-black shadow-[2px_2px_0_0_#111]"
                                    style={{ background: step.color }}
                                />
                                <JourneyCard step={step} desktop />
                            </motion.li>
                        ))}
                    </ol>
                    <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, ease: EASE, delay: 1.2 }}
                        className="flex items-center text-7xl font-extrabold leading-none text-[#34A853]"
                    >
                        &gt;
                    </motion.span>
                </div>

                {/* Phones and tablets: a vertical line that grows as you scroll */}
                <div ref={mobileRef} className="relative ml-3 lg:hidden">
                    <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-1 rounded-full bg-black/10" />
                    <motion.div aria-hidden="true" style={{ scaleY: lineScale }} className="absolute bottom-0 left-0 top-0 w-1 origin-top rounded-full bg-black" />
                    <ol className="space-y-5 pl-8">
                        {JOURNEY.map((step) => (
                            <motion.li
                                key={step.title}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.5, ease: EASE }}
                                className="relative"
                            >
                                <motion.span
                                    aria-hidden="true"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true, amount: 0.5 }}
                                    transition={{ type: "spring", stiffness: 500, damping: 12, delay: 0.1 }}
                                    className="absolute -left-[40px] top-4 h-5 w-5 rounded-full border-2 border-black shadow-[2px_2px_0_0_#111]"
                                    style={{ background: step.color }}
                                />
                                <JourneyCard step={step} />
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}

/* ---------- 6. gallery ---------- */

function GallerySection() {
    return (
        <section id="gallery" className="scroll-mt-24 border-t-2 border-black bg-[#F3F7FF] px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="gallery-title">
            <div className="mx-auto max-w-6xl">
                <BracketHeading id="gallery-title">Gallery</BracketHeading>
                <motion.p {...reveal} className="mx-auto -mt-4 mb-8 max-w-xl text-center text-sm text-slate-600 sm:text-base">
                    Moments from our team. Tap any photo to see it full size. More photos are on the way.
                </motion.p>
                <Gallery />
            </div>
        </section>
    );
}

/* ---------- 7. join ---------- */

function JoinBanner() {
    return (
        <section className="px-5 py-16 sm:px-8 sm:py-20">
            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 160, damping: 18 }}
                className="relative isolate mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-3xl border-2 border-black bg-[#FBBC04] px-6 py-10 text-center shadow-[8px_8px_0_0_#111] sm:px-10 md:flex-row md:justify-between md:text-left"
            >
                <img src={wheel} alt="" aria-hidden="true" className="wheel-rotate pointer-events-none absolute -bottom-16 -right-16 -z-10 h-48 w-48 select-none opacity-25 motion-reduce:animate-none" />
                <span aria-hidden="true" className="about-drift pointer-events-none absolute right-6 top-5 -z-10 h-5 w-5 rounded-full border-2 border-black bg-[#4285F4]" />
                <span aria-hidden="true" className="about-drift pointer-events-none absolute bottom-5 left-[45%] -z-10 h-4 w-4 rotate-12 border-2 border-black bg-[#EA4335]" style={{ animationDelay: "-3s" }} />
                <div>
                    <p className="font-mono text-sm font-extrabold uppercase tracking-wider">
                        &lt; Your turn<span className="about-blink">_</span> /&gt;
                    </p>
                    <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Step between the brackets with us</h2>
                    <p className="mt-2 max-w-lg text-sm font-medium text-black/75 sm:text-base">
                        Join on the GDG community page to hear about every new event and RSVP.
                    </p>
                </div>
                <div className="flex shrink-0 flex-wrap justify-center gap-3">
                    <motion.div whileHover={{ scale: 1.05, rotate: -2 }} whileTap={{ scale: 0.96 }}>
                        <Button asChild className="rounded-full bg-linear-to-r from-emerald-300 to-green-400 px-6 font-semibold text-black hover:from-emerald-400 hover:to-green-500">
                            <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer">
                                Join us <ArrowUpRight />
                            </a>
                        </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05, rotate: 2 }} whileTap={{ scale: 0.96 }}>
                        <Button asChild variant="neutral" className="rounded-full px-6 font-semibold">
                            <Link to="/allEvents">See events</Link>
                        </Button>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
