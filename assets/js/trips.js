/* Every trip we've planned or taken. Newest first is not required: the home
   page sorts them. Each trip lives in trips/<slug>/ with its own data.js.
   status: "planning" | "booked" | "done" */
window.TRIPS = [
  {
    slug: "japan-2027",
    title: "Japan",
    glyph: "日本",
    country: "Japan",
    cities: ["Tokyo", "Kyoto", "Osaka"],
    start: "2027-01-08T17:20:00+05:30",
    end: "2027-01-16T17:55:00+05:30",
    nights: 7,
    status: "booked",
    provider: { name: "MakeMyTrip", logo: "assets/img/brands/mmt-logo.svg" },
    accent: "#FF5D5D",
    cover: "trips/japan-2027/img/hero.jpg",
    tagline: "Temples, neon & bullet trains in the depths of winter."
  }
];
