import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Search,
  X,
  Plus,
  Minus,
  Mail,
  ArrowUpRight,
  Instagram,
  Linkedin,
  Twitter,
  Facebook,
  Github,
} from "lucide-react";
import gdgLogo from "@/assets/GDG Logo.svg";
import leftBracket from "@/assets/EventsSectionAssets/leftBracket.svg";
import rightBracket from "@/assets/EventsSectionAssets/rightBracket.svg";
import wheel from "@/assets/EventsSectionAssets/wheel.svg";

const FAQ_ITEMS = [
  {
    id: 1,
    number: "01",
    question: "What is GDGC on Campus DYPCOE?",
    answer:
      "Google Developer Groups on Campus at D. Y. Patil College of Engineering, Pune is a student-led developer community supported by Google Developers. We bring students together to learn modern technologies, build real-world projects, and grow through peer mentorship.",
  },
  {
    id: 2,
    number: "02",
    question: "Who can join GDGC DYPCOE?",
    answer:
      "Any student at DYPCOE Pune who is curious about technology, coding, UI/UX design, cloud, AI/ML, or community building can attend our workshops and events—regardless of your academic year or branch.",
  },
  {
    id: 3,
    number: "03",
    question: "I'm a beginner in programming. Can I still participate?",
    answer:
      "Yes! Beginners are always welcome. Our workshops, study jams, and hands-on sessions are designed to take you from core fundamentals to building real projects step by step.",
  },
  {
    id: 4,
    number: "04",
    question: "What domains exist in GDGC DYPCOE?",
    answer:
      "Our chapter is organized into 6 Tech teams (Web Development, AIML, DSA-CP, Android, Cybersecurity, and Cloud) and 5 Non-Tech teams (Design, Media, Documentation, Management, and Public Relations).",
  },
  {
    id: 5,
    number: "05",
    question: "How do I register for upcoming events and workshops?",
    answer:
      "Check the Events section on our homepage or head over to the All Events page. Pick the session or hackathon you want to attend and click Register to reserve your seat.",
  },
  {
    id: 6,
    number: "06",
    question: "What do attendees gain by participating in GDGC events?",
    answer:
      "You get hands-on coding experience, mentorship from domain leads and industry speakers, networking with fellow builders, official participation certificates, and a chance to win Google Developer swags at flagship events.",
  },
  {
    id: 7,
    number: "07",
    question: "Is there any fee to join or attend sessions?",
    answer:
      "Most of our community tech talks, study jams, and meetups are completely free for students. If a special flagship hackathon or intensive bootcamp requires a nominal fee, it is always mentioned clearly on the event page.",
  },
  {
    id: 8,
    number: "08",
    question: "How can I communicate my queries or collaborate?",
    answer:
      "You can write to us anytime at dsc.dypcoe@gmail.com or connect directly with our organizers and domain leads through LinkedIn, Instagram, X, Facebook, and GitHub.",
  },
];

