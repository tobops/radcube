/*
 * RAD SITE CONFIG
 * --------------------------------------------------------------
 * Everything you are likely to swap out lives in this one file:
 * image paths, social links, retail accounts and events.
 * Edit the values, save, redeploy. No other file needs to change.
 */
window.RAD_CONFIG = {
  /* IMAGES: drop the generated files into /images with exactly these names.
     Until a file exists, its slot shows a brand-color placeholder with the
     expected path. Sizes and prompts for every image: IMAGES_NEEDED.md. */
  images: {
    hero: "images/hero-can-hand.webp",     // hero, beside the headline. Transparent cutout, 900×1599
    product: "images/can-ice.jpg",         // "The radler" section, centered. 3:4, 1200×1600
    made: "images/can-cutout.jpg",         // "How it is made", beside the steps. 3:4, 1200×1600
    social: [                              // social grid. 1:1, 720×720 each, 6 images
      "images/social-1.jpg",
      "images/social-2.jpg",
      "images/social-3.jpg",
      "images/social-4.jpg",
      "images/social-5.jpg",
      "images/social-6.jpg"
    ]
  },

  /* SOCIAL: the @handle shown on the page and the profile links. */
  social: {
    handle: "@RAD",
    instagram: "https://www.instagram.com/rad",
    tiktok: "https://www.tiktok.com/@rad"
  },

  /* WHERE TO FIND US: an even number fills the two-column list neatly. */
  accounts: [
    { name: "Berkeley Bowl",           type: "Grocery",     area: "Berkeley" },
    { name: "Whole Foods Market",      type: "Grocery",     area: "Bay Area" },
    { name: "Sprouts Farmers Market",  type: "Grocery",     area: "Bay Area" },
    { name: "Mollie Stone's",          type: "Grocery",     area: "Bay Area" },
    { name: "BevMo!",                  type: "Bottle shop", area: "California" },
    { name: "Total Wine & More",       type: "Bottle shop", area: "California" },
    { name: "Ledger's Liquors",        type: "Bottle shop", area: "Berkeley" },
    { name: "Zeitgeist",               type: "Bar",         area: "San Francisco" },
    { name: "Biergarten",              type: "Beer garden", area: "San Francisco" },
    { name: "Jupiter",                 type: "Beer garden", area: "Berkeley" }
  ],

  /* EVENTS: dates in YYYY-MM-DD format. The weekday is filled in automatically,
     events are sorted by date, and the next upcoming one appears in the top bar. */
  events: [
    { date: "2027-04-17", title: "Golden Hour Tasting",  venue: "Fogline Taproom (patio)", area: "Berkeley", time: "6:30 – 8:30 PM" },
    { date: "2027-05-15", title: "Golden Hour Tasting",  venue: "Marigold Market rooftop", area: "Berkeley", time: "6:45 – 8:45 PM" },
    { date: "2027-06-19", title: "Solstice Golden Hour", venue: "Tidewater Beer Hall",     area: "Oakland",  time: "7:00 – 9:00 PM" }
  ]
};
