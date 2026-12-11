import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getNonTechDomainById, getTechDomainById } from "@/data/domains";

const SITE_URL = "https://www.gdgcdypcoe.tech";
const DEFAULT_IMAGE = `${SITE_URL}/2.jpeg`;

const STATIC_ROUTE_META = {
    "/": {
        title: "GDG on Campus DYPCOE | Google Developer Groups — DYPCOE Pune",
        description:
            "Official website of Google Developer Groups on Campus (GDGC) at D. Y. Patil College of Engineering, Pune. Explore our tech & non-tech teams, events, and community.",
        robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    "/events": {
        title: "Events & Workshops | GDG on Campus DYPCOE",
        description:
            "Discover upcoming, ongoing, and past workshops, hackathons, study jams, and tech speaker sessions hosted by GDG on Campus DYPCOE Pune.",
        robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    "/about": {
        title: "About Us | GDG on Campus DYPCOE",
        description:
            "Learn about Google Developer Groups on Campus at D. Y. Patil College of Engineering, Pune — our mission, peer-led technical growth, and student community.",
        robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    "/contact": {
        title: "Contact Us | GDG on Campus DYPCOE",
        description:
            "Get in touch with the GDG on Campus DYPCOE Pune organizers and team for collaborations, sponsorships, speaker sessions, or general queries.",
        robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    "/event-registration": {
        title: "Event Registration | GDG on Campus DYPCOE",
        description: "Register for upcoming GDG on Campus DYPCOE events and workshops.",
        robots: "noindex, follow",
    },
};

function upsertMeta(attrName, attrValue, content) {
    let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
    }
    el.setAttribute("content", content);
}

function upsertCanonical(href) {
    let el = document.querySelector('link[rel="canonical"]');
    if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", "canonical");
        document.head.appendChild(el);
    }
    el.setAttribute("href", href);
}

function resolveRouteMeta(pathname) {
    if (STATIC_ROUTE_META[pathname]) {
        return {
            ...STATIC_ROUTE_META[pathname],
            canonicalPath: pathname,
        };
    }

    if (pathname.startsWith("/teams/tech/")) {
        const param = pathname.replace("/teams/tech/", "");
        const domain = getTechDomainById(param);
        if (domain) {
            return {
                title: `${domain.name} | Tech Domain — GDG on Campus DYPCOE`,
                description: domain.description,
                robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
                canonicalPath: `/teams/tech/${domain.id}`,
            };
        }
    }

    if (pathname.startsWith("/teams/nonTech/")) {
        const param = pathname.replace("/teams/nonTech/", "");
        const domain = getNonTechDomainById(param);
        if (domain) {
            return {
                title: `${domain.name} | Non-Tech Domain — GDG on Campus DYPCOE`,
                description: domain.description,
                robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
                canonicalPath: `/teams/nonTech/${domain.id}`,
            };
        }
    }

    return {
        ...STATIC_ROUTE_META["/"],
        canonicalPath: "/",
    };
}

export default function RouteSeo() {
    const { pathname } = useLocation();

    useEffect(() => {
        const { title, description, robots, canonicalPath } = resolveRouteMeta(pathname);
        const canonicalUrl = `${SITE_URL}${canonicalPath}`;

        document.title = title;
        upsertCanonical(canonicalUrl);

        upsertMeta("name", "description", description);
        upsertMeta("name", "robots", robots);

        upsertMeta("property", "og:title", title);
        upsertMeta("property", "og:description", description);
        upsertMeta("property", "og:url", canonicalUrl);
        upsertMeta("property", "og:image", DEFAULT_IMAGE);

        upsertMeta("name", "twitter:title", title);
        upsertMeta("name", "twitter:description", description);
        upsertMeta("name", "twitter:url", canonicalUrl);
        upsertMeta("name", "twitter:image", DEFAULT_IMAGE);
    }, [pathname]);

    return null;
}
