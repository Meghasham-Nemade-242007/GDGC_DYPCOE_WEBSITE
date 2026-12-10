import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import leftImg from "/gdg_left_half.png";
import rightImg from "/gdg_right_half.png";
import "./SplashScreen.css";

const TITLE_WORDS = ["Google", "Developer", "Groups"];

// Phases: "gather" -> "open1" -> "close" -> "open2"
export default function SplashScreen({ onRevealStart, onFinish }) {
    const shouldReduceMotion = useReducedMotion();
    const [phase, setPhase] = useState(shouldReduceMotion ? "open1" : "gather");
    const [reducedExiting, setReducedExiting] = useState(false);

    const onRevealStartRef = useRef(onRevealStart);
    const onFinishRef = useRef(onFinish);

    useEffect(() => {
        onRevealStartRef.current = onRevealStart;
        onFinishRef.current = onFinish;
    });

    useEffect(() => {
        if (shouldReduceMotion) {
            onRevealStartRef.current?.();
            const exitTimer = setTimeout(() => setReducedExiting(true), 1200);
            const finishTimer = setTimeout(() => onFinishRef.current?.(), 1650);
            return () => {
                clearTimeout(exitTimer);
                clearTimeout(finishTimer);
            };
        }

        // 1. Gather (0ms -> 850ms): Brackets come together at the center
        // 2. First Open (850ms -> 3350ms): Brackets open & reveal GDG DYPCOE text
        const open1Timer = setTimeout(() => {
            setPhase("open1");
        }, 850);

        // 3. Close (3350ms -> 4250ms): Brackets close the text back between them
        const closeTimer = setTimeout(() => {
            setPhase("close");
        }, 3350);

        // 4. Second Open (4250ms -> 5350ms): Brackets open apart, gradually fade out, and reveal homepage smoothly
        const open2Timer = setTimeout(() => {
            setPhase("open2");
            onRevealStartRef.current?.();
        }, 4250);

        const finishTimer = setTimeout(() => {
            onFinishRef.current?.();
        }, 5350);

        return () => {
            clearTimeout(open1Timer);
            clearTimeout(closeTimer);
            clearTimeout(open2Timer);
            clearTimeout(finishTimer);
        };
    }, [shouldReduceMotion]);

    const isTextOpen = phase === "open1";
    const isClosing = phase === "close";
    const isDissolving = phase === "open2";

    // Reduced-motion simplified fallback
    if (shouldReduceMotion) {
        return (
            <motion.div
                className="fixed inset-0 z-[100] bg-white flex items-center justify-center overflow-hidden px-4 select-none"
                initial={{ opacity: 1 }}
                animate={{ opacity: reducedExiting ? 0 : 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
            >
                <div className="flex items-center justify-center max-w-full">
                    <img
                        src={leftImg}
                        alt="GDG left bracket"
                        className="w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 object-contain shrink-0"
                    />
                    <div className="px-4 sm:px-8 text-center">
                        <h1 className="splash-google-font text-xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-[#5f6368]">
                            Google Developer Groups
                        </h1>
                        <p className="splash-google-font mt-1.5 text-xs sm:text-base md:text-lg font-medium text-[#5f6368]">
                            <span className="text-[#1a73e8] font-semibold">On Campus</span> • D. Y. Patil College Of Engineering - Pune
                        </p>
                    </div>
                    <img
                        src={rightImg}
                        alt="GDG right bracket"
                        className="w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 object-contain shrink-0"
                    />
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            className="fixed inset-0 z-[100] bg-white flex items-center justify-center overflow-hidden px-3 sm:px-6 pointer-events-none select-none"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: isDissolving ? 0 : 1 }}
            transition={{
                duration: 0.95,
                delay: isDissolving ? 0.15 : 0,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {/* Subtle ambient GDGC glow */}
            <motion.div
                className="splash-ambient-glow"
                animate={{ opacity: isDissolving || isClosing ? 0 : 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            />

            {/* Lockup Row: <  [Text]  > */}
            <div className="relative z-10 flex items-center justify-center max-w-full">
                {/* Left Bracket (<) */}
                <motion.img
                    src={leftImg}
                    alt="GDG left bracket"
                    draggable={false}
                    className="w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 xl:w-32 xl:h-32 object-contain shrink-0 drop-shadow-sm"
                    initial={{ x: -120, opacity: 0, scale: 0.78, rotate: -10 }}
                    animate={
                        isDissolving
                            ? {
                                  x: "-16vw",
                                  opacity: 0,
                                  scale: 1.08,
                                  rotate: 0,
                              }
                            : {
                                  x: isTextOpen ? 0 : 4,
                                  opacity: 1,
                                  scale: isTextOpen ? 1 : 1.06,
                                  rotate: 0,
                              }
                    }
                    transition={
                        isDissolving
                            ? {
                                  x: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                                  scale: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                                  opacity: { duration: 0.75, ease: "easeOut" },
                              }
                            : {
                                  duration: isTextOpen ? 0.85 : isClosing ? 0.68 : 0.75,
                                  ease: isClosing ? [0.65, 0, 0.35, 1] : [0.22, 1, 0.36, 1],
                              }
                    }
                />

                {/* Expanding & Closing Center Track */}
                <div
                    className={`splash-reveal-track ${isTextOpen ? "is-expanded" : ""} ${
                        isClosing ? "is-closing" : ""
                    }`}
                >
                    <div className="splash-reveal-inner flex items-center justify-center">
                        <div className="shrink-0 w-max max-w-[calc(100vw-7.5rem)] sm:max-w-none px-3 sm:px-6 md:px-8 lg:px-11 xl:px-12 py-2 flex flex-col items-center justify-center text-center">
                            {/* Line 1: Google Developer Groups */}
                            <h1 className="splash-google-font flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-1.5 sm:gap-x-2.5 md:gap-x-3 text-[1.2rem] sm:text-3xl md:text-4xl lg:text-5xl xl:text-[3.35rem] font-medium tracking-[-0.02em] leading-tight text-[#5f6368]">
                                {TITLE_WORDS.map((word, idx) => (
                                    <motion.span
                                        key={word}
                                        className={`inline-block ${isTextOpen ? "splash-text-shimmer" : ""}`}
                                        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                                        animate={
                                            isTextOpen
                                                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                                                : { opacity: 0, y: isClosing ? -10 : 24, filter: "blur(6px)" }
                                        }
                                        transition={{
                                            duration: isTextOpen ? 0.62 : 0.32,
                                            delay: isTextOpen ? 0.16 + idx * 0.11 : 0,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    >
                                        {word}
                                    </motion.span>
                                ))}
                            </h1>

                            {/* Line 2: On Campus • D. Y. Patil College Of Engineering - Pune */}
                            <div className="splash-google-font mt-1.5 sm:mt-2 md:mt-2.5 flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-1.5 sm:gap-x-2 text-[0.72rem] sm:text-sm md:text-[1.05rem] lg:text-[1.25rem] xl:text-[1.4rem] font-medium leading-snug tracking-[-0.01em]">
                                <motion.span
                                    className="text-[#1a73e8] font-semibold whitespace-nowrap"
                                    initial={{ opacity: 0, y: 12, scale: 0.92 }}
                                    animate={
                                        isTextOpen
                                            ? { opacity: 1, y: 0, scale: 1 }
                                            : { opacity: 0, y: isClosing ? -6 : 12, scale: 0.92 }
                                    }
                                    transition={{
                                        duration: isTextOpen ? 0.52 : 0.28,
                                        delay: isTextOpen ? 0.48 : 0,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    On Campus
                                </motion.span>

                                <motion.span
                                    className="text-[#5f6368] font-bold"
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={isTextOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                                    transition={{
                                        duration: isTextOpen ? 0.35 : 0.2,
                                        delay: isTextOpen ? 0.58 : 0,
                                        ease: isTextOpen ? "backOut" : "easeOut",
                                    }}
                                >
                                    •
                                </motion.span>

                                <motion.span
                                    className="text-[#5f6368] sm:whitespace-nowrap"
                                    initial={{ opacity: 0, x: -12, filter: "blur(6px)" }}
                                    animate={
                                        isTextOpen
                                            ? { opacity: 1, x: 0, filter: "blur(0px)" }
                                            : { opacity: 0, x: isClosing ? 0 : -12, filter: "blur(6px)" }
                                    }
                                    transition={{
                                        duration: isTextOpen ? 0.6 : 0.28,
                                        delay: isTextOpen ? 0.62 : 0,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    D. Y. Patil College Of Engineering - Pune
                                </motion.span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Bracket (>) */}
                <motion.img
                    src={rightImg}
                    alt="GDG right bracket"
                    draggable={false}
                    className="w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 xl:w-32 xl:h-32 object-contain shrink-0 drop-shadow-sm"
                    initial={{ x: 120, opacity: 0, scale: 0.78, rotate: 10 }}
                    animate={
                        isDissolving
                            ? {
                                  x: "16vw",
                                  opacity: 0,
                                  scale: 1.08,
                                  rotate: 0,
                              }
                            : {
                                  x: isTextOpen ? 0 : -4,
                                  opacity: 1,
                                  scale: isTextOpen ? 1 : 1.06,
                                  rotate: 0,
                              }
                    }
                    transition={
                        isDissolving
                            ? {
                                  x: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                                  scale: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                                  opacity: { duration: 0.75, ease: "easeOut" },
                              }
                            : {
                                  duration: isTextOpen ? 0.85 : isClosing ? 0.68 : 0.75,
                                  ease: isClosing ? [0.65, 0, 0.35, 1] : [0.22, 1, 0.36, 1],
                              }
                    }
                />
            </div>
        </motion.div>
    );
}
