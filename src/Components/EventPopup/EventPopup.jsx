import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    Calendar,
    MapPin,
    Clock,
    Users,
    X,
    Play,
    Linkedin,
    Instagram,
    Facebook,
    Github
} from "lucide-react";
import { Button } from "@/shadcn/ui/button.jsx";
import { Link } from "react-router-dom";
import MorphSlider from "@/Components/Carousel/MorphSlider/MorphSlider";

const GOOGLE_COLORS = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

/* ---------------------------------------------------------------- */
/*  Detail item                                                     */
/* ---------------------------------------------------------------- */

function DetailItem({ icon, label, value }) {
    return (
        <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
                {icon}
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {label}
                </span>
            </div>
            <span className="text-sm font-medium text-black">{value}</span>
        </div>
    );
}

/* ---------------------------------------------------------------- */
/*  Speaker Card                                                    */
/* ---------------------------------------------------------------- */

const SOCIAL_ICONS = {
    linkedin: Linkedin,
    instagram: Instagram,
    twitter: X,
    facebook: Facebook,
    github: Github
};

const SOCIAL_COLORS = {
    linkedin: "#0A66C2",
    instagram: "#E4405F",
    twitter: "#000000",
    facebook: "#1877F2",
    github: "#171515"
};

function SpeakerCard({ name, title, bio, socials = [] }) {
    return (
        <div className="flex-shrink-0 w-full sm:w-[220px] rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_0_#111] p-5 flex flex-col items-center gap-3 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-150 text-center">
            <div className="flex-shrink-0 h-16 w-16 rounded-full border-2 border-black bg-slate-200 flex items-center justify-center overflow-hidden mx-auto">
                <span className="text-sm font-bold text-black">{name.charAt(0)}</span>
            </div>
            <h4 className="text-lg font-bold text-black leading-tight">{name}</h4>
            <p className="text-sm font-medium text-[#4285F4]">{title}</p>
            <p className="text-xs font-medium text-slate-700 leading-relaxed px-2">
                {bio}
            </p>
            <div className="flex justify-center gap-2 mt-2">
                {socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.platform] || Linkedin;
                    return (
                        <a
                            key={social.platform}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-white shadow-[1px_1px_0_0_#111] hover:bg-black hover:text-white transition-colors duration-150"
                            aria-label={social.platform.charAt(0).toUpperCase() + social.platform.slice(1)}
                        >
                            <Icon className="h-4 w-4" style={{ color: SOCIAL_COLORS[social.platform] || "#000" }} />
                        </a>
                    );
                })}
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------- */
/*  Event popup (separate component)                                */
/* ---------------------------------------------------------------- */

