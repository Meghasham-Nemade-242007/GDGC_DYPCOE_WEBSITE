import React, { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/shadcn/ui/button.jsx";
import {
    Calendar,
    Play,
} from "lucide-react";
import leftBracket from "@/assets/EventsSectionAssets/leftBracket.svg";
import rightBracket from "@/assets/EventsSectionAssets/rightBracket.svg";
import wheel from "@/assets/EventsSectionAssets/wheel.svg";
import event1 from "@/assets/EventsSectionAssets/event1.jpeg";
import event2 from "@/assets/EventsSectionAssets/event2.jpeg";
import event3 from "@/assets/EventsSectionAssets/event3.jpeg";
import gdgBadge from "@/assets/EventsSectionAssets/gdgBadge.svg";
import EventPopup from "@/Components/EventPopup/EventPopup";
import "@/Components/EventsSection/events.css";

/* ---------------------------------------------------------------- */
/*  Mock event data                                                 */
/* ---------------------------------------------------------------- */

const upcomingEvents = [
    {
        id: "tech-winter-break-2025",
        title: "Tech Winter Break 2025",
        date: "15 Dec 2025",
        time: "10:00 AM – 04:00 PM",
        location: "DYPCOE Main Auditorium, Pune",
        category: "Workshop",
        image: event1,
        accent: "bg-[#FBBC04]",
        shortDesc:
            "A full-day hands-on workshop exploring modern web technologies, Google developer tools, and interactive UI building.",
        description:
            "Tech Winter Break is a flagship GDGC event where students come together to learn, build, and ship real-world projects. Spend the day with domain leads and industry speakers going deep into web development, AI/ML, and cloud technologies through hands-on codelabs and breakout sessions. Whether you're a beginner or an experienced builder, there's something for everyone.",
        organizer: "GDGC DYPCOE Team",
        tags: ["Web Development", "AI/ML", "Cloud", "Beginner Friendly"],
        images: [event1, event2, event3],
        imageCaptions: [
            "Opening keynote by GDGC leads",
            "Hands-on codelab session in progress",
            "Project showcase and closing ceremony",
        ],
    },
    {
        id: "build-with-ai-2026",
        title: "Build With AI",
        date: "20 Jan 2026",
        time: "09:30 AM – 03:00 PM",
        location: "Computer Science Block, DYPCOE",
        category: "Hackathon",
        image: event2,
        accent: "bg-[#4285F4]",
        shortDesc:
            "An AI-focused hackathon where teams build intelligent prototypes using Google AI and Gemini APIs.",
        description:
            "Build With AI is our annual AI hackathon. Teams of up to four compete to build the most innovative AI-powered prototype in 24 hours. We provide access to Gemini APIs, Cloud credits, and mentorship from Google Developer Experts. Prizes, swags, and certificates await the winners.",
        organizer: "GDGC DYPCOE × AIML Team",
        tags: ["AI/ML", "Hackathon", "Gemini", "Advanced"],
        images: [event2, event1, event3],
        imageCaptions: [
            "Kickoff and team formation",
            "Mid-hack mentor roundtable",
            "Final demo day presentations",
        ],
    },
    {
        id: "cloud-study-jam",
        title: "Cloud Study Jam",
        date: "5 Feb 2026",
        time: "11:00 AM – 02:00 PM",
        location: "Lab 4, IT Department, DYPCOE",
        category: "Study Jam",
        image: event3,
        accent: "bg-[#34A853]",
        shortDesc:
            "A guided study jam on Google Cloud fundamentals — compute, storage, and deployment for students.",
        description:
            "Learn the fundamentals of Google Cloud Platform in this hands-on study jam. We cover compute instances, Cloud Storage, IAM, and deploying your first web app to Cloud Run. Bring your laptop and a Google account — we'll handle the rest. Qwiklabs access is provided free to all attendees.",
        organizer: "GDGC DYPCOE Cloud Team",
        tags: ["Cloud Computing", "Study Jam", "Beginner Friendly", "GCP"],
        images: [event3, event2, event1],
        imageCaptions: [
            "Instructor walking through GCP console",
            "Students deploying their first service",
            "Qwiklabs completion badges",
        ],
    },
];

const ongoingEvents = [
    {
        id: "gdg-leadership-summit",
        title: "GDG Leadership Summit",
        date: "10 Dec 2025",
        time: "09:00 AM – 05:00 PM",
        location: "Hyatt Regency, Pune",
        category: "Conference",
        image: event1,
        accent: "bg-[#EA4335]",
        shortDesc:
            "A one-day summit for GDG leads and organizers across Maharashtra to share best practices and plan 2026 initiatives.",
        description:
            "The GDG Leadership Summit brings together chapter leads, co-organizers, and domain heads from across the region. Sessions include community growth strategies, event planning, Google program updates, and a panel discussion with Google Developer Experts. Lunch and networking are included.",
        organizer: "GDG Pune Regional Council",
        tags: ["Conference", "Leadership", "Networking", "Organizers"],
        images: [event1, event3, event2],
        imageCaptions: [
            "Welcome address by regional lead",
            "Panel discussion with Google experts",
            "Group photo of all attendees",
        ],
    },
];

const pastEvents = [
    {
        id: "io-extended-2025",
        title: "Google I/O Extended 2025",
        date: "18 May 2025",
        time: "09:00 AM – 04:00 PM",
        location: "DYPCOE Seminar Hall, Pune",
        category: "Watch Party",
        image: event2,
        accent: "bg-[#4285F4]",
        shortDesc:
            "Local watch party for Google I/O 2025 with keynote streaming, discussions, and a codelab afterward.",
        description:
            "We hosted a local Google I/O Extended watch party where students streamed the keynote live, followed by breakout discussions on the announcements and an afternoon codelab on the newest Android and Web APIs launched at I/O.",
        organizer: "GDGC DYPCOE",
        tags: ["Google I/O", "Watch Party", "Community"],
        images: [event2, event3, event1],
        imageCaptions: [
            "Keynote live stream on the big screen",
            "Post-keynote discussion circle",
            "Afternoon codelab with mentors",
        ],
    },
    {
        id: "women-techmakers",
        title: "Women Techmakers Summit",
        date: "8 Mar 2025",
        time: "10:00 AM – 03:00 PM",
        location: "DYPCOE Main Auditorium, Pune",
        category: "Summit",
        image: event3,
        accent: "bg-[#EA4335]",
        shortDesc:
            "Celebrating International Women's Day with talks, panels, and a networking lunch for women in tech.",
        description:
            "Our Women Techmakers Summit featured inspiring talks from women leaders in tech, a panel on breaking into the industry, and a hands-on UI/UX workshop. The event concluded with a networking lunch and a pledge wall for gender inclusion in technology.",
        organizer: "WTM Pune × GDGC DYPCOE",
        tags: ["WTM", "Summit", "Networking", "UI/UX"],
        images: [event3, event1, event2],
        imageCaptions: [
            "Keynote speaker on stage",
            "Panel discussion with industry leaders",
            "Networking lunch and pledge wall",
        ],
    },
];

const tabs = [
    { key: "upcoming", label: "Upcoming" },
    { key: "ongoing", label: "Ongoing" },
    { key: "past", label: "Past Events" },
];

const tabData = {
    upcoming: upcomingEvents,
    ongoing: ongoingEvents,
    past: pastEvents,
};

/* ---------------------------------------------------------------- */
/*  Event card                                                      */
/* ---------------------------------------------------------------- */

function EventCard({ event, onViewDetails }) {
    return (
        <article
            className="group relative rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_0_#111] transition-all duration-150 hover:translate-x-1 hover:translate-y-1 hover:shadow-none cursor-pointer"
            onClick={onViewDetails}
        >
            <div className={`h-4 w-full rounded-t-2xl ${event.accent}`} />
            <div className="relative px-5 pb-5 pt-4">
                <div className="flex h-40 items-center justify-center rounded-xl border-2 border-black bg-slate-100 overflow-hidden">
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
                <img
                    src={gdgBadge}
                    alt="GDG badge"
                    className="absolute bottom-18 right-4 h-14 w-14 rounded-md pointer-events-none"
                />
            </div>
            <footer className="px-5 pt-3 pb-4 flex items-center justify-between border-t-2 border-black/40 cursor-pointer">
                <span className="text-xs font-bold text-[#4285F4] flex items-center gap-1 cursor-pointer">
                    <Calendar className="h-3 w-3" /> View Details
                </span>
                <Play className="h-5 w-5 text-[#4285F4]" />
            </footer>
        </article>
    );
}

/* ---------------------------------------------------------------- */
/*  Page                                                            */
/* ---------------------------------------------------------------- */

export default function EventsPage() {
    const [activeTab, setActiveTab] = useState("upcoming");
    const [selectedEvent, setSelectedEvent] = useState(null);

    const events = tabData[activeTab];

    const openEvent = (event) => {
        setSelectedEvent(event);
    };

    const closeModal = () => {
        setSelectedEvent(null);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Page header — matches Events / FAQ section header on the main page */}
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="flex justify-between items-center w-full max-w-4xl mx-auto mb-10 sm:mb-14">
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
                        <h1 className="font-fredericka text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-black tracking-tight whitespace-nowrap">
                            Events Page
                        </h1>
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

                {/* Tab navigation — cursor:pointer on all tabs */}
                <div className="flex justify-center w-full max-w-4xl mx-auto mb-12">
                    <div className="inline-flex items-center rounded-xl border-2 border-black bg-white shadow-[3px_3px_0_0_#111] px-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setActiveTab(tab.key)}
                                className={`px-6 py-3 text-sm font-bold rounded-lg transition-all duration-200 cursor-pointer ${
                                    activeTab === tab.key
                                        ? "bg-black text-white shadow-[1px_1px_0_0_#111]"
                                        : "text-black hover:bg-slate-100"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Events grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                    {events.length > 0 ? (
                        events.map((event) => (
                            <EventCard
                                key={event.id}
                                event={event}
                                onViewDetails={() => openEvent(event)}
                            />
                        ))
                    ) : (
                        <div
                            className="col-span-3 rounded-2xl border-2 border-black bg-white p-12 text-center shadow-[4px_4px_0_0_#111]"
                        >
                            <p className="text-lg font-bold text-slate-600">
                                No events found in this category.
                            </p>
                        </div>
                    )}
                </div>

                {/* Join CTA — text and register button on the same line */}
                <div className="mt-16 sm:mt-20 flex items-center justify-center gap-3">
                    <p className="text-sm font-medium text-slate-500 whitespace-nowrap">
                        Want to join an upcoming event?
                    </p>
                    <Link
                        to="/event-registration"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-linear-to-r from-emerald-300 to-green-400 px-5 py-2.5 text-sm font-bold text-black shadow-[3px_3px_0_0_#111] hover:from-emerald-400 hover:to-green-500 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0_0_#111] transition-all duration-150 cursor-pointer"
                    >
                        Register Now →
                    </Link>
                </div>
            </div>

            <EventPopup
                event={selectedEvent}
                onClose={closeModal}
                showGallery={activeTab !== "upcoming"}
                tab={activeTab}
            />
        </div>
    );
}
