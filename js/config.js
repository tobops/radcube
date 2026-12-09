/*
 * RADCUBE SITE CONFIG
 * --------------------------------------------------------------
 * Everything you are likely to swap out lives in this one file:
 * image paths, social links, retail accounts and events.
 * Edit the values, save, redeploy. No other file needs to change.
 */
window.RADCUBE_CONFIG = {
  /* IMAGES: drop real files into /assets and update the paths here.
     Any format works (.png, .jpg, .webp, .svg). */
  images: {
    hero: "assets/hero_image.png",               // full-width hero photo. Wide (16:9 or 3:2) works best
    heroFallback: "assets/hero-placeholder.svg", // shown only if the hero file is missing
    product: "assets/radcube-bottle-cropped.png", // "The radler" section, centered. Transparent PNG, trimmed close to the bottle (original: RadCube_bottle_png.png)
    blend: "assets/blend.png",                   // "How it's made" background. Wide, glass on the left, plain wall on the right
    social: [                                    // social grid. Square, 6 images
      "assets/social-1.png",
      "assets/social-2.png",
      "assets/social-3.png",
      "assets/social-4.png",
      "assets/social-5.png",
      "assets/social-6.png"
    ]
  },

  /* SOCIAL: placeholder URLs, replace with the real profiles. */
  social: {
    handle: "@radcube",
    instagram: "https://www.instagram.com/radcube",
    tiktok: "https://www.tiktok.com/@radcube"
  },

  /* WHERE TO FIND US: placeholder names, replace with real accounts.
     An even number (6 or 8) fills the two-column list neatly. */
  accounts: [
    { name: "Marigold Market",        type: "Grocery",     area: "Berkeley, Northside" },
    { name: "Fogline Taproom",        type: "Bar",         area: "Berkeley, Downtown" },
    { name: "Bayline Bottle Co.",     type: "Bottle shop", area: "Berkeley, Elmwood" },
    { name: "The Citrus Room",        type: "Restaurant",  area: "Berkeley, Southside" },
    { name: "Sunbeam Provisions",     type: "Deli",        area: "Berkeley, Gourmet Ghetto" },
    { name: "Northside Pizza Garden", type: "Restaurant",  area: "Berkeley, Northside" },
    { name: "Harbor Light Grocery",   type: "Grocery",     area: "Emeryville" },
    { name: "Tidewater Beer Hall",    type: "Bar",         area: "Oakland, Temescal" }
  ],

  /* EVENTS: dates in YYYY-MM-DD format. The weekday is filled in automatically,
     events are sorted by date, and the next upcoming one appears in the top bar. */
  events: [
    { date: "2027-04-17", title: "Golden Hour Tasting",  venue: "Fogline Taproom (patio)", area: "Berkeley", time: "6:30 – 8:30 PM" },
    { date: "2027-05-15", title: "Golden Hour Tasting",  venue: "Marigold Market rooftop", area: "Berkeley", time: "6:45 – 8:45 PM" },
    { date: "2027-06-19", title: "Solstice Golden Hour", venue: "Tidewater Beer Hall",     area: "Oakland",  time: "7:00 – 9:00 PM" }
  ]
};
