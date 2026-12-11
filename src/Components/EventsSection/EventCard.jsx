import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
} from "@/shadcn/ui/hover-card.jsx";
import gdgBadge from "@/assets/EventsSectionAssets/gdgBadge.svg";
import {
    Calendar,
    Clock,
    MapPin,
    Users,
    Play,
} from "lucide-react";

const GOOGLE_COLORS = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

/* ---------------------------------------------------------------- */
/*  Compact details panel rendered inside the HoverCard side card   */
/* ---------------------------------------------------------------- */

function EventHoverDetails({ event }) {
    return (
        <div className="w-80 rounded-2xl border-2 border-black bg-white shadow-[6px_6px_0_0_#111] p-5 text-left">
            <div className="flex gap-1.5 mb-3" aria-hidden="true">
                {GOOGLE_COLORS.map((color) => (
                    <div
                        key={color}
                        className="h-1.5 w-8 rounded-full"
                        style={{ backgroundColor: color }}
                    />
                ))}
            </div>

            <span
                className="px-2 py-0.5 rounded-md border border-black text-xs font-bold text-black bg-white shadow-[1px_1px_0_0_#111]"
            >
                {event.category}
            </span>
            <h3 className="text-lg font-bold text-black leading-tight mt-2 mb-1">
                {event.title}
            </h3>
            <p className="text-sm font-medium text-slate-600 line-clamp-2 mb-4">
                {event.shortDesc}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-4">
                <DetailItem
                    icon={<Calendar className="h-4 w-4" />}
                    label="Date"
                    value={event.date}
                />
                <DetailItem
                    icon={<Clock className="h-4 w-4" />}
                    label="Time"
                    value={event.time}
                />
                <DetailItem
                    icon={<MapPin className="h-4 w-4" />}
                    label="Location"
                    value={event.location}
                />
                <DetailItem
                    icon={<Users className="h-4 w-4" />}
                    label="Organizer"
                    value={event.organizer}
                />
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
                {event.tags.map((tag) => (
                    <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full border-2 border-black bg-slate-100 text-[10px] font-bold text-black shadow-[1px_1px_0_0_#111]"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-[#4285F4]">
                <Play className="h-3 w-3" />
                View Details
            </div>
        </div>
    );
}

function DetailItem({ icon, label, value }) {
    return (
        <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
                {icon}
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                    {label}
                </span>
            </div>
            <span className="text-xs font-medium text-black">{value}</span>
        </div>
    );
}

/* ---------------------------------------------------------------- */
/*  Event card                                                      */
/* ---------------------------------------------------------------- */

export default function EventCard({ event, onViewDetails }) {
    return (
        <HoverCard openDelay={150} closeDelay={150}>
            {/* The card itself is the trigger. Hover opens the side panel;
                click still opens the full details modal (kept for mobile/touch). */}
            <HoverCardTrigger asChild={false}>
                <article
                    onClick={onViewDetails}
                    className="group relative rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_0_#111] transition-all duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-none cursor-pointer"
                >
                    <div className={`h-4 w-full rounded-t-2xl ${event.accent}`} />
                    <div className="relative px-5 pb-5 pt-4">
                        <div
                            className="flex h-[175px] w-[175px] items-center justify-center rounded-xl border-2 border-black bg-slate-100 overflow-hidden"
                        >
                            <img
                                src={event.image}
                                alt={event.title}
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="mt-4 space-y-2">
                            <div className="flex items-center gap-2">
                                <span
                                    className="px-2 py-0.5 rounded-md border border-black text-xs font-bold text-black bg-white shadow-[1px_1px_0_0_#111]"
                                >
                                    {event.category}
                                </span>
                                <span className="text-xs font-medium text-slate-500">
                                    • {event.date}
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-black leading-tight">
                                {event.title}
                            </h3>
                            <p className="text-sm font-medium text-slate-600 line-clamp-2">
                                {event.shortDesc}
                            </p>
                        </div>
                        {/* GDGC badge — positioned above the footer so it never covers text data */}
                        {/* <img
                            src={gdgBadge}
                            alt="GDG badge"
                            className="absolute bottom-18 right-4 h-14 w-14 rounded-md pointer-events-none"
                        /> */}
                    </div>
                    <footer className="px-5 pt-3 pb-4 flex items-center justify-between border-t-2 border-black/40 cursor-pointer">
                        <span className="text-xs font-bold text-[#4285F4] flex items-center gap-1 cursor-pointer">
                            <Calendar className="h-3 w-3" /> View Details
                        </span>
                        <Play className="h-5 w-5 text-[#4285F4]" />
                    </footer>
                </article>
            </HoverCardTrigger>

            {/* Side panel with event details — appears on hover to the right of the card */}
            <HoverCardContent
                side="right"
                align="start"
                sideOffset={12}
                className="z-50"
            >
                <EventHoverDetails event={event} />
            </HoverCardContent>
        </HoverCard>
    );
}
