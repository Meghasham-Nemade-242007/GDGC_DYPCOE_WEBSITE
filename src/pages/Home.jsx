import React from "react";
import HeroSection from "@/Components/HeroSection/HeroSectionContainer.jsx";
import WhoWeAre from "@/Components/WhoWeAre/WhoWeAre.jsx";
import EventsSectionContainer from "@/Components/EventsSection/EventsSectionContainer.jsx";
import TeamLanyardSection from "@/Components/TeamSection/TeamLanyardSection.jsx";
import FaqSection from "@/Components/FAQSection/FaqSection.jsx";
import JoinCommunityBanner from "@/Components/Footer/JoinCommunityBanner.jsx";
import { useScrollContext } from "@/context/ScrollContext";

function Home() {
    const { eventsRef } = useScrollContext();

    return (
        <>
            <HeroSection />
            <WhoWeAre />
            <div ref={eventsRef} id="events-section">
                <EventsSectionContainer />
            </div>
            <TeamLanyardSection />
            <FaqSection />
            <JoinCommunityBanner />
        </>
    );
}

export default Home;
