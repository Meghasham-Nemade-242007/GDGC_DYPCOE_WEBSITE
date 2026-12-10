import React from "react";
import { ExternalLink, Globe } from "lucide-react";

const GDG_COMMUNITY_URL =
  "https://gdg.community.dev/gdg-on-campus-dy-patil-college-of-engineering-pune-india/";

export default function JoinCommunityBanner() {
  return (
    <section
      aria-label="Join our community"
      className="w-full bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0_0_#111]">
          {/* Google 4-color top accent strip */}
          <div className="flex h-2 w-full" aria-hidden="true">
            <div className="flex-1 bg-[#4285F4]" />
            <div className="flex-1 bg-[#EA4335]" />
            <div className="flex-1 bg-[#FBBC04]" />
            <div className="flex-1 bg-[#34A853]" />
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
            {/* Left Side: Heading & Decorative Icons */}
            <div className="flex flex-col">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.08] text-black">
                Join our
                <br />
                community
              </h2>

              <div className="mt-5 flex items-center gap-3" aria-hidden="true">
                {/* Arrow matching WhoWeAre */}
                <svg
                  className="h-7 w-7 sm:h-8 sm:w-8 text-black shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                >
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Three GDGC Circles */}
                <div className="flex items-center gap-1.5">
                  <span className="h-6 w-6 sm:h-7 sm:w-7 rounded-full border-2 border-black bg-[#4285F4]" />
                  <span className="h-6 w-6 sm:h-7 sm:w-7 rounded-full border-2 border-black bg-[#EA4335]" />
                  <span className="h-6 w-6 sm:h-7 sm:w-7 rounded-full border-2 border-black bg-[#FBBC04]" />
                </div>

                {/* Globe Icon */}
                <Globe
                  className="h-8 w-8 sm:h-9 sm:w-9 text-black shrink-0"
                  strokeWidth={1.5}
                />
              </div>
            </div>

            {/* Right Side: Description & CTA Button */}
            <div className="max-w-md flex flex-col items-start">
              <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-600">
                Get notified about new events and become a member on the
                official GDG community platform.
              </p>

              <a
                href={GDG_COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-black bg-linear-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm sm:text-base font-bold text-white shadow-[3px_3px_0_0_#111] transition-all duration-150 hover:from-sky-600 hover:to-blue-700 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0_0_#111]"
              >
                <span>Become a member</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
