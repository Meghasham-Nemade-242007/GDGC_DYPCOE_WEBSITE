import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY, GALLERY_PLACEHOLDERS } from "@/data/gallery";
import "./Gallery.css";

const ALL = "All";

// Each polaroid gets its own tilt, so the wall looks hand-pinned.
const ANGLES = [-6, 4, -3, 6, -5, 3, -2, 5];

// Tape colours, cycling through the Google palette.
const TAPES = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

export default function Gallery({ items = GALLERY, placeholders = GALLERY_PLACEHOLDERS }) {
    const reduceMotion = useReducedMotion();
    const categories = useMemo(
        () => [ALL, ...new Set(items.map((item) => item.category))],
        [items]
    );
    const [filter, setFilter] = useState(ALL);
    const [openIndex, setOpenIndex] = useState(null);

    const visible = useMemo(
        () => (filter === ALL ? items : items.filter((item) => item.category === filter)),
        [filter, items]
    );
    const emptySlots = filter === ALL ? placeholders : 0;

    return (
        <div>
            {/* Filters */}
            {categories.length > 2 && (
                <div role="group" aria-label="Filter photos" className="mb-8 flex flex-wrap justify-center gap-2.5 sm:mb-10">
                    {categories.map((category) => {
                        const active = category === filter;
                        const count = category === ALL ? items.length : items.filter((i) => i.category === category).length;
                        return (
                            <button
                                key={category}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setFilter(category)}
                                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-black px-4 py-1.5 text-sm font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] focus-visible:ring-offset-2 ${active
                                    ? "translate-x-[2px] translate-y-[2px] bg-black text-white shadow-none"
                                    : "bg-white text-black shadow-[2px_2px_0_0_#111] hover:bg-slate-100"
                                    }`}
                            >
                                {category}
                                <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-slate-100"}`}>{count}</span>
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Polaroid wall */}
            <ul className="mx-auto flex max-w-5xl flex-wrap items-start justify-center gap-x-4 gap-y-10 px-1 pt-4 sm:gap-x-10 sm:gap-y-14">
                <AnimatePresence mode="popLayout" initial={false}>
                    {visible.map((item, i) => (
                        <Polaroid key={item.src} index={i} reduceMotion={reduceMotion}>
                            <button
                                type="button"
                                onClick={() => setOpenIndex(i)}
                                aria-label={`Open photo: ${item.caption}`}
                                className="group block w-full cursor-zoom-in text-left focus-visible:outline-none"
                            >
                                <div className="relative overflow-hidden border-2 border-black bg-slate-100">
                                    <img
                                        src={item.thumb ?? item.src}
                                        alt={item.alt}
                                        width={item.width}
                                        height={item.height}
                                        loading={i < 3 ? "eager" : "lazy"}
                                        decoding="async"
                                        draggable={false}
                                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span aria-hidden="true" className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-white opacity-0 shadow-[2px_2px_0_0_#111] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                                        <Maximize2 className="h-3.5 w-3.5" />
                                    </span>
                                </div>
                                <p className="polaroid-hand line-clamp-2 px-1 pb-2 pt-2 text-center text-base font-bold leading-tight text-black sm:pb-3 sm:pt-3 sm:text-2xl">
                                    {item.caption}
                                </p>
                            </button>
                        </Polaroid>
                    ))}
                    {Array.from({ length: emptySlots }, (_, i) => (
                        <Polaroid key={`placeholder-${i}`} index={visible.length + i} reduceMotion={reduceMotion} placeholder>
                            <div aria-hidden="true">
                                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-black/40 bg-slate-50">
                                    <span
                                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black text-white shadow-[2px_2px_0_0_#111] sm:h-12 sm:w-12"
                                        style={{ background: TAPES[(visible.length + i) % TAPES.length] }}
                                    >
                                        <Camera className="h-5 w-5" />
                                    </span>
                                    <span className="hidden text-xs font-semibold text-slate-500 sm:block">Photo coming soon</span>
                                </div>
                                <p className="polaroid-hand px-1 pb-2 pt-2 text-center text-lg font-bold leading-tight text-slate-400 sm:pb-3 sm:pt-3 sm:text-2xl">
                                    coming soon…
                                </p>
                            </div>
                        </Polaroid>
                    ))}
                </AnimatePresence>
            </ul>
            {emptySlots > 0 && <p className="sr-only">More photos are coming soon.</p>}

            <Lightbox
                items={visible}
                index={openIndex}
                onIndexChange={setOpenIndex}
                onClose={() => setOpenIndex(null)}
            />
        </div>
    );
}

/** One polaroid on the wall: a white frame with a strip of tape, dropped in at a tilt. Straightens and lifts on hover. */
function Polaroid({ index, reduceMotion, placeholder = false, children }) {
    const angle = ANGLES[index % ANGLES.length];
    const tape = TAPES[index % TAPES.length];
    return (
        <motion.li
            layout={!reduceMotion}
            initial={reduceMotion ? false : { opacity: 0, y: -70, rotate: angle * 3, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, rotate: angle, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
            whileHover={placeholder ? { rotate: angle / 2 } : { rotate: 0, scale: 1.06, y: -8, zIndex: 10 }}
            transition={{ type: "spring", stiffness: 170, damping: 15, delay: reduceMotion ? 0 : (index % 6) * 0.09 }}
            className={`relative w-[calc(50%-0.5rem)] bg-white p-2 shadow-[4px_4px_0_0_#111] ring-2 ring-black transition-shadow duration-200 sm:w-64 sm:p-3 lg:w-72 ${placeholder ? "opacity-90" : "hover:shadow-[10px_10px_0_0_#111] focus-within:ring-[#4285F4]"} ${index % 2 ? "sm:mt-8" : ""}`}
        >
            <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 border border-black/30 opacity-80 sm:w-20"
                style={{ background: tape, rotate: `${index % 2 ? 4 : -5}deg` }}
            />
            {children}
        </motion.li>
    );
}

/** Full-size photo viewer using the native <dialog> (focus trap, Esc and focus return for free). */
function Lightbox({ items, index, onIndexChange, onClose }) {
    const dialogRef = useRef(null);
    const touchX = useRef(null);
    const open = index !== null && items[index];
    const item = open ? items[index] : null;

    const go = useCallback(
        (step) => onIndexChange((current) => (current + step + items.length) % items.length),
        [items.length, onIndexChange]
    );

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            dialog.showModal();
            document.body.style.overflow = "hidden";
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    useEffect(() => () => { document.body.style.overflow = ""; }, []);

    const handleKey = (event) => {
        if (items.length < 2) return;
        if (event.key === "ArrowRight") { event.preventDefault(); go(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); }
    };

    return (
        <dialog
            ref={dialogRef}
            aria-label={item ? `Photo: ${item.caption}` : "Photo viewer"}
            onClose={() => { document.body.style.overflow = ""; onClose(); }}
            onKeyDown={handleKey}
            onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current.close(); }}
            className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
        >
            {item && (
                <figure
                    className="relative mx-auto flex w-[min(92vw,1100px)] flex-col rounded-2xl border-2 border-black bg-white p-2 shadow-[6px_6px_0_0_#FBBC04] sm:p-3"
                    onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
                    onTouchEnd={(e) => {
                        if (touchX.current === null || items.length < 2) return;
                        const dx = e.changedTouches[0].clientX - touchX.current;
                        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
                        touchX.current = null;
                    }}
                >
                    <img
                        key={item.src}
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        className="max-h-[72vh] w-full rounded-xl bg-slate-100 object-contain"
                    />
                    <figcaption className="flex items-center justify-between gap-3 px-1 pt-3">
                        <div className="min-w-0">
                            <p className="truncate text-base font-extrabold text-black sm:text-lg">{item.caption}</p>
                            {item.detail && <p className="truncate text-xs text-slate-600 sm:text-sm">{item.detail}</p>}
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                            {items.length > 1 && (
                                <>
                                    <span className="mr-1 text-xs font-bold text-slate-600" aria-live="polite">
                                        {index + 1} / {items.length}
                                    </span>
                                    <LightboxButton label="Previous photo" onClick={() => go(-1)}><ChevronLeft className="h-5 w-5" /></LightboxButton>
                                    <LightboxButton label="Next photo" onClick={() => go(1)}><ChevronRight className="h-5 w-5" /></LightboxButton>
                                </>
                            )}
                        </div>
                    </figcaption>
                    <button
                        type="button"
                        aria-label="Close photo"
                        onClick={() => dialogRef.current?.close()}
                        className="absolute -right-3 -top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-black bg-[#EA4335] text-white shadow-[2px_2px_0_0_#111] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </figure>
            )}
        </dialog>
    );
}

function LightboxButton({ label, onClick, children }) {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0_0_#111] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#4285F4] hover:text-white hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] focus-visible:ring-offset-2"
        >
            {children}
        </button>
    );
}