export default function FaqSection() {
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState(null);
  const [query, setQuery] = useState("");
  const [responseStage, setResponseStage] = useState("idle"); // "idle" | "typing" | "streaming" | "done"
  const [visibleWords, setVisibleWords] = useState(0);

  const filteredFaqs = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(trimmed) ||
        item.answer.toLowerCase().includes(trimmed)
    );
  }, [query]);

  const activeItem = useMemo(
    () => FAQ_ITEMS.find((item) => item.id === openId) || null,
    [openId]
  );

  const activeWords = useMemo(
    () => (activeItem ? activeItem.answer.split(" ") : []),
    [activeItem]
  );

  // Typing indicator -> smooth word-by-word generated response
  useEffect(() => {
    if (!openId || shouldReduceMotion) return;

    const totalWords = activeWords.length;
    let streamInterval = null;

    const typingTimer = setTimeout(() => {
      setResponseStage("streaming");
      setVisibleWords(1);

      streamInterval = setInterval(() => {
        setVisibleWords((prev) => {
          if (prev + 1 >= totalWords) {
            clearInterval(streamInterval);
            setResponseStage("done");
            return totalWords;
          }
          return prev + 1;
        });
      }, 28);
    }, 520);

    return () => {
      clearTimeout(typingTimer);
      if (streamInterval) clearInterval(streamInterval);
    };
  }, [openId, activeWords.length, shouldReduceMotion]);

  const toggleItem = (id) => {
    if (openId === id) {
      setOpenId(null);
      setResponseStage("idle");
      setVisibleWords(0);
      return;
    }

    setOpenId(id);
    if (shouldReduceMotion) {
      setResponseStage("done");
      setVisibleWords(999);
    } else {
      setResponseStage("typing");
      setVisibleWords(0);
    }
  };

  return (
    <section
      id="faq-section"
      aria-label="Frequently Asked Questions"
      className="relative w-full overflow-hidden bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ── Section Header matching Events & Meet Our Team ── */}
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center mb-10 sm:mb-14">
          <div className="flex justify-between items-center w-full max-w-4xl">
            <img
              src={wheel}
              alt="Decorative wheel"
              className="h-12 w-12 sm:h-20 sm:w-20 md:h-28 md:w-28 wheel-rotate select-none pointer-events-none shrink-0"
            />
            <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-8 px-2">
              <img
                src={leftBracket}
                alt="Left bracket"
                className="h-10 sm:h-16 md:h-22 select-none pointer-events-none shrink-0"
              />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight whitespace-nowrap">
                FAQs
              </h2>
              <img
                src={rightBracket}
                alt="Right bracket"
                className="h-10 sm:h-16 md:h-22 select-none pointer-events-none shrink-0"
              />
            </div>
            <img
              src={wheel}
              alt="Decorative wheel"
              className="h-12 w-12 sm:h-20 sm:w-20 md:h-28 md:w-28 wheel-rotate select-none pointer-events-none shrink-0"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* ── Left Column: Heading, Search & Still Curious Card (Website Theme) ── */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
            <div className="rounded-2xl border-2 border-black bg-white p-6 sm:p-7 shadow-[4px_4px_0_0_#111]">
              {/* Google 4-color bar matching WhoWeAre */}
              <div className="flex gap-1.5 mb-5" aria-hidden="true">
                <div className="h-1.5 w-8 rounded-full bg-[#4285F4]" />
                <div className="h-1.5 w-8 rounded-full bg-[#EA4335]" />
                <div className="h-1.5 w-8 rounded-full bg-[#FBBC04]" />
                <div className="h-1.5 w-8 rounded-full bg-[#34A853]" />
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-black">
                Ask us{" "}
                <span className="text-[#4285F4]">anything?</span>
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                The questions we hear most about GDGC DYPCOE. Tap any question
                and our team answers.
              </p>

              {/* Search Input matching site borders */}
              <div className="mt-6">
                <div className="relative flex items-center rounded-full border-2 border-black bg-white shadow-[3px_3px_0_0_#111] focus-within:border-[#4285F4] transition-colors">
                  <Search className="ml-4 h-4 w-4 text-slate-500 shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search questions..."
                    aria-label="Search FAQ questions"
                    className="w-full bg-transparent px-3 py-2.5 text-sm font-medium text-black placeholder:text-slate-400 focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="mr-2 flex h-7 w-7 items-center justify-center rounded-full border border-black/20 bg-slate-100 text-black hover:bg-slate-200 transition cursor-pointer shrink-0"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {query.trim() && (
                  <p className="mt-2 ml-2 text-xs font-bold text-[#4285F4]">
                    {filteredFaqs.length} of {FAQ_ITEMS.length} questions
                  </p>
                )}
              </div>
            </div>

            {/* Still Curious Card matching WhoWeAre & Events CTA style */}
            <div className="rounded-2xl border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#111]">
              <h4 className="text-lg font-bold text-black">
                Still curious?
              </h4>
              <p className="mt-1 text-sm text-slate-600">
                Write to the team and a human will reply.
              </p>

              <a
                href="mailto:dsc.dypcoe@gmail.com"
                className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-black bg-linear-to-r from-emerald-300 to-green-400 px-5 py-2.5 text-sm font-semibold text-black shadow-[3px_3px_0_0_#111] transition-all duration-150 hover:from-emerald-400 hover:to-green-500 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0_0_#111]"
              >
                <Mail className="h-4 w-4" />
                <span>dsc.dypcoe@gmail.com</span>
              </a>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href="https://www.instagram.com/gdgc.dypcoe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0_0_#111] transition-all duration-150 hover:bg-[#EA4335] hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/dsc-dypcoe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0_0_#111] transition-all duration-150 hover:bg-[#4285F4] hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="https://x.com/GDSC_DYPCOE"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  title="X (Twitter)"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0_0_#111] transition-all duration-150 hover:bg-black hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a
                  href="https://www.facebook.com/dsc.dypcoe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Facebook"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0_0_#111] transition-all duration-150 hover:bg-[#4285F4] hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/DSC-DYPCOE"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0_0_#111] transition-all duration-150 hover:bg-[#34A853] hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none"
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-slate-700">
                <Link
                  to="/allEvents"
                  className="inline-flex items-center gap-0.5 hover:text-[#4285F4] transition-colors"
                >
                  Events <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/teams/tech/webDevelopmentTeam"
                  className="inline-flex items-center gap-0.5 hover:text-[#EA4335] transition-colors"
                >
                  Tech Teams <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-0.5 hover:text-[#34A853] transition-colors"
                >
                  About Us <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* ── Right Column: Interactive Chat-Style FAQ List ── */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            <AnimatePresence mode="popLayout">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((item) => {
                  const isOpen = openId === item.id;
                  const words = item.answer.split(" ");

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col"
                    >
                      {/* Question Pill */}
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className={`group flex w-full items-center justify-between gap-4 rounded-2xl border-2 border-black px-4 sm:px-5 py-3.5 sm:py-4 text-left transition-all duration-200 cursor-pointer ${isOpen
                            ? "bg-[#4285F4] text-white sm:ml-6 sm:w-[calc(100%-1.5rem)] shadow-[4px_4px_0_0_#111]"
                            : "bg-white text-black shadow-[4px_4px_0_0_#111] hover:bg-slate-50 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#111]"
                          }`}
                      >
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                          <span
                            className={`shrink-0 text-xs font-extrabold tracking-wider px-2 py-0.5 rounded-md border ${isOpen
                                ? "border-white/40 bg-white/20 text-white"
                                : "border-black/20 bg-slate-100 text-slate-700 group-hover:bg-[#FBBC04] group-hover:text-black group-hover:border-black"
                              }`}
                          >
                            {item.number}
                          </span>
                          <span className="text-sm sm:text-base font-bold leading-snug">
                            {item.question}
                          </span>
                        </div>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-black transition-all duration-200 ${isOpen
                              ? "bg-white text-[#4285F4]"
                              : "bg-slate-100 text-black group-hover:bg-[#FBBC04]"
                            }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" strokeWidth={2.5} />
                          ) : (
                            <Plus className="h-4 w-4" strokeWidth={2.5} />
                          )}
                        </span>
                      </button>

                      {/* Typing Indicator -> Smooth Generated Answer Bubble */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0, y: -4 }}
                            animate={{ opacity: 1, height: "auto", y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -4 }}
                            transition={{
                              duration: 0.3,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3 pb-1.5 flex items-start gap-3 sm:mr-8">
                              {/* GDG Team Avatar */}
                              <motion.div
                                initial={{ scale: 0.65, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                  duration: 0.25,
                                  ease: "backOut",
                                }}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-black bg-white shadow-[2px_2px_0_0_#111]"
                              >
                                <img
                                  src={gdgLogo}
                                  alt="GDGC DYPCOE"
                                  className="h-5 w-5 object-contain"
                                />
                              </motion.div>

                              {/* Typing Dots OR Generated Response */}
                              <div className="flex-1 min-w-0">
                                <AnimatePresence mode="wait">
                                  {responseStage === "typing" ? (
                                    <motion.div
                                      key="typing-indicator"
                                      initial={{ opacity: 0, scale: 0.94, y: 4 }}
                                      animate={{ opacity: 1, scale: 1, y: 0 }}
                                      exit={{ opacity: 0, scale: 0.96 }}
                                      transition={{ duration: 0.18 }}
                                      className="inline-flex items-center gap-2.5 rounded-2xl rounded-tl-sm border-2 border-black bg-white px-4 py-3 shadow-[3px_3px_0_0_#111]"
                                    >
                                      <div className="flex items-center gap-1.5">
                                        {[
                                          { color: "#4285F4", delay: 0 },
                                          { color: "#EA4335", delay: 0.12 },
                                          { color: "#FBBC04", delay: 0.24 },
                                          { color: "#34A853", delay: 0.36 },
                                        ].map((dot, idx) => (
                                          <motion.span
                                            key={idx}
                                            className="h-2 w-2 rounded-full"
                                            style={{ backgroundColor: dot.color }}
                                            animate={{
                                              y: [0, -4, 0],
                                              opacity: [0.45, 1, 0.45],
                                            }}
                                            transition={{
                                              duration: 0.6,
                                              repeat: Infinity,
                                              delay: dot.delay,
                                              ease: "easeInOut",
                                            }}
                                          />
                                        ))}
                                      </div>

                                    </motion.div>
                                  ) : (
                                    <motion.div
                                      key="generated-answer"
                                      initial={{ opacity: 0, scale: 0.97, y: 4 }}
                                      animate={{ opacity: 1, scale: 1, y: 0 }}
                                      transition={{
                                        duration: 0.28,
                                        ease: [0.22, 1, 0.36, 1],
                                      }}
                                      className="rounded-2xl rounded-tl-sm border-2 border-black bg-white shadow-[4px_4px_0_0_#111] overflow-hidden"
                                    >
                                      {/* Top GDGC Accent Bar */}
                                      <div className="h-1.5 w-full flex" aria-hidden="true">
                                        <div className="flex-1 bg-[#4285F4]" />
                                        <div className="flex-1 bg-[#EA4335]" />
                                        <div className="flex-1 bg-[#FBBC04]" />
                                        <div className="flex-1 bg-[#34A853]" />
                                      </div>

                                      <div className="px-4 sm:px-5 py-3.5 sm:py-4">
                                        <div className="flex items-center gap-2 mb-1.5">
                                          <span className="h-2 w-2 rounded-full bg-[#34A853]" />
                                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                            GDGC DYPCOE Team
                                          </span>
                                        </div>

                                        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 font-medium">
                                          {words
                                            .slice(0, visibleWords)
                                            .map((word, wIdx) => (
                                              <motion.span
                                                key={wIdx}
                                                initial={
                                                  shouldReduceMotion
                                                    ? false
                                                    : {
                                                      opacity: 0,
                                                      y: 3,
                                                      filter: "blur(3px)",
                                                    }
                                                }
                                                animate={{
                                                  opacity: 1,
                                                  y: 0,
                                                  filter: "blur(0px)",
                                                }}
                                                transition={{
                                                  duration: 0.2,
                                                  ease: "easeOut",
                                                }}
                                                className="inline-block mr-[0.28em]"
                                              >
                                                {word}
                                              </motion.span>
                                            ))}
                                          {responseStage === "streaming" && (
                                            <motion.span
                                              aria-hidden="true"
                                              animate={{ opacity: [1, 0.2, 1] }}
                                              transition={{
                                                duration: 0.6,
                                                repeat: Infinity,
                                              }}
                                              className="inline-block align-middle ml-0.5 h-3.5 w-1.5 rounded-full bg-[#4285F4]"
                                            />
                                          )}
                                        </p>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border-2 border-black bg-white p-8 text-center shadow-[4px_4px_0_0_#111]"
                >
                  <p className="text-base font-bold text-black">
                    No matching questions found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Try another keyword or reach out to us directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="mt-4 inline-flex items-center rounded-full border-2 border-black bg-[#FBBC04] px-4 py-2 text-xs font-bold text-black shadow-[2px_2px_0_0_#111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition cursor-pointer"
                  >
                    Reset search
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Reach Out Banner matching website yellow/black style */}
            <div className="mt-2 flex flex-wrap items-center gap-2 self-start rounded-full border-2 border-black bg-white px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 shadow-[3px_3px_0_0_#111]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FBBC04] border border-black" />
              <span>Reach out to us at:</span>
              <a
                href="mailto:dsc.dypcoe@gmail.com"
                className="font-bold text-[#4285F4] hover:underline"
              >
                dsc.dypcoe@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
