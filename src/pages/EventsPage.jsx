import React, { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/shadcn/ui/button.jsx";
import leftBracket from "@/assets/EventsSectionAssets/leftBracket.svg";
import rightBracket from "@/assets/EventsSectionAssets/rightBracket.svg";
import wheel from "@/assets/EventsSectionAssets/wheel.svg";
import EventCard from "@/Components/EventsSection/EventCard";
import EventPopup from "@/Components/EventPopup/EventPopup";
import { tabData } from "@/data/events/index";
import CloudElem1 from "@/assets/Cloud_Elem_1.svg";
import CloudElem2 from "@/assets/Cloud_Elem_2.svg";
import KiteElem1 from "@/assets/Kite_Element_1.svg";
import KiteElem2 from "@/assets/Kite_Element_2.svg";
import LearnIcon from "@/assets/learn.svg";
import PlanetsImage from "@/assets/Planets_Image.svg";
import EventTicket from "@/assets/EventTicket.svg";
import EventSpeaker from "@/assets/EventSpeaker.svg";
import EventBadge from "@/assets/EventBadge.svg";
import EventSideLeft from "@/assets/EventSideLeft.svg";
import EventSideRight from "@/assets/EventSideRight.svg";
import "@/Components/EventsSection/events.css";

/* ---------------------------------------------------------------- */
/*  Event data                                                      */
/* ---------------------------------------------------------------- */

const tabs = [
    { key: "upcoming", label: "Upcoming" },
    { key: "ongoing", label: "Ongoing" },
    { key: "past", label: "Past Events" },
];

/* ---------------------------------------------------------------- */
/*  Page                                                            */
/* ---------------------------------------------------------------- */

export default function EventsPage() {
    const [activeTab, setActiveTab] = useState("past");
    const [selectedEvent, setSelectedEvent] = useState(null);

    const events = tabData[activeTab];

    const openEvent = (event) => {
        setSelectedEvent(event);
    };

    const closeModal = () => {
        setSelectedEvent(null);
    };

    return (
        <div className="min-h-screen bg-white relative overflow-hidden">
            {/* Side SVG decorations — left and right edges of the page */}
            <div className="fixed left-0 top-0 h-full w-32 z-0 select-none pointer-events-none">
                <img
                    src={EventSideLeft}
                    alt="Left side decoration"
                    className="h-full w-full opacity-60"
                />
            </div>
            <div className="fixed right-0 top-0 h-full w-32 z-0 select-none pointer-events-none">
                <img
                    src={EventSideRight}
                    alt="Right side decoration"
                    className="h-full w-full opacity-60"
                />
            </div>

            {/* Page header — matches Events / FAQ section header on the main page */}
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                {/* Page header title with decorative SVG stickers in the background */}
                <div className="relative w-full max-w-4xl mx-auto mb-10 sm:mb-14">
                    {/* Background stickers — fill empty space around the title */}
                    <div className="absolute -top-10 -left-10 sm:-top-16 sm:-left-16 md:-top-20 md:-left-20 z-0 select-none pointer-events-none">
                        <img
                            src={CloudElem1}
                            alt="Decorative cloud"
                            className="h-20 w-20 sm:h-24 sm:w-24 md:h-32 md:w-32 opacity-60 animate-pulse"
                        />
                    </div>
                    <div className="absolute -top-10 -right-10 sm:-top-16 sm:-right-16 md:-top-20 md:-right-20 z-0 select-none pointer-events-none">
                        <img
                            src={CloudElem2}
                            alt="Decorative cloud"
                            className="h-20 w-20 sm:h-24 sm:w-24 md:h-32 md:w-32 opacity-60 animate-pulse delay-700"
                        />
                    </div>
                    <div className="absolute bottom-10 -left-10 sm:bottom-16 sm:-left-16 md:bottom-20 md:-left-20 z-0 select-none pointer-events-none">
                        <img
                            src={KiteElem1}
                            alt="Decorative kite"
                            className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 opacity-50"
                        />
                    </div>
                    <div className="absolute bottom-10 -right-10 sm:bottom-16 sm:-right-16 md:bottom-20 md:-right-20 z-0 select-none pointer-events-none">
                        <img
                            src={KiteElem2}
                            alt="Decorative kite"
                            className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 opacity-50"
                        />
                    </div>
                    <div className="absolute top-1/2 -left-14 sm:-left-20 md:-left-24 z-0 select-none pointer-events-none transform -translate-y-1/2">
                        <img
                            src={LearnIcon}
                            alt="Decorative learn"
                            className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 opacity-40 rotate-12"
                        />
                    </div>
                    <div className="absolute top-1/2 -right-14 sm:-right-20 md:-right-24 z-0 select-none pointer-events-none transform translate-y-1/2">
                        <img
                            src={PlanetsImage}
                            alt="Decorative planets"
                            className="h-20 w-20 sm:h-24 sm:w-24 md:h-32 md:w-32 opacity-40 -rotate-12"
                        />
                    </div>

                    {/* Title row */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="relative z-10 flex justify-between items-center"
                    >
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
                                Events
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
                    </motion.div>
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

                {/* Events grid with decorative SVG stickers */}
                <div className="relative w-full max-w-4xl mx-auto">
                    {/* Grid corner stickers */}
                    <div className="absolute -top-12 -left-12 sm:-top-16 sm:-left-16 z-0 select-none pointer-events-none">
                        <img
                            src={EventTicket}
                            alt="Event ticket sticker"
                            className="h-24 w-24 sm:h-32 sm:w-32 opacity-50 rotate-[-15deg]"
                        />
                    </div>
                    <div className="absolute -top-12 -right-12 sm:-top-16 sm:-right-16 z-0 select-none pointer-events-none">
                        <img
                            src={EventBadge}
                            alt="Event badge sticker"
                            className="h-24 w-24 sm:h-32 sm:w-32 opacity-50 rotate-15"
                        />
                    </div>
                    <div className="absolute bottom-12 -left-12 sm:bottom-16 sm:-left-16 z-0 select-none pointer-events-none">
                        <img
                            src={EventSpeaker}
                            alt="Event speaker sticker"
                            className="h-24 w-24 sm:h-32 sm:w-32 opacity-50"
                        />
                    </div>
                    <div className="absolute bottom-12 -right-12 sm:bottom-16 sm:-right-16 z-0 select-none pointer-events-none">
                        <img
                            src={EventTicket}
                            alt="Event ticket sticker"
                            className="h-20 w-20 sm:h-24 sm:w-24 opacity-40 rotate-10"
                        />
                    </div>

                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                        {events.length > 0 ? (
                            events.map((event, idx) => (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                                    className="col-span-1"
                                >
                                    <EventCard
                                        event={event}
                                        onViewDetails={() => openEvent(event)}
                                    />
                                </motion.div>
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
                </div>

                {/* Join CTA with decorative SVG stickers */}
                <div className="relative mt-16 sm:mt-20 flex items-center justify-center gap-3">
                    <div className="absolute -top-8 -left-8 z-0 select-none pointer-events-none">
                        <img
                            src={EventBadge}
                            alt="Badge decoration"
                            className="h-12 w-12 opacity-40 animate-pulse"
                        />
                    </div>
                    <div className="absolute -top-8 -right-8 z-0 select-none pointer-events-none">
                        <img
                            src={EventSpeaker}
                            alt="Speaker decoration"
                            className="h-12 w-12 opacity-40 animate-pulse delay-500"
                        />
                    </div>
                    <p className="relative z-10 text-sm font-medium text-slate-500 whitespace-nowrap">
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
