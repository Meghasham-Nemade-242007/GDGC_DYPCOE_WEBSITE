// Gallery photos for the About page.
//
// To add a photo:
// 1. Put two web-sized copies in /public/gallery: a large one (about 1600px wide)
//    and a small one ending in "-sm" (about 720px wide). WebP or JPEG both work.
// 2. Add an entry below. `width` and `height` are the large file's pixel size
//    (they stop the page from jumping while photos load).
// 3. `category` creates its own filter button automatically.
//    `caption` is the handwritten label on the polaroid; keep it short.
// 4. Lower GALLERY_PLACEHOLDERS by one for each real photo you add.

export const GALLERY = [
    {
        src: "/gallery/team-auditorium.webp",
        thumb: "/gallery/team-auditorium-sm.webp",
        width: 1600,
        height: 900,
        alt: "The GDGC DYPCOE team posing in front of the auditorium stage, holding up big GDGC letters",
        caption: "The whole crew",
        detail: "Shantai Sabhagruha, DYPCOE Akurdi",
        category: "Team moments",
    },
    {
        src: "/gallery/team-steps.webp",
        thumb: "/gallery/team-steps-sm.webp",
        width: 1428,
        height: 1071,
        alt: "The core team in matching black GDGC hoodies, sitting on the campus amphitheatre steps",
        caption: "Core team on the steps",
        detail: "DYPCOE campus",
        category: "Team moments",
    },
    {
        src: "/gallery/team-selfie.webp",
        thumb: "/gallery/team-selfie-sm.webp",
        width: 1600,
        height: 900,
        alt: "Six team members taking a selfie in front of the GDGC notice board",
        caption: "Selfie at the GDGC board",
        detail: "DYPCOE campus",
        category: "Team moments",
    },
];

// How many empty "coming soon" polaroids to show after the real photos.
// Set it to 0 once the gallery has enough photos.
export const GALLERY_PLACEHOLDERS = 3;
