/* ==========================================================================
   JAPAN · JAN 2027: all of this trip's content lives in this one file.
   To add or change something, edit the objects below; the page re-renders
   from this data. Booking references (PNRs, e-tickets, booking IDs) are NOT
   here on purpose: they live in the encrypted vault (see README).
   Times are local time of the place they happen in.
   ========================================================================== */

window.TRIP = {
  slug: "japan-2027",
  title: "Japan",
  glyph: "日本",
  accent: "#FF5D5D",             // this trip's highlight colour in the shared theme
  subtitle: "The Best of Japan",
  countdownLabel: "until AI 356 takes off from Mumbai",
  heroImg: "hero",
  heroCredit: "Yasaka Pagoda, Kyoto",
  routeModes: ["plane", "train", "train", "plane"],
  regions: [
    { id: "all", label: "All" },
    { id: "tokyo", label: "Tokyo" },
    { id: "fuji", label: "Mt. Fuji" },
    { id: "kyoto", label: "Kyoto" },
    { id: "osaka", label: "Osaka & Kobe" }
  ],
  packageName: "7N/8D · Standard · The Best of Japan – Express Holiday",
  bookedVia: "MakeMyTrip",
  provider: {                    // anything marked booked: true shows this provider's badge
    name: "MakeMyTrip",
    logo: "../../assets/img/brands/mmt-logo.svg",
    icon: "../../assets/img/brands/mmt-icon.svg",
    includes: ["3 flights", "3 hotels", "4 activities", "On-ground support", "ACKO travel insurance"]
  },
  bookedOn: "Mon, 21 Dec 2026",
  travellers: ["Siddhant", "Samiksha"],
  departure: "2027-01-08T17:20:00+05:30",   // AI 356 leaves Mumbai
  homecoming: "2027-01-16T17:55:00+05:30",  // AI 355 lands in Mumbai
  route: [
    { code: "BOM", city: "Mumbai", note: "8 Jan", home: true },
    { code: "TYO", city: "Tokyo", local: "東京", nights: 3 },
    { code: "KYO", city: "Kyoto", local: "京都", nights: 2 },
    { code: "OSA", city: "Osaka", local: "大阪", nights: 2 },
    { code: "BOM", city: "Mumbai", note: "16 Jan", home: true }
  ],
  stats: [
    { n: "7N / 8D", label: "nights & days" },
    { n: "3", label: "cities" },
    { n: "3", label: "flights" },
    { n: "3", label: "hotels" },
    { n: "4", label: "experiences" }
  ],

  cities: [
    {
      id: "tokyo", name: "Tokyo", local: "東京", nights: 3, dates: "9 – 12 Jan", img: "shibuya", day: 1,
      text: "A city of 37 million that somehow feels calm. Neon canyons and quiet shrine lanes, the world's busiest crossing and tiny eight-seat bars. Our base is Higashi-Nihombashi in old Edo's merchant quarter, one subway line away from Haneda, Asakusa and the Skytree. Plus a day trip to the foot of Mount Fuji."
    },
    {
      id: "kyoto", name: "Kyoto", local: "京都", nights: 2, dates: "12 – 14 Jan", img: "kiyomizu", day: 4,
      text: "Japan's capital for over a thousand years, with around 1,600 temples, 400 shrines, wooden machiya townhouses and the lantern-lit lanes of Gion. In January the crowds thin, the air is crisp, and if we're lucky we might catch the temples dusted with snow."
    },
    {
      id: "osaka", name: "Osaka", local: "大阪", nights: 2, dates: "14 – 16 Jan", img: "dotonbori", day: 6,
      text: "Japan's kitchen, loud, warm and proudly unpretentious. Locals call the spirit kuidaore, \"eat until you drop\": takoyaki, okonomiyaki and kushikatsu under the neon of Dōtonbori, then the great castle of the man who unified Japan."
    }
  ],

  /* ---------------------------------------------------------------- FLIGHTS */
  flights: [
    {
      id: "AI356", airline: "Air India", no: "AI 356", cls: "Economy", day: 0,
      from: { code: "BOM", city: "Mumbai", airport: "Chhatrapati Shivaji Maharaj Intl.", terminal: "T2", time: "17:20", date: "Fri, 08 Jan" },
      to:   { code: "HND", city: "Tokyo Haneda", airport: "Haneda Airport", terminal: "T3", time: "04:55", date: "Sat, 09 Jan" },
      duration: "8h 05m", overnight: true,
      baggage: "Cabin 7 kg · Check-in 23 kg (1 pc) each",
      img: "bom",
      note: "Overnight flight: departs Fri 08 Jan, lands Sat 09 Jan.",
      support: "airindia"
    },
    {
      id: "NH412", airline: "All Nippon Airways", no: "NH 412", cls: "Economy", day: 8,
      from: { code: "UKB", city: "Kobe", airport: "Kobe Airport", terminal: "T1", time: "07:05", date: "Sat, 16 Jan" },
      to:   { code: "HND", city: "Tokyo Haneda", airport: "Haneda Airport", terminal: "T2", time: "08:15", date: "Sat, 16 Jan" },
      duration: "1h 10m",
      baggage: "Cabin 7 kg (1 pc) · Check-in 23 kg (1 pc) each",
      img: "kobe-airport",
      note: "Domestic hop. Arrives at Terminal 2; the Mumbai flight leaves from Terminal 3.",
      support: "ana"
    },
    {
      id: "AI355", airline: "Air India", no: "AI 355", cls: "Economy", day: 8,
      from: { code: "HND", city: "Tokyo Haneda", airport: "Haneda Airport", terminal: "T3", time: "10:50", date: "Sat, 16 Jan" },
      to:   { code: "BOM", city: "Mumbai", airport: "Chhatrapati Shivaji Maharaj Intl.", terminal: "T2", time: "17:55", date: "Sat, 16 Jan" },
      duration: "10h 35m",
      baggage: "Cabin 7 kg · Check-in 23 kg (1 pc) each",
      img: "haneda",
      note: "2h 35m connection at Haneda after the Kobe flight.",
      support: "airindia"
    }
  ],
  flightRules: [
    "Web check-in is mandatory for every flight; seats are not assigned yet.",
    "Reach the airport at least 3 hours before international and 2 hours before domestic departures.",
    "Carry passports valid for 6 months from the return date (i.e. until at least 16 Jul 2027) and your Japan visas.",
    "The name on each ticket must match the passport exactly."
  ],

  /* ----------------------------------------------------------------- HOTELS */
  hotels: [
    {
      id: "tokyo", city: "Tokyo", local: "東京", name: "APA Hotel Higashi Nihombashi Ekimae", stars: 3, nights: 3,
      img: "nihonbashi",
      checkIn:  { time: "15:00", date: "Sat, 09 Jan 2027" },
      checkOut: { time: "10:00", date: "Tue, 12 Jan 2027" },
      room: "Double Room · Non-Smoking", guests: "2 Adults",
      meals: "Breakfast",
      inclusions: ["Express check-in", "Breakfast", "Free Wi-Fi"],
      address: "3-12-14 Higashinihonbashi, Chuo-ku, Tokyo 103-0004",
      access: "1 min walk from Higashi-nihombashi Station (Toei Asakusa Line), Exit B4. The same line runs straight to Haneda Airport, Asakusa and the Skytree.",
      phone: "+81 3-5643-7551", email: "ahhiniek@apa.co.jp", vendor: "Agoda",
      maps: "https://www.google.com/maps/search/?api=1&query=APA+Hotel+Higashi-Nihombashi-Ekimae+Tokyo",
      about: "A compact, modern APA business hotel right on top of a subway station: small rooms (it's Tokyo!) but spotless, with a big breakfast buffet. Nihombashi was the starting point of all of Edo's great highways; nearby Ningyocho still has old-Tokyo shops selling rice crackers and taiyaki."
    },
    {
      id: "kyoto", city: "Kyoto", local: "京都", name: "Kyoto Universal Hotel Karasuma", stars: 3, nights: 2,
      img: "kyoto-station",
      checkIn:  { time: "16:00", date: "Tue, 12 Jan 2027" },
      checkOut: { time: "10:00", date: "Thu, 14 Jan 2027" },
      room: "Twin Room · Smoking", guests: "2 Adults",
      meals: "Half board: breakfast + lunch or dinner",
      inclusions: ["Free Wi-Fi", "Half board"],
      address: "Karasuma-dori, Minami-ku, Kyoto (about 800 m south of Kyoto Station)",
      access: "About 230 m from Kujo Station (Karasuma Subway Line), one stop from Kyoto Station, or a ~10 min walk south of Kyoto Station.",
      phone: "+81 75-661-6000", email: "unikyotokarasuma@gmail.com", vendor: "Expedia",
      maps: "https://www.google.com/maps/search/?api=1&query=Kyoto+Universal+Hotel+Karasuma",
      flag: "The booking says SMOKING twin room. Email the hotel to request a non-smoking room.",
      about: "A simple, well-placed hotel just south of Kyoto Station, which is handy because the Shinkansen drops us there and the trains to Fushimi Inari, Arashiyama and Osaka all leave from it. Half board means one dinner (or lunch) a day is already taken care of."
    },
    {
      id: "osaka", city: "Osaka", local: "大阪", name: "Ibis budget Osaka Umeda", stars: 3, nights: 2,
      img: "umeda",
      checkIn:  { time: "15:00", date: "Thu, 14 Jan 2027" },
      checkOut: { time: "11:00", date: "Sat, 16 Jan 2027" },
      room: "Standard Room · Double bed · Non-smoking", guests: "2 Adults",
      meals: "Breakfast",
      inclusions: ["Special Event Rate · Bed & Breakfast"],
      address: "3-25 Banzaicho, Kita-ku, Osaka 530-0028",
      access: "~4 min walk from Nakazakicho Station (Tanimachi Line), ~9 min to Umeda / Osaka Station.",
      phone: "+81 6-6365-5151", email: "hb5x1-re@accor.com", vendor: "Ibis budget Osaka Umeda",
      maps: "https://www.google.com/maps/search/?api=1&query=ibis+budget+Osaka+Umeda",
      about: "A no-frills Accor hotel on the edge of Nakazakicho, one of Osaka's most charming neighbourhoods: narrow lanes of pre-war wooden houses turned into cafés, vintage shops and tiny galleries. Umeda's skyscrapers are a short walk away."
    }
  ],
  hotelFinePrint: "Every hotel voucher mentions a mandatory Gala Dinner charge on Christmas and New Year's Eve. That doesn't apply to our dates.",

  /* ------------------------------------------------------------ EXPERIENCES */
  experiences: [
    {
      id: "disney", name: "Tokyo Disneyland", local: "東京ディズニーランド", day: 2, date: "Sun, 10 Jan 2027", city: "Tokyo",
      img: "disneyland", plan: "Disneyland Ticket Only · 2 Adults",
      includes: ["Disneyland ticket"], excludes: ["Anything not mentioned in the inclusions"],
      redeem: ["Show either a printed or a mobile voucher.", "Valid only on the date (and time) printed on the voucher."],
      about: "Opened in 1983 as the first Disney park outside the United States, Tokyo Disneyland is famous for being immaculately run and for its guests' love of costume. Seven themed lands surround Cinderella Castle, and the glass-roofed World Bazaar keeps the entrance cosy in winter. Don't miss the flavoured popcorn carts (curry, soy-sauce butter, caramel) and the illuminated evening parade.",
      access: "JR Keiyo Line from Tokyo Station to Maihama (~15 min), then a 5 min walk. The Keiyo platforms are a long underground walk inside Tokyo Station, so allow 10–15 min.",
      tips: [
        "Be at the gates 30–45 min before opening. Hours for 10 Jan are published closer to the date on the official calendar.",
        "Install the Tokyo Disney Resort app for Standby Passes, paid Premier Access and mobile food ordering.",
        "Sunday of a 3-day holiday weekend means it will be busy. Prioritise headline rides early.",
        "Evenings in January drop to ~2–4 °C; bring gloves, a warm layer and a power bank."
      ],
      link: "https://www.tokyodisneyresort.jp/en/tdl/"
    },
    {
      id: "skytree", name: "Tokyo Skytree · Tembo Deck (350 m)", local: "東京スカイツリー", day: 3, date: "Mon, 11 Jan 2027", city: "Tokyo",
      img: "skytree", plan: "Tokyo Skytree (350 m) · 2 Adults",
      includes: ["Tokyo Skytree entry tickets (Tembo Deck, 350 m)"], excludes: ["Anything not mentioned in the inclusions"],
      redeem: ["Show either a printed or a mobile voucher.", "Valid only on the date (and time) printed on the voucher."],
      about: "At 634 m, the Skytree is the tallest tower in the world. Its silhouette borrows from Japanese craft, with the gentle curve of a sword blade and the sori of temple roofs. Its earthquake-proof core copies the central pillar of ancient five-storey pagodas. The Tembo Deck wraps 360° in floor-to-ceiling glass; on a clear winter day Mount Fuji floats on the south-western horizon.",
      access: "Toei Asakusa Line straight from our hotel's station (Higashi-nihombashi) to Oshiage (Skytree), ~10 min, no changes.",
      tips: [
        "Our plan: up around 19:30 after the Fuji day trip, for the full night view (last entry 21:00, closes 22:00).",
        "If Fuji is clouded out and we stay in Tokyo, come at 15:30 instead and stay for the sunset (~16:45).",
        "Our booking shows only a date, no time slot. Check the voucher when it arrives; if it has a time, ask MakeMyTrip to move it to the evening.",
        "The 340 floor has a glass-floor panel. Look down 340 m if you dare.",
        "Tokyo Solamachi, the mall at the base, is great for souvenirs and a warm dinner."
      ],
      link: "https://www.tokyo-skytree.jp/en/"
    },
    {
      id: "shinkansen", name: "Bullet Train · Tokyo → Kyoto", local: "新幹線", day: 4, date: "Tue, 12 Jan 2027", city: "Tokyo → Kyoto",
      img: "shinkansen", plan: "One-way bullet train · Tokyo Station → Kyoto Station · Time slot 12:00 PM – 02:00 PM · 2 Adults",
      includes: ["Bullet train ticket"], excludes: ["Anything not mentioned in the inclusions"],
      redeem: ["Show either a printed or a mobile voucher.", "Valid only on the date and time slot printed on the voucher."],
      about: "The Tōkaidō Shinkansen opened in 1964, days before the Tokyo Olympics, as the world's first high-speed railway. Today's N700S trains glide at up to 285 km/h and the average delay is measured in seconds. The fastest Nozomi services reach Kyoto in about 2 hours 15 minutes.",
      access: "Shinkansen gates are inside Tokyo Station (Yaesu side). Check the voucher for where to collect the actual tickets and arrive 45 min early.",
      tips: [
        "Sit on the right-hand side (seat E in a 3+2 row) for Mount Fuji, about 40–50 min after leaving Tokyo.",
        "Buy an ekiben (station bento) at Ekibenya Matsuri inside Tokyo Station. Eating on board is completely normal.",
        "Suitcases over 160 cm in total (L+W+H) need an oversized-luggage seat reservation. Check our bags, or send them ahead from the Tokyo hotel by takkyubin luggage forwarding.",
        "Kyoto hotel check-in is 16:00; it's ~10 min walk from Kyoto Station."
      ],
      link: "https://global.jr-central.co.jp/en/"
    },
    {
      id: "castle", name: "Osaka Castle", local: "大阪城", day: 7, date: "Fri, 15 Jan 2027", city: "Osaka",
      img: "osaka-castle", plan: "Osaka Castle · 2 Adults",
      includes: ["Osaka Castle ticket"], excludes: ["Transfers"],
      redeem: ["Show either a printed or a mobile voucher.", "Valid only on the date printed on the voucher."],
      about: "Toyotomi Hideyoshi began this castle in 1583 as the seat of the man who unified Japan; it fell in the legendary Siege of Osaka in 1615. Today's main tower (tenshukaku), with its gold-leaf tigers and shachihoko fish, houses a museum of Hideyoshi's life, with a rooftop-height observation deck on the 8th floor. The moats and colossal stone walls, some single stones weighing over 100 tonnes, are original Edo-period work.",
      access: "From Nakazakicho (by our hotel) take the Tanimachi Line to Tanimachi 4-chome (~8 min) and walk ~15 min through the park. Transfers are not included.",
      tips: [
        "Main tower is open roughly 9:00–17:00 (last entry 16:30). Check osakacastle.net for the day.",
        "Walk the outer moat and the Nishinomaru Garden for the classic postcard view.",
        "The plum grove (Bairin) east of the tower can begin flowering in mid-January.",
        "Wear comfortable shoes. The park is huge and the tower is 8 floors of stairs and lifts."
      ],
      link: "https://www.osakacastle.net/english/"
    }
  ],

  /* ------------------------------------------------------------------- DAYS */
  /* type: flight | train | hotel | ticket | walk | food | note | alert
     booked: true marks things confirmed in the MakeMyTrip booking.
     book: { name, how, link?, optional? } marks things we still have to reserve
     ourselves; once we have, add booked: "us" and it shows as booked by us. */
  days: [
    {
      n: 0, date: "2027-01-08", label: "Fri, 08 Jan", city: "Mumbai → Tokyo", glyph: "出発", glyphNote: "shuppatsu · departure",
      title: "Ittekimasu! We're off", img: "bom",
      summary: "The adventure begins with an overnight Air India flight from Mumbai to Tokyo, landing at Haneda just before sunrise.",
      events: [
        { time: "14:20", type: "note", text: "Reach Mumbai Airport, Terminal 2 (3 hrs before departure). Passports, visas and printed vouchers in hand." },
        { time: "17:20", type: "flight", text: "AI 356 · Mumbai (T2) → Tokyo Haneda (T3) · 8h 05m · overnight", booked: true, ref: "AI356" }
      ],
      tips: [
        "Japan is 3h 30m ahead of India. Switch your watch to Japan time on board and sleep as much as you can.",
        "Wear layers: it's ~1–5 °C at dawn in Tokyo in January."
      ]
    },
    {
      n: 1, date: "2027-01-09", label: "Sat, 09 Jan", city: "Tokyo", glyph: "東京", glyphNote: "tōkyō",
      title: "Konnichiwa, Tokyo", img: "nihonbashi",
      summary: "We land before dawn. Drop the bags at the hotel, then a gentle first morning in Asakusa, just 7 minutes away, before check-in at 15:00 and a well-earned nap.",
      events: [
        { time: "04:55", type: "flight", text: "Land at Haneda Airport, Terminal 3. Immigration, bags, then pick up Suica cards.", booked: true, ref: "AI356" },
        { time: "06:30", type: "train", text: "Keikyu Airport Line → Toei Asakusa Line to Higashi-nihombashi (~35 min; many trains run straight through, no change)." },
        { time: "07:15", type: "hotel", text: "Leave luggage at APA Hotel Higashi Nihombashi Ekimae (check-in opens 15:00).", booked: true, ref: "tokyo" },
        { time: "08:00", type: "food", text: "Warm breakfast near the hotel: a konbini, a café in Ningyocho, or a bowl of soba." },
        { time: "09:00", type: "train", text: "Toei Asakusa Line, Higashi-nihombashi → Asakusa (3 stops, ~7 min)." },
        { time: "09:15", type: "walk", text: "Sensō-ji & Nakamise-dori: under the giant red lantern of Kaminarimon, incense at the main hall (opens 06:30 in winter), street snacks as the Nakamise stalls open." },
        { time: "12:00", type: "food", text: "Lunch in Asakusa: tempura, soba or monjayaki." },
        { time: "13:30", type: "walk", text: "Back towards the hotel: coffee and taiyaki around Ningyocho until check-in." },
        { time: "15:00", type: "hotel", text: "Check in · 3 nights · Double room, non-smoking · breakfast included. Nap!", booked: true, ref: "tokyo" },
        { time: "Evening", type: "walk", text: "Shibuya Crossing & Shibuya Sky at night, or an easy local dinner around Ningyocho.",
          book: { name: "Shibuya Sky rooftop, Sat 9 Jan evening", how: "Only if we want the rooftop: timed tickets on Shibuya Sky's own website, released 2 weeks ahead at midnight Japan time (around 26 Dec). ¥3,400 each online for slots after 15:00.", optional: true } }
      ],
      ideas: ["sensoji", "ningyocho", "shibuya"],
      tips: [
        "Sensō-ji's grounds never close and it's calmest before ~10:00. It's lit up every evening too, if we'd rather come back after dark.",
        "Get a Welcome Suica at Haneda, or add Suica to Apple Wallet before landing. It pays for trains, buses, vending machines and konbini.",
        "Jet-lag rule: stay awake until at least 20:00 local time."
      ]
    },
    {
      n: 2, date: "2027-01-10", label: "Sun, 10 Jan", city: "Tokyo", glyph: "夢", glyphNote: "yume · dream",
      title: "A day at Tokyo Disneyland", img: "disneyland",
      summary: "The whole day at the Magic Kingdom of the East. Seven themed lands, Cinderella Castle and a glowing evening parade.",
      events: [
        { time: "07:30", type: "train", text: "Hotel → Tokyo Station → JR Keiyo Line to Maihama (~45 min door to door)." },
        { time: "Opening", type: "ticket", text: "Tokyo Disneyland: Disneyland ticket (printed or mobile voucher).", booked: true, ref: "disney" },
        { time: "Evening", type: "walk", text: "Stay for the night parade and the castle lit up, then train back to Higashi-nihombashi." }
      ],
      tips: [
        "It's the Sunday of Japan's 3-day Coming of Age Day weekend, so expect crowds. Use the app and arrive early.",
        "Ask about lockers at Maihama Station for the warm layers you won't need in the afternoon sun."
      ]
    },
    {
      n: 3, date: "2027-01-11", label: "Mon, 11 Jan", city: "Mt. Fuji day trip", glyph: "富士", glyphNote: "fuji · Mount Fuji",
      title: "Mt. Fuji & the Skytree by night", img: "chureito",
      summary: "Coming of Age Day, a national holiday. A day trip to the foot of Mount Fuji: the red Chūreitō pagoda, hōtō noodles by Lake Kawaguchi and a ropeway ride up for the big view. Then back to Tokyo to see the whole city lit up from 350 m.",
      events: [
        { time: "08:45", type: "train", text: "Leave the hotel. Walk underground to Bakuro-yokoyama (linked to Higashi-nihombashi), then Toei Shinjuku Line straight to Shinjuku (~17 min, no change). Allow ~10 min to walk to the JR platforms." },
        { time: "09:30", type: "train", text: "Fuji Excursion 11 · Shinjuku → Shimoyoshida, arrive 11:14 · all seats reserved · ¥4,010 each.",
          book: { name: "Fuji Excursion 11 · Shinjuku 09:30 → Shimoyoshida", how: "JR East's Eki-net. Seats for 11 Jan have been on sale since 11 Dec and holiday trains sell out. Sold out? Kaiji express to Ōtsuki + Fujikyu train, or the 09:20 bus from Tokyo Station." } },
        { time: "11:15", type: "walk", text: "Follow the signs from Shimoyoshida Station to Arakurayama Sengen Park, then 398 steps up to the Chūreitō Pagoda deck: the five-storey pagoda with Fuji right behind it (~30 min station to deck)." },
        { time: "12:45", type: "train", text: "Fujikyu Line, Shimoyoshida → Kawaguchiko (~15 min, ¥310, Suica works). Trains every 20–30 min; the express ones cost ¥400 extra." },
        { time: "13:15", type: "food", text: "Lunch: hōtō, Yamanashi's thick noodles simmered in miso with pumpkin, at Hōtō Fudō across from Kawaguchiko Station (~11:00–19:00)." },
        { time: "14:15", type: "walk", text: "Walk ~15 min to the Mt. Fuji Panoramic Ropeway, then 3 min up Mt. Tenjō (1,075 m): Fuji above the lake, a rabbit shrine and a tea house. ¥1,200 return." },
        { time: "15:45", type: "walk", text: "Ride down and wander the lakeshore back to the station as the light turns gold." },
        { time: "16:48", type: "train", text: "Fuji Excursion 44 · Kawaguchiko → Shinjuku, arrive 18:46 · ¥4,200 each. (Earlier option: No. 78 at 16:12, arrives 18:29.)",
          book: { name: "Fuji Excursion 44 · Kawaguchiko 16:48 → Shinjuku", how: "Eki-net, in the same go as the morning train. If it's full, No. 78 at 16:12. Come back by train, not bus: holiday traffic." } },
        { time: "18:50", type: "train", text: "Toei Shinjuku Line → Bakuro-yokoyama, walk across to Higashi-nihombashi, Asakusa Line → Oshiage (~40 min). Easy to drop the day bags at the hotel on the way." },
        { time: "19:30", type: "ticket", text: "Tokyo Skytree, Tembo Deck at 350 m: Tokyo glittering in every direction. Last entry 21:00.", booked: true, ref: "skytree" },
        { time: "20:45", type: "food", text: "Dinner and souvenirs at Tokyo Solamachi (restaurant floors open till 23:00), then ~10 min straight back to the hotel." }
      ],
      ideas: ["chureito", "tenjo", "hoto", "kawaguchiko"],
      tips: [
        "Book both trains now. Fuji Excursion seats for 11 Jan went on sale on 11 Dec (10:00 JST), and holiday trains sell out. Use JR East's Eki-net (English site). No seats left? Highway bus from Tokyo Station 09:20 → Kawaguchiko 11:20 (¥2,300, Japan Bus Online).",
        "Come back by train, not bus: it's the last day of a 3-day weekend and the expressway into Tokyo jams in the evening.",
        "Check Fuji the night before (search 富士山ライブカメラ for live cams). If it's hidden all day, cancel the trains (small fee) and do the Skytree at sunset instead.",
        "Below freezing at the lake in the morning and only ~5 °C by afternoon, and the steps can be icy: thermals, gloves, grippy shoes.",
        "Seijin no Hi: look out for young women in furisode kimono at shrines today.",
        "Pack tonight: Tokyo checkout is at 10:00 tomorrow."
      ]
    },
    {
      n: 4, date: "2027-01-12", label: "Tue, 12 Jan", city: "Tokyo → Kyoto", glyph: "京都", glyphNote: "kyōto",
      title: "Bullet train to the ancient capital", img: "shinkansen",
      summary: "Sayonara Tokyo. At ~285 km/h past Mount Fuji, we trade neon for temples and reach Kyoto by mid-afternoon, in time to walk Fushimi Inari's thousands of torii gates at dusk.",
      events: [
        { time: "10:00", type: "hotel", text: "Check out of APA Hotel Higashi Nihombashi Ekimae.", booked: true, ref: "tokyo" },
        { time: "11:00", type: "food", text: "Tokyo Station: pick up ekiben for the train (Ekibenya Matsuri)." },
        { time: "12:00–14:00", type: "train", text: "Shinkansen Tokyo Station → Kyoto Station (time slot 12:00–14:00) · ~2h 15m.", booked: true, ref: "shinkansen" },
        { time: "16:00", type: "hotel", text: "Check in at Kyoto Universal Hotel Karasuma · 2 nights · half board.", booked: true, ref: "kyoto" },
        { time: "16:30", type: "train", text: "Walk to Kyoto Station (~10 min), then JR Nara Line to Inari (2 stops, ~5 min). Take a local: rapid trains skip Inari. The shrine gate is right outside the station." },
        { time: "16:50", type: "walk", text: "Fushimi Inari-taisha at dusk: the main shrine, then up through the Senbon Torii tunnels as the stone lanterns light up (sunset ~17:10)." },
        { time: "17:15", type: "walk", text: "Climb on to the Yotsutsuji crossing (~40–50 min up) for Kyoto's lights spread out below. Turn back there: the trail above is unlit." },
        { time: "19:00", type: "food", text: "Back to Kyoto Station for dinner, then the lit-up grand staircase and the free Skyway walk high above the concourse." }
      ],
      ideas: ["fushimi", "kyotostation"],
      tips: [
        "Fushimi Inari is open 24 h and free. At dusk it's calmer and magical; use a phone torch on the upper steps.",
        "Shinkansen running late? Go straight from Kyoto Station and check in afterwards: the hotel holds bags.",
        "Seat E (right side) for the Fuji view.",
        "Ask the hotel which meal the half board covers, lunch or dinner, and at what time."
      ]
    },
    {
      n: 5, date: "2027-01-13", label: "Wed, 13 Jan", city: "Kyoto", glyph: "古都", glyphNote: "koto · ancient capital",
      title: "Bamboo, gold & lantern-lit Gion", img: "kinkakuji",
      summary: "Nothing booked: the whole day is ours, starting at 09:00. Arashiyama's bamboo grove and a Zen garden in the soft morning light, the Golden Pavilion in the midday sun, then the old lanes of Higashiyama, sunset from Kiyomizu-dera and Gion by lantern light.",
      events: [
        { time: "09:00", type: "train", text: "Leave the hotel and walk to Kyoto Station (~10 min). The Sagano Line platforms (31–33) are at the far west end, so allow 5 extra minutes." },
        { time: "09:20", type: "train", text: "JR Sagano Line → Saga-Arashiyama (~12–16 min, ¥240, every 10–15 min), then a 10 min walk to the bamboo grove." },
        { time: "09:45", type: "walk", text: "Arashiyama Bamboo Grove: walk the path up towards Ōkōchi Sansō and back (~30 min). Morning is the time: soft light through the stalks, before the big crowds of late morning. Free, open 24 h." },
        { time: "10:20", type: "walk", text: "Tenryū-ji through its north gate, right on the bamboo path: Sōgen-chi, a 700-year-old pond garden that borrows the hills behind it (garden ¥500, opens 08:30)." },
        { time: "11:15", type: "food", text: "Lunch at Shigetsu inside Tenryū-ji: shōjin ryōri, the monks' fully vegetarian Zen cuisine (Yuki set ¥3,800 each; 11:00–14:00).",
          book: { name: "Shigetsu lunch at Tenryū-ji · Wed 13 Jan, 11:15 · Yuki set", how: "Reserve on Tenryū-ji's website at least 2 days ahead. Closed Thursdays.", link: "https://www.tenryuji.com/en/shigetsu/" } },
        { time: "12:15", type: "walk", text: "Out through the main gate and down to the Togetsukyō Bridge over the Katsura River." },
        { time: "12:40", type: "train", text: "Taxi to Kinkaku-ji (~25 min, ~¥3,500). By bus it's 45+ min with a change." },
        { time: "13:10", type: "walk", text: "Kinkaku-ji, the Golden Pavilion: in the midday sun the gold leaf blazes over the Kyōko-chi mirror pond (¥500, 09:00–17:00; the one-way path takes ~40 min)." },
        { time: "14:00", type: "train", text: "Taxi across town to Ninenzaka, Higashiyama (~35 min, ~¥4,000)." },
        { time: "14:40", type: "walk", text: "Yasaka Pagoda → Ninenzaka → Sannenzaka: stone lanes of teahouses, matcha and pottery shops. Shop on the way up: most close around 17:00–18:00." },
        { time: "16:00", type: "walk", text: "Kiyomizu-dera (¥500, closes ~18:00): the great wooden stage, the view back at it from Oku-no-in, the Otowa waterfall, then sunset over the city from the West Gate (~17:10)." },
        { time: "17:30", type: "walk", text: "Back down the lanes to Yasaka-dori as the lanterns come on: the classic pagoda view at blue hour." },
        { time: "18:00", type: "walk", text: "Nene-no-michi → Yasaka Shrine, hundreds of lanterns lit (open all night) → Hanamikoji and the Shirakawa canal in Gion." },
        { time: "19:00", type: "food", text: "Dinner in Pontochō, the narrow lantern-lit alley along the Kamo River." },
        { time: "20:30", type: "train", text: "Home by taxi (~15 min, ~¥1,800), or Hankyu Line 1 stop to Karasuma, then Karasuma Line Shijō → Kujō (3 stops)." }
      ],
      ideas: ["bamboo", "tenryuji", "kinkakuji", "yasaka", "kiyomizu", "gion"],
      tips: [
        "Book Shigetsu at tenryuji.com at least 2 days ahead. It's closed on Thursdays, so our Wednesday works.",
        "Taxis are worth it today: for two people they cost little more than the buses and save about an hour. Kyoto's buses get packed. GO and Uber both call regular Kyoto taxis.",
        "Half board: if our included meal is dinner at the hotel, swap Pontochō for it and head back after Gion.",
        "If it snows overnight, flip the morning: Kinkaku-ji first at 09:00 (taxi ~25 min), then Arashiyama. Snow on the Golden Pavilion is a once-in-a-lifetime sight.",
        "In Gion stay on the public streets (Hanamikoji's main street, Shirakawa). The side alleys are private, with a ¥10,000 fine for entering, and never photograph geiko or maiko without asking.",
        "Carry cash for temple fees (~¥500 each)."
      ]
    },
    {
      n: 6, date: "2027-01-14", label: "Thu, 14 Jan", city: "Kyoto → Osaka", glyph: "大阪", glyphNote: "ōsaka",
      title: "On to Osaka", img: "umeda",
      summary: "A last Kyoto morning: 1,001 golden statues and a grazing brunch at Nishiki Market, then a short train to Osaka, the city that lives to eat.",
      events: [
        { time: "08:50", type: "hotel", text: "Check out early (checkout is 10:00) and leave the bags at the front desk.", booked: true, ref: "kyoto" },
        { time: "09:00", type: "train", text: "Taxi to Sanjūsangen-dō (~10 min, ~¥1,200), or city bus 206/208 from Kyoto Station to Hakubutsukan Sanjūsangendō-mae." },
        { time: "09:15", type: "walk", text: "Sanjūsangen-dō: 1,001 life-size golden Kannon statues in a 120 m wooden hall, the longest in Japan (¥600; winter hours 09:00–16:00; no photos inside). ~45 min." },
        { time: "10:15", type: "train", text: "Taxi to Nishiki Market (~15 min, ~¥1,500)." },
        { time: "10:30", type: "food", text: "Nishiki Market for a grazing brunch: tamagoyaki, soy-milk doughnuts, matcha sweets and pickles. Many stalls close on Wednesdays, which is why it's today." },
        { time: "12:30", type: "train", text: "Karasuma Line Shijō → Kujō (3 stops, ~6 min) and collect the bags from the hotel." },
        { time: "13:30", type: "train", text: "Kyoto → Osaka by JR Special Rapid, ~30 min (not included in the package; pay by Suica/ICOCA)." },
        { time: "15:00", type: "hotel", text: "Check in at Ibis budget Osaka Umeda · 2 nights · breakfast included.", booked: true, ref: "osaka" },
        { time: "Sunset", type: "walk", text: "Umeda Sky Building's open-air Floating Garden at sunset (~17:15), then dinner in Dōtonbori." }
      ],
      ideas: ["sanjusangendo", "nishiki", "nakazakicho", "umeda", "dotonbori"],
      tips: [
        "Nakazakicho, right by our hotel, is perfect for a coffee in a converted wooden house.",
        "Midōsuji Line Umeda → Namba (~8 min) for Dōtonbori."
      ]
    },
    {
      n: 7, date: "2027-01-15", label: "Fri, 15 Jan", city: "Osaka", glyph: "城", glyphNote: "shiro · castle",
      title: "Osaka Castle & a farewell feast", img: "osaka-castle",
      summary: "Samurai history in the morning, Osaka's best street food at night. Then early to bed: tomorrow starts before dawn.",
      events: [
        { time: "09:30", type: "train", text: "Tanimachi Line, Nakazakicho → Tanimachi 4-chome (~8 min), then walk through Osaka Castle Park." },
        { time: "10:00", type: "ticket", text: "Osaka Castle: main tower museum & observation deck.", booked: true, ref: "castle" },
        { time: "Afternoon", type: "walk", text: "Nishinomaru Garden, then Kuromon Market or Shinsaibashi shopping street." },
        { time: "Evening", type: "food", text: "Farewell dinner in Dōtonbori: takoyaki, okonomiyaki, kushikatsu." },
        { time: "21:00", type: "alert", text: "Pack everything, set two alarms, check the first trains to Kobe Airport and ask the front desk about a backup taxi." }
      ],
      ideas: ["dotonbori"],
      tips: [
        "Tax-free shopping needs your passport at the till.",
        "Weigh the bags: 23 kg each on both remaining flights."
      ]
    },
    {
      n: 8, date: "2027-01-16", label: "Sat, 16 Jan", city: "Osaka → Kobe → Tokyo → Mumbai", glyph: "帰国", glyphNote: "kikoku · homecoming",
      title: "Okaeri, the long way home", img: "kobe-airport",
      summary: "An early start: a domestic hop from Kobe to Haneda, then the Air India flight home, landing in Mumbai the same evening.",
      events: [
        { time: "≈04:45", type: "hotel", text: "Check out of Ibis budget Osaka Umeda (formal checkout is 11:00, but we leave before dawn).", booked: true, ref: "osaka" },
        { time: "≈05:00", type: "train", text: "Umeda → Sannomiya (JR or Hankyu, ~25–30 min) → Port Liner to Kobe Airport (~18 min; first train reportedly ~05:40). Taxi is the backup (~45 min)." },
        { time: "07:05", type: "flight", text: "NH 412 · Kobe (T1) → Tokyo Haneda (T2) · 1h 10m", booked: true, ref: "NH412" },
        { time: "08:15", type: "train", text: "Land at Haneda T2 → free inter-terminal shuttle bus to Terminal 3. ANA suggests allowing ~75 min for this transfer." },
        { time: "10:50", type: "flight", text: "AI 355 · Tokyo Haneda (T3) → Mumbai (T2) · 10h 35m", booked: true, ref: "AI355" },
        { time: "17:55", type: "note", text: "Home! Land at Mumbai T2." }
      ],
      tips: [
        "At Kobe check-in, ask whether bags can be checked through to Mumbai. All three flights are on one booking.",
        "Hotel breakfast won't be open yet, so grab onigiri at a konbini or at the airport.",
        "Spend the last yen at Haneda T3: great food court and souvenir shops."
      ]
    }
  ],

  /* ------------------------------------------- IDEAS (not booked, optional) */
  ideas: {
    ningyocho: {
      name: "Ningyocho & Nihonbashi", local: "人形町・日本橋", img: "nihonbashi", near: "10 min walk from the hotel",
      text: "Old-Tokyo streets around our hotel: Amazake Yokocho's family-run shops, taiyaki stalls and Nihonbashi, the 1911 stone bridge that is still Japan's \"kilometre zero\" for every national road."
    },
    shibuya: {
      name: "Shibuya Crossing", local: "渋谷スクランブル交差点", img: "shibuya", near: "~30 min by subway",
      text: "Up to 3,000 people cross at once when the lights change. Watch it from above at Shibuya Sky's open-air rooftop, then say hi to the Hachikō statue.",
      book: "Shibuya Sky needs a timed ticket, released 2 weeks ahead"
    },
    sensoji: {
      name: "Sensō-ji, Asakusa", local: "浅草寺", img: "sensoji", near: "7 min on the Asakusa Line",
      text: "Tokyo's oldest temple, founded in 628 after two fishermen netted a statue of Kannon from the Sumida River. Walk under the giant red lantern of Kaminarimon, snack along Nakamise-dori, and draw an omikuji fortune. Grounds open 24 h; quietest early morning."
    },
    chureito: {
      name: "Chūreitō Pagoda", local: "忠霊塔", img: "chureito", near: "~30 min on foot from Shimoyoshida Station",
      text: "A five-storey pagoda on Mt. Arakura, built in the 1960s as a peace memorial, with Mount Fuji rising right behind it: the postcard view of Japan. Climb the 398 steps of Arakura Fuji Sengen Shrine to the viewing deck. In January the snow cap is at its fullest. Open 24 h, free."
    },
    tenjo: {
      name: "Mt. Fuji Panoramic Ropeway", local: "富士山パノラマロープウェイ", img: "tenjo", near: "~15 min walk from Kawaguchiko Station",
      text: "A 3-minute gondola up Mt. Tenjō (1,075 m), the setting of the folk tale Kachi-kachi Yama, where a clever rabbit outwits a tanuki. At the top: Fuji across the lake, the little rabbit shrine, a bell to ring and the Tanuki tea house. ¥1,200 return. Winter hours are shorter, so check the last car down."
    },
    hoto: {
      name: "Hōtō noodles", local: "ほうとう", img: "hoto", near: "Hōtō Fudō, opposite Kawaguchiko Station",
      text: "Yamanashi's winter comfort food: thick, flat noodles simmered in an iron pot of miso broth with pumpkin, mushrooms and vegetables. Perfect after a cold morning. The stock is often fish- or meat-based; ask for a vegetarian version if needed."
    },
    kawaguchiko: {
      name: "Lake Kawaguchi & Oishi Park", local: "河口湖・大石公園", img: "kawaguchiko", near: "Red Line sightseeing bus from the station",
      text: "On calm, clear days Fuji is mirrored in the water, the 'upside-down Fuji'. Oishi Park on the north shore has the classic open view across the lake. The Red Line loop bus runs there from the station (1-day pass ¥1,500). A good swap for the ropeway if we'd rather stay by the water."
    },
    tenryuji: {
      name: "Tenryū-ji", local: "天龍寺", img: "tenryuji", near: "Its north gate opens onto the bamboo path",
      text: "Head temple of the Rinzai Zen school, founded in 1339 and UNESCO-listed. The Sōgen-chi pond garden, laid out by the Zen master Musō Soseki, still looks much as it did 700 years ago and 'borrows' the Arashiyama hills as its backdrop. 30–40 min is enough."
    },
    sanjusangendo: {
      name: "Sanjūsangen-dō", local: "三十三間堂", img: "sanjusangendo", near: "~10 min by taxi from the hotel",
      text: "A 120 m wooden hall rebuilt in 1266, the longest in Japan, holding 1,001 life-size statues of Kannon, the goddess of mercy, in gilded rows, watched over by Fūjin and Raijin, the gods of wind and thunder. No photos inside, which makes it all the more striking. ¥600."
    },
    kyotostation: {
      name: "Kyoto Station & Tower", local: "京都駅・京都タワー", img: "kyoto-station", near: "~10 min walk from the hotel",
      text: "Hiroshi Hara's futuristic 1997 station is a sight in itself: ride the escalators up the 171-step grand staircase (lit up after dark) to the free Skyway and rooftop garden."
    },
    gion: {
      name: "Gion & Hanamikoji", local: "祇園", img: "gion", near: "~15 min by bus or taxi",
      text: "Kyoto's geisha district of wooden teahouses and lantern-lit lanes along the Shirakawa canal. At dusk you may glimpse a geiko or maiko hurrying to an appointment. Please don't stop or photograph them, and respect the signs: some private lanes are closed to visitors."
    },
    fushimi: {
      name: "Fushimi Inari-taisha", local: "伏見稲荷大社", img: "fushimi", near: "JR Nara Line, 2 stops from Kyoto Station",
      text: "The head shrine of Inari, god of rice and prosperity, famous for thousands of vermilion torii gates, each donated by a business, tunnelling up sacred Mount Inari (233 m). Fox statues guard the paths. The full loop takes 2–3 h; even 30 min in is beautiful. Open 24 h, free."
    },
    kiyomizu: {
      name: "Kiyomizu-dera", local: "清水寺", img: "kiyomizu", near: "~15 min by bus/taxi from the hotel",
      text: "Founded in 778, this UNESCO-listed temple's great wooden stage juts out 13 m over the hillside, built without a single nail. Below, the Otowa waterfall splits into three streams for longevity, love and success. Choose one: drinking from all three is considered greedy!"
    },
    yasaka: {
      name: "Yasaka Pagoda & Sannenzaka", local: "八坂の塔・三年坂", img: "hero", near: "Walk down from Kiyomizu-dera",
      text: "The stone-paved lanes of Sannenzaka and Ninenzaka wind past teahouses and pottery shops to the five-storey Yasaka Pagoda, the most photographed view in Kyoto. Legend says tripping on Sannenzaka brings three years of bad luck, so watch your step."
    },
    bamboo: {
      name: "Arashiyama Bamboo Grove", local: "竹林の小径", img: "bamboo", near: "JR Sagano Line ~15 min to Saga-Arashiyama",
      text: "A path through towering green bamboo that creaks and whispers in the wind. Pair it with Tenryū-ji's UNESCO Zen garden and the Togetsukyō 'moon-crossing' bridge. It's quietest early; by late morning it fills up."
    },
    kinkakuji: {
      name: "Kinkaku-ji, the Golden Pavilion", local: "金閣寺", img: "kinkakuji", near: "~40 min by bus from Kyoto Station",
      text: "A Zen temple whose upper two floors are covered in pure gold leaf, mirrored in the still Kyōko-chi pond. Built in 1397 as a shogun's retirement villa; the current pavilion is a faithful 1955 rebuild. After snowfall it's breathtaking."
    },
    nishiki: {
      name: "Nishiki Market", local: "錦市場", img: "nishiki", near: "Karasuma Line to Shijō, 5 min walk",
      text: "\"Kyoto's Kitchen\": a narrow 400 m covered street of 100+ stalls selling pickles, tamagoyaki, tofu doughnuts, matcha sweets and grilled seafood skewers. Local etiquette: eat at the stall, not while walking. Most shops wind down by 17:00–18:00."
    },
    nakazakicho: {
      name: "Nakazakicho", local: "中崎町", img: "umeda", near: "Right by our Osaka hotel",
      text: "A pocket of old Osaka that survived the war: tiny lanes of pre-war wooden houses now full of indie cafés, vintage clothing and craft shops. Perfect for a slow coffee on arrival day."
    },
    umeda: {
      name: "Umeda Sky Building", local: "梅田スカイビル", img: "umeda", near: "~15 min walk from the hotel",
      text: "Two 40-storey towers joined at the top by the Floating Garden Observatory, an open-air rooftop ring 173 m up. Ride the glass escalator across the void, catch the sunset, then explore the retro Showa-era food alley in the basement."
    },
    dotonbori: {
      name: "Dōtonbori", local: "道頓堀", img: "dotonbori", near: "Midōsuji Line, Umeda → Namba ~8 min",
      text: "Osaka's neon heart along the canal: the Glico Running Man, giant mechanical crabs and puffer fish, and street food everywhere. Eat takoyaki, okonomiyaki and kushikatsu (no double-dipping in the sauce!)."
    }
  },

  /* --------------------------------------------------------------- THE MAP */
  places: [
    { id: "hnd", name: "Haneda Airport (HND)", type: "air", lat: 35.5494, lng: 139.7798, region: "tokyo" },
    { id: "ukb", name: "Kobe Airport (UKB)", type: "air", lat: 34.6328, lng: 135.2239, region: "osaka" },
    { id: "h-tokyo", name: "APA Hotel Higashi Nihombashi Ekimae", type: "hotel", lat: 35.6922, lng: 139.7852, region: "tokyo" },
    { id: "h-kyoto", name: "Kyoto Universal Hotel Karasuma (approx.)", type: "hotel", lat: 34.9790, lng: 135.7597, region: "kyoto" },
    { id: "h-osaka", name: "Ibis budget Osaka Umeda", type: "hotel", lat: 34.70548, lng: 135.50404, region: "osaka" },
    { id: "disney", name: "Tokyo Disneyland", type: "booked", lat: 35.6328, lng: 139.8806, region: "tokyo" },
    { id: "skytree", name: "Tokyo Skytree", type: "booked", lat: 35.7101, lng: 139.8107, region: "tokyo" },
    { id: "tokyo-st", name: "Tokyo Station (Shinkansen)", type: "booked", lat: 35.6812, lng: 139.7669, region: "tokyo" },
    { id: "kyoto-st", name: "Kyoto Station", type: "booked", lat: 34.9856, lng: 135.7586, region: "kyoto" },
    { id: "castle", name: "Osaka Castle", type: "booked", lat: 34.6872, lng: 135.5258, region: "osaka" },
    { id: "sensoji", name: "Sensō-ji", type: "idea", lat: 35.7147, lng: 139.7968, region: "tokyo" },
    { id: "shinjuku", name: "Shinjuku Station (Fuji Excursion)", type: "idea", lat: 35.6896, lng: 139.7006, region: "tokyo" },
    { id: "chureito", name: "Chūreitō Pagoda", type: "idea", lat: 35.50129, lng: 138.80136, region: "fuji" },
    { id: "shimoyoshida", name: "Shimoyoshida Station", type: "idea", lat: 35.49773, lng: 138.80353, region: "fuji" },
    { id: "kawaguchiko", name: "Kawaguchiko Station", type: "idea", lat: 35.49853, lng: 138.76864, region: "fuji" },
    { id: "ropeway", name: "Mt. Fuji Panoramic Ropeway", type: "idea", lat: 35.50378, lng: 138.77441, region: "fuji" },
    { id: "oishi", name: "Oishi Park", type: "idea", lat: 35.52329, lng: 138.74654, region: "fuji" },
    { id: "shibuya", name: "Shibuya Crossing", type: "idea", lat: 35.6595, lng: 139.7006, region: "tokyo" },
    { id: "fushimi", name: "Fushimi Inari-taisha", type: "idea", lat: 34.9672, lng: 135.7728, region: "kyoto" },
    { id: "kiyomizu", name: "Kiyomizu-dera", type: "idea", lat: 34.9950, lng: 135.7850, region: "kyoto" },
    { id: "yasaka", name: "Yasaka Pagoda", type: "idea", lat: 34.99855, lng: 135.77925, region: "kyoto" },
    { id: "gion", name: "Gion", type: "idea", lat: 35.0035, lng: 135.7751, region: "kyoto" },
    { id: "kinkakuji", name: "Kinkaku-ji", type: "idea", lat: 35.0395, lng: 135.7285, region: "kyoto" },
    { id: "bamboo", name: "Arashiyama Bamboo Grove", type: "idea", lat: 35.0170, lng: 135.6713, region: "kyoto" },
    { id: "nishiki", name: "Nishiki Market", type: "idea", lat: 35.0050, lng: 135.7661, region: "kyoto" },
    { id: "tenryuji", name: "Tenryū-ji", type: "idea", lat: 35.01622, lng: 135.67294, region: "kyoto" },
    { id: "togetsukyo", name: "Togetsukyō Bridge", type: "idea", lat: 35.0128, lng: 135.6778, region: "kyoto" },
    { id: "yasaka-jinja", name: "Yasaka Shrine", type: "idea", lat: 35.00360, lng: 135.77826, region: "kyoto" },
    { id: "pontocho", name: "Pontochō", type: "idea", lat: 35.00425, lng: 135.77121, region: "kyoto" },
    { id: "sanjusangendo", name: "Sanjūsangen-dō", type: "idea", lat: 34.9880, lng: 135.7718, region: "kyoto" },
    { id: "umeda", name: "Umeda Sky Building", type: "idea", lat: 34.7053, lng: 135.4897, region: "osaka" },
    { id: "dotonbori", name: "Dōtonbori", type: "idea", lat: 34.6687, lng: 135.5013, region: "osaka" }
  ],
  journeyLine: [[35.5494, 139.7798], [35.6922, 139.7852], [35.6896, 139.7006], [35.49773, 138.80353], [35.49853, 138.76864], [35.6896, 139.7006], [35.6922, 139.7852], [35.6812, 139.7669], [34.9856, 135.7586], [34.70548, 135.50404], [34.6328, 135.2239], [35.5494, 139.7798]],

  /* --------------------------------------------------------- GOOD TO KNOW */
  heads: [
    { icon: "alert", title: "Day 8 starts before dawn", text: "NH 412 leaves Kobe at 07:05. By train we'd reach the airport around 06:00 (first Port Liner from Sannomiya reportedly ~05:40). Check exact first trains the night before; a taxi from Umeda (~45 min) is the safe backup." },
    { icon: "plane", title: "Haneda T2 → T3 connection", text: "We land at Terminal 2 (08:15) and fly home from Terminal 3 (10:50). Take the free shuttle bus; ANA suggests ~75 min for this transfer. At Kobe, ask to check bags through to Mumbai." },
    { icon: "hotel", title: "Kyoto room is \"Smoking\"", text: "The Kyoto booking is a Twin Room, Smoking. Email unikyotokarasuma@gmail.com early to request a non-smoking room." },
    { icon: "sun", title: "We land at 04:55", text: "Tokyo hotel check-in is 15:00. Drop bags at the hotel first thing, have breakfast, nap if needed, then explore." },
    { icon: "flag", title: "Long weekend: Coming of Age Day", text: "Mon 11 Jan 2027 is Seijin no Hi, a national holiday. Disneyland (Sun) will be busier than usual, our Fuji trains (Mon) sell out early, and roads back into Tokyo jam that evening, so we return by train." },
    { icon: "train", title: "Big suitcases on the Shinkansen", text: "Bags over 160 cm total (L+W+H) need an oversized-luggage seat reservation. Alternative: send suitcases Tokyo hotel → Kyoto hotel by takkyubin (next-day)." },
    { icon: "train", title: "Kyoto → Osaka isn't in the package", text: "Easy and cheap: JR Special Rapid, ~30 min. Same for all day-to-day city travel. Use Suica/ICOCA." },
    { icon: "yen", title: "Cash still matters", text: "Cards work in most places, but temples, small eateries and market stalls are often cash-only. Withdraw yen at 7-Eleven ATMs." }
  ],
  basics: [
    { k: "Time zone", v: "JST = IST + 3h 30m" },
    { k: "Currency", v: "Japanese Yen (¥ / JPY)" },
    { k: "Power", v: "Type A plugs, 100 V: bring an adaptor" },
    { k: "Weather", v: "Tokyo 1–10 °C · Kyoto 1–9 °C · Osaka 3–10 °C. Dry, sunny, cold" },
    { k: "Sunset", v: "~16:45 Tokyo · ~17:10 Kyoto/Osaka" },
    { k: "Emergency", v: "Police 110 · Ambulance/Fire 119" },
    { k: "Tipping", v: "Not done, and can confuse people. Great service is standard" },
    { k: "Etiquette", v: "Quiet on trains · shoes off when asked · no eating while walking" }
  ],
  phrases: [
    { local: "こんにちは", ro: "Konnichiwa", en: "Hello" },
    { local: "ありがとうございます", ro: "Arigatō gozaimasu", en: "Thank you (very much)" },
    { local: "すみません", ro: "Sumimasen", en: "Excuse me / sorry" },
    { local: "これをください", ro: "Kore o kudasai", en: "This one, please" },
    { local: "いくらですか", ro: "Ikura desu ka?", en: "How much is it?" },
    { local: "ベジタリアンです", ro: "Bejitarian desu", en: "I'm vegetarian" },
    { local: "トイレはどこですか", ro: "Toire wa doko desu ka?", en: "Where is the toilet?" },
    { local: "おいしい！", ro: "Oishii!", en: "Delicious!" }
  ],

  /* ------------------------------------------------------------ CHECKLIST */
  checklist: [
    { group: "Before we fly", items: [
      { id: "visa", text: "Japan visas approved for both of us" },
      { id: "passport", text: "Passports valid until at least 16 Jul 2027" },
      { id: "wc-ai356", text: "Web check-in: AI 356 Mumbai → Tokyo" },
      { id: "wc-return", text: "Web check-in: NH 412 Kobe → Haneda & AI 355 Haneda → Mumbai" },
      { id: "fuji-trains", book: true, text: "Book Fuji Excursion seats for Mon 11 Jan: No. 11 Shinjuku 09:30 → Shimoyoshida, and No. 44 Kawaguchiko 16:48 → Shinjuku (Eki-net)" },
      { id: "shigetsu", book: true, text: "Reserve Shigetsu (Tenryū-ji) vegetarian lunch for Wed 13 Jan, 11:15, Yuki set (at least 2 days ahead)" },
      { id: "shibuya-sky", book: true, text: "Optional: Shibuya Sky night tickets for Sat 9 Jan (released ~26 Dec, midnight Japan time)" },
      { id: "skytree-time", text: "Check the Skytree voucher has no fixed entry time (if it does, ask MakeMyTrip for an evening slot)" },
      { id: "vouchers", text: "Download vouchers on both phones + one printed set (Disneyland, Skytree, Shinkansen, Osaka Castle)" },
      { id: "insurance", text: "Save the ACKO travel-insurance policy (covers 08–16 Jan, Japan)" },
      { id: "kyoto-room", text: "Email Kyoto hotel: request a non-smoking twin room" },
      { id: "kyoto-meal", text: "Confirm Kyoto half board: lunch or dinner, and timings (decides where we eat on Day 5)" },
      { id: "luggage", text: "Check suitcase size (≤160 cm total for the Shinkansen) and 23 kg limit" },
      { id: "yen", text: "Carry some Japanese yen + forex card / enable international usage" },
      { id: "esim", text: "eSIM or pocket Wi-Fi sorted" },
      { id: "suica", text: "Suica in Apple Wallet (or plan to buy a Welcome Suica at Haneda)" },
      { id: "adaptor", text: "Type A plug adaptor + power bank" },
      { id: "apps", text: "Apps: Google Maps (offline Tokyo/Kyoto/Osaka), Google Translate (Japanese offline), Tokyo Disney Resort" },
      { id: "warm", text: "Warm layers: thermals, gloves, beanie, comfy walking shoes" },
      { id: "meds", text: "Medicines with prescriptions in original packaging" }
    ]},
    { group: "In Japan", items: [
      { id: "fuji-check", text: "Day 2 night: check the Fuji forecast and live cams. If it's hidden all day, cancel the trains and do the Skytree at sunset" },
      { id: "takkyubin", text: "Day 3: decide whether to forward suitcases Tokyo → Kyoto" },
      { id: "osaka-trains", text: "Day 7 night: check first trains to Kobe Airport; ask hotel about a taxi" },
      { id: "bags-through", text: "Day 8: at Kobe check-in, ask to check bags through to Mumbai" }
    ]}
  ],

  /* -------------------------------------------------------------- CONTACTS */
  contacts: [
    { group: "Booking", name: "MakeMyTrip support", detail: "Raise a request in MyTrips", web: "https://supportz.makemytrip.com" },
    { group: "Airlines", name: "Air India (AI 356, AI 355)", phones: ["+91 11 6932 9333", "+91 11 6932 9999"] },
    { group: "Airlines", name: "All Nippon Airways (NH 412)", phones: ["+81 3-6743-6879"] },
    { group: "Hotels", name: "APA Hotel Higashi Nihombashi Ekimae", phones: ["+81 3-5643-7551"], email: "ahhiniek@apa.co.jp" },
    { group: "Hotels", name: "Kyoto Universal Hotel Karasuma", phones: ["+81 75-661-6000"], email: "unikyotokarasuma@gmail.com" },
    { group: "Hotels", name: "Ibis budget Osaka Umeda", phones: ["+81 6-6365-5151"], email: "hb5x1-re@accor.com" },
    { group: "Activities", name: "Asahi Travel Service Ltd. (all 4 activity vouchers)", detail: "203, Toa Shiba Garden", email: "iops@asahitravelservice.com" },
    { group: "Insurance", name: "ACKO holiday insurance", detail: "2 adults · 08 Jan – 16 Jan · Japan" },
    { group: "Emergency (Japan)", name: "Police 110 · Ambulance & Fire 119", detail: "Japan Visitor Hotline (JNTO, 24 h): +81 50-3816-2787", phones: ["110", "119"] }
  ],
  perks: "MMTBLACK Platinum: ₹4,462 myCash earned on this booking."
};