export default function EventPopup({
    event,
    onClose,
    showGallery = false,
    tab = "upcoming"
}) {
    if (!event) return null;

    /* Dummy placeholder images for ongoing / past event galleries */
    const dummyImages = [
        "https://placehold.co/600x400/png?text=Event+Image+1",
        "https://placehold.co/600x400/png?text=Event+Image+2",
        "https://placehold.co/600x400/png?text=Event+Image+3",
        "https://placehold.co/600x400/png?text=Event+Image+4",
        "https://placehold.co/600x400/png?text=Event+Image+5"
    ];

    const galleryItems = showGallery
        ? dummyImages.map((img, idx) => ({
              image: img,
              caption: `Event Image ${idx + 1}`
          }))
        : event.images.map((img, idx) => ({
              image: img,
              caption: `Event Image ${idx + 1}`
          }));

    return (
        <AnimatePresence>
            {event && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="relative z-[61] w-full max-w-[99vw] h-[82vh] md:h-[88vh] rounded-2xl border-2 border-black bg-white shadow-[6px_6px_0_0_#111] overflow-hidden flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button
                            type="button"
                            onClick={onClose}
                            className="absolute top-4 right-4 z-[62] flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-white text-black shadow-[2px_2px_0_0_#111] hover:bg-[#FBBC04] transition cursor-pointer"
                            aria-label="Close event details"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        {/* ===== SCROLLABLE CONTENT (image included) ===== */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col gap-0">
                            {/* Hero Image — inside scroll, moves on scroll */}
                            <div className="relative w-full h-[35vh] md:h-[45vh] overflow-hidden shrink-0 mb-6 md:mb-8">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/20" />
                                <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 bg-gradient-to-t from-black/70 to-transparent">
                                    <span
                                        className={`inline-flex items-center gap-1.5 rounded-md border border-black bg-white px-3 py-1 text-xs font-bold text-black shadow-[1px_1px_0_0_#111] ${event.accent.replace(
                                            "bg-",
                                            "text-"
                                        )}`}
                                    >
                                        {event.category}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div className="flex gap-1.5 mb-4" aria-hidden="true">
                                    {GOOGLE_COLORS.map((color) => (
                                        <div
                                            key={color}
                                            className="h-1.5 w-8 rounded-full"
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>

                                <h2 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tight mb-3">
                                    {event.title}
                                </h2>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                                    <DetailItem
                                        icon={<Calendar className="h-5 w-5" />}
                                        label="Date"
                                        value={event.date}
                                    />
                                    <DetailItem
                                        icon={<Clock className="h-5 w-5" />}
                                        label="Time"
                                        value={event.time}
                                    />
                                    <DetailItem
                                        icon={<MapPin className="h-5 w-5" />}
                                        label="Location"
                                        value={event.location}
                                    />
                                    <DetailItem
                                        icon={<Users className="h-5 w-5" />}
                                        label="Organizer"
                                        value={event.organizer}
                                    />
                                </div>

                                {/* Description — single line, not a square block */}
                                <div className="mb-6">
                                    <h4 className="text-base font-bold text-black mb-2 uppercase tracking-wider">
                                        Event Description
                                    </h4>
                                    <p className="text-slate-700 font-medium leading-relaxed whitespace-normal">
                                        {event.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {event.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1.5 rounded-full border-2 border-black bg-slate-100 text-xs font-bold text-black shadow-[1px_1px_0_0_#111]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Speakers / Chief Guests — above gallery */}
                                <div
                                    className="flex-shrink-0 w-full bg-white p-4 md:p-6 border-t-2 border-black"
                                >
                                    <h3 className="text-lg font-bold text-black mb-4">
                                        Speakers & Chief Guests
                                    </h3>
                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <SpeakerCard
                                            name="Rohit Kumar"
                                            title="Web Development Lead"
                                            bio="Full-stack developer and open-source enthusiast building scalable web applications at GDGC DYPCOE."
                                            socials={[
                                                { platform: "linkedin", url: "#" },
                                                { platform: "instagram", url: "#" },
                                                { platform: "github", url: "#" }
                                            ]}
                                        />
                                        <SpeakerCard
                                            name="Sharayu Shelke"
                                            title="GDG Co-Organizer"
                                            bio="Community builder and designer passionate about inclusive tech and student mentorship."
                                            socials={[
                                                { platform: "linkedin", url: "#" },
                                                { platform: "instagram", url: "#" },
                                                { platform: "twitter", url: "#" }
                                            ]}
                                        />
                                        <SpeakerCard
                                            name="Viraj Patil"
                                            title="GDG Co-Organizer"
                                            bio="AI/ML researcher and hackathon enthusiast focused on building intelligent prototypes."
                                            socials={[
                                                { platform: "linkedin", url: "#" },
                                                { platform: "github", url: "#" },
                                                { platform: "twitter", url: "#" }
                                            ]}
                                        />
                                    </div>
                                </div>

                                {/* Image gallery — full width below speakers */}
                                {showGallery && (
                                    <div
                                        className="flex-shrink-0 w-full bg-white p-4 md:p-6 h-[340px] md:h-[420px] border-t-2 border-black"
                                    >
                                        <h3 className="text-lg font-bold text-black mb-3">
                                            Event Gallery
                                        </h3>
                                        <MorphSlider
                                            items={galleryItems}
                                            transition="melt"
                                            duration={1.2}
                                            intensity={0.55}
                                            scale={2.4}
                                            aberration={0.35}
                                            drift={0.4}
                                            autoplay={true}
                                            autoplayDelay={4}
                                            loop={true}
                                            radius={12}
                                            overlayColor="#000000"
                                            showCaptions={false}
                                            showControls={true}
                                            showIndicators={true}
                                            className="w-full h-full"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* ===== STUCK ACTION BUTTONS — BOTTOM (ALWAYS VISIBLE) ===== */}
                        <div className="shrink-0 border-t-2 border-black/40 bg-white p-6 md:p-8">
                            <div className="flex gap-3 flex-col sm:flex-row">
                                {tab !== "past" && (
                                    <Button
                                        asChild
                                        className="w-full sm:w-1/2 rounded-full bg-linear-to-r from-emerald-300 to-green-400 px-6 py-3 text-base font-semibold text-black shadow-[3px_3px_0_0_#111] hover:from-emerald-400 hover:to-green-500 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0_0_#111] cursor-pointer"
                                    >
                                        <Link
                                            to="/event-registration"
                                            className="inline-flex items-center gap-1.5 cursor-pointer"
                                        >
                                            Register Now <Play className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                )}
                                <Button
                                    asChild
                                    variant="neutral"
                                    className={`w-full sm:w-${tab !== "past" ? "1/2" : "1"} rounded-full px-6 py-3 text-base font-semibold cursor-pointer`}
                                >
                                    <Link to="/about" className="cursor-pointer">
                                        Learn More
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
