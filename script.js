const photos = {
  boat: "assets/boat-jetty.jpg",
  sea: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=82",
  island: "assets/island-beach.jpg",
  beach: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=82",
  waterActivity: "assets/water-activities.jpg",
  safety: "assets/maritime-safety.jpg",
  lifejacket: "assets/maritime-safety.jpg",
  about: "assets/about-snorkeling.jpg",
  islandHero: "assets/water-activities.jpg",
  activityHero: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=82",
  packageHero: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=82",
  kapas: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=82",
  reef: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=82",
  fish: "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=900&q=82",
  kayak: "https://images.unsplash.com/photo-1472745942893-4b9f730c7668?auto=format&fit=crop&w=900&q=82"
};

const islands = [
  { id: "redang", name: "Redang Island", place: "Kuala Nerus", image: photos.island, description: "A reef-focused getaway with beach stays and scuba diving.", attractions: "Reef snorkeling and beach time", accommodation: "Compare beachfront resorts and full-board stays.", jetty: "Merang or Shahbandar, depending on operator" },
  { id: "perhentian", name: "Perhentian Islands", place: "Besut", image: photos.beach, description: "Two islands with different paces: Besar and Kecil.", attractions: "Snorkeling, beaches and short boat hops", accommodation: "Compare guesthouses on Kecil and resort stays on Besar." , jetty: "Kuala Besut Jetty"},
  { id: "kapas", name: "Kapas Island", place: "Marang", image: photos.kapas, description: "A relaxed island escape for beach walks and snorkeling.", attractions: "Shore snorkeling and beach walks", accommodation: "Compare simple chalets and beachside stays.", jetty: "Marang Jetty" },
  { id: "tenggol", name: "Tenggol Island", place: "Dungun", image: photos.reef, description: "A quieter escape best known for guided scuba diving.", attractions: "Guided diving and reef observation", accommodation: "Check whether your operator offers an island stay or mainland pickup.", jetty: "Dungun area; confirm the boarding point with your operator" }
];
const activities = [
  { id: "snorkeling", name: "Snorkeling", image: photos.fish, description: "Explore shallow reefs with a mask, snorkel and fins.", bring: "Mask, snorkel, fins and a flotation aid", conditions: "Beginner-friendly with guidance", where: "Redang Island, Perhentian Islands and Kapas Island" },
  { id: "scuba-diving", name: "Scuba Diving", image: photos.reef, description: "Discover deeper reef habitats on a guided dive.", bring: "Operator-provided gear and the certification required for the site", conditions: "Guided activity", where: "Tenggol Island, Redang Island and Perhentian Islands" },
  { id: "kayaking", name: "Kayaking", image: photos.kayak, description: "Paddle along sheltered shorelines at an easy pace.", bring: "Kayak, paddle, personal flotation device and dry bag", conditions: "Check wind and sea conditions", where: "Sheltered areas near Kapas and the Perhentian Islands" }
];
const packages = [
  { id: "kapas-day-escape", name: "Kapas Day Escape", image: photos.boat, kicker: "Day trip · Budget", description: "A beach and snorkeling day trip from Marang.", duration: "1 day", included: "Transfers, equipment and meals", accommodation: "Not included" },
  { id: "redang-reef-retreat", name: "Redang Reef Retreat", image: photos.beach, kicker: "3 days · Mid-range", description: "A short resort stay with time on the reef.", duration: "3 days / 2 nights", included: "Return boat, guided snorkeling and beach time", accommodation: "Resort stay, subject to availability" },
  { id: "perhentian-family-getaway", name: "Perhentian Family Getaway", image: photos.waterActivity, kicker: "3 days · Family", description: "A relaxed break with family-friendly beach time.", duration: "3 days / 2 nights", included: "Boat transfers, beach time and optional guided reef visit", accommodation: "Family room or chalet, subject to availability" }
];
const safetyGuides = [
  { id: "water-safety", name: "Water Safety", image: photos.lifejacket, description: "Simple precautions for a safer day on or near the water." },
  { id: "weather-emergencies", name: "Weather & Emergencies", image: photos.boat, description: "Know when to delay travel and how to ask for urgent assistance." }
];

function logo() {
  return `<a class="brand" href="#home" aria-label="WaveWay home"> <img src="assets/wavewaylogo.jpg" alt="WaveWay Logo"> <span>WaveWay</span> </a>`;
}
function footer() {
  return `<footer class="site-footer"><div class="container">
    <div class="footer-grid">
      <div class="footer-brand">${logo()}<p>Connecting tourists with Terengganu tourism opportunities.</p><div class="socials" aria-label="Social links"><span>f</span><span>◎</span><span>X</span><span>in</span></div></div>
      <div class="footer-col"><h3>For Tourists</h3><a href="#package">Find Tour Packages</a><a href="#safety">Tips &amp; Safety</a><a href="#contact">Help Center</a></div>
      <div class="footer-col"><h3>For Tour Guide</h3><a href="#package">Post Tour Packages</a><a href="#contact">Booking Guide</a><a href="#contact">Contact Us</a></div>
      <div class="footer-col"><h3>About</h3><a href="#background">Our Mission</a><a href="#objectives">Team</a><a href="#contact">Privacy Policy</a><a href="#contact">Terms &amp; Conditions</a></div>
    </div><div class="copyright"><span>© 2026 WaveWay</span><span>Travel responsibly</span></div>
  </div></footer>`;
}
function crumb(text) { return `<div class="breadcrumbs"><a href="#home">Home</a> &nbsp;/&nbsp; ${text}</div>`; }
function hero(title, description, image, breadcrumb = "", link = "") {
  return `<section class="hero"><div class="container hero-inner ${image ? "" : "hero-no-image"}"><div>${breadcrumb ? crumb(breadcrumb) : ""}
    <h1>${title}</h1><p class="hero-copy">${description}</p>${link ? `<a class="hero-cta" href="${link.href}">${link.label} →</a>` : ""}
    </div>${image ? `<img class="hero-image" src="${image}" alt="" loading="eager">` : ""}</div></section>`;
}
function section(title, copy, content, className = "") {
  return `<section class="section ${className}"><div class="container">${title ? `<div class="section-bar"><div><h2 class="section-title">${title}</h2>${copy ? `<p class="section-copy">${copy}</p>` : ""}</div></div>` : ""}${content}</div></section>`;
}
function callout(title, copy, label, href) {
  return `<section class="callout"><div class="container callout-inner"><div><h2>${title}</h2><p>${copy}</p></div><a class="button" href="${href}">${label} →</a></div></section>`;
}
function cards(items, columns = 3, imageCards = true) {
  return `<div class="card-grid ${columns === 4 ? "four" : ""}">${items.map(item => `<article class="card">
    ${imageCards && item.image ? `<img class="card-image" src="${item.image}" alt="" loading="lazy">` : ""}
    ${item.kicker ? `<p class="card-kicker">${item.kicker}</p>` : ""}
    <h3>${item.name}</h3><p>${item.description}</p>
    ${item.href ? `<a class="text-link" href="${item.href}">View details →</a>` : ""}
  </article>`).join("")}</div>`;
}
function islandSlider(items) {
  return `<div class="island-slider-tools">
      <button class="slider-button" type="button" data-slider-button="-1" aria-label="Previous islands">←</button>
      <button class="slider-button" type="button" data-slider-button="1" aria-label="Next islands">→</button>
    </div>
    <div class="island-slider" id="island-slider-track" tabindex="0" aria-label="Island destinations">
      ${items.map(item => `<article class="island-slide"><div class="card">
        <img class="card-image" src="${item.image}" alt="" loading="lazy">
        <p class="card-kicker">${item.kicker}</p><h3>${item.name}</h3><p>${item.description}</p>
        <a class="text-link" href="${item.href}">View details →</a>
      </div></article>`).join("")}
    </div>`;
}
function table(headers, rows) {
  return `<div class="table-wrap"><table class="data-table"><thead><tr>${headers.map(head => `<th>${head}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function homePage() {
  const categories = [
    { name: "Islands & Beaches", image: photos.beach, href: "#island" },
    { name: "Water Activities", image: photos.waterActivity, href: "#activity" },
    { name: "Boating & Jetties", image: photos.boat, href: "#island" },
    { name: "Maritime Safety", image: photos.safety, href: "#safety" }
  ];
  return `<section class="hero"><div class="container hero-inner"><div><h1>Discover Your<br>Terengganu Escape</h1><p class="hero-copy">Plan your getaway with trusted boating info, local activities, and coastal safety tips.</p>
      <form class="quick-search" id="quick-search"><label class="visually-hidden" for="search-input">Search islands, activities, boats, tips</label><input id="search-input" type="search" placeholder="Search islands, activities, boats, tips..."><button class="button" type="submit">Search →</button></form><p class="search-result" id="search-result" role="status" aria-live="polite"></p>
    </div><img class="hero-image" src="assets/hero-boat.jpg" alt="A boat beside a tropical island in Terengganu" loading="eager"></div></section>
    ${section("How It Works", "", `<div class="steps">
      <div class="step"><span class="step-icon">⌖</span><div><h3>Explore Destinations</h3><p>Find islands, activities or boating schedules that match your budget and interests.</p></div></div>
      <div class="step"><span class="step-icon">▤</span><div><h3>Compare</h3><p>Go through the reviews left by previous users to compare prices and tourists' experiences.</p></div></div>
      <div class="step"><span class="step-icon">↗</span><div><h3>Plan Your Holiday</h3><p>Book your ride and plan your activities.</p></div></div>
    </div>`)}
    <section class="section section-soft"><div class="container">
      <div class="section-bar"><h2 class="section-title">Featured Categories</h2><a class="text-link" href="#island">View all categories →</a></div>
      <div class="card-grid four">${categories.map(category => `<article class="category-card"><a href="${category.href}"><img src="${category.image}" alt="" loading="lazy"><span>${category.name}</span><span>→</span></a></article>`).join("")}</div>
    </div></section>
    ${section("", "", `<div class="video-panel"><div><p class="card-kicker">See the coast</p><h2>Discover Terengganu</h2><p>The YouTube video starts muted automatically when hosted online. This local-file preview runs a photo slideshow instead.</p><a class="text-link" href="https://youtu.be/0-pBV5ivp44" target="_blank" rel="noopener noreferrer">Open video on YouTube ↗</a></div><iframe class="video-frame" src="https://www.youtube.com/embed/0-pBV5ivp44?autoplay=1&amp;mute=1&amp;playsinline=1&amp;loop=1&amp;playlist=0-pBV5ivp44&amp;controls=1&amp;rel=0" title="Terengganu, Malaysia: 5 tropical islands" allow="autoplay; encrypted-media; picture-in-picture; gyroscope; accelerometer" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`)}
    ${callout("Marine Weather Forecast", "View the 5-day outlook, wind and wave guidance, and maritime safety warnings before making plans.", "Weather & safety", "#weather-emergencies")}
    ${footer()}`;
}
function aboutPage() {
  const items = [
    { name: "Background", description: "Why WaveWay brings marine travel information together.", href: "#background" },
    { name: "Objectives", description: "What the project aims to improve for visitors and operators.", href: "#objectives" },
    { name: "Main Functions", description: "The tools and information available to plan a trip.", href: "#functions" }
  ];
  return `${hero("About WaveWay", "A guide to Terengganu's islands, coastal experiences and safer marine travel.", photos.about, "About Us")}
    ${section("Get to know WaveWay", "Learn how the portal supports tourists and promotes responsible marine tourism.", cards(items, 3, false))}
    ${callout("Travel responsibly", "Follow marine park rules, respect wildlife and keep beaches free of litter.", "Explore islands", "#island")}
    ${footer()}`;
}
const aboutDetails = {
  background: { title: "Why WaveWay exists", crumb: "About Us / Background", intro: "Island, transport, activity and budget information is often scattered. WaveWay brings it together so tourists can plan without jumping between sources.", heading: "Background", cards: [
    ["The challenge", "Information on boats, costs and places to stay can be hard to compare."],
    ["Who it serves", "Local and international travellers, including students, families and budget-conscious visitors."],
    ["Our opportunity", "Promote Terengganu's coastal destinations while encouraging responsible travel."]
  ] },
  objectives: { title: "What WaveWay aims to achieve", crumb: "About Us / Objectives", intro: "The project focuses on trip planning, maritime safety awareness and access for international travellers.", heading: "Objectives", cards: [
    ["Save planning time", "Make costs, destinations and boat information easier to compare."],
    ["Raise safety awareness", "Offer practical guidance on conditions, precautions and emergencies."],
    ["Welcome international visitors", "Provide one starting point for people unfamiliar with Terengganu's islands."]
  ] },
  functions: { title: "What you can do on WaveWay", crumb: "About Us / Main Functions", intro: "Use the portal to plan a trip from destination research to travel preparation.", heading: "Main Functions", cards: [
    ["Explore destinations", "Find island attractions, water activities and accommodation."],
    ["Compare a trip", "Review package inclusions, estimated budget items and boat access."],
    ["Prepare for travel", "Check weather, review guidance and contact WaveWay about concerns."]
  ] }
};
function aboutDetailPage(key) {
  const item = aboutDetails[key];
  const image = key === "background" ? photos.waterActivity : key === "objectives" ? photos.reef : photos.boat;
  return `${hero(item.title, item.intro, image, item.crumb)}
    ${section(item.heading, "", cards(item.cards.map(([name, description]) => ({ name, description })), 3, false))}
    ${callout("Discover Terengganu", "Browse the island directory to put the guide into practice.", "View islands", "#island")}
    ${footer()}`;
}
function islandListingPage() {
  const items = islands.map(item => ({ name: item.name, description: item.description, image: item.image, kicker: item.place, href: `#${item.id}` }));
  const rows = islands.map(item => [item.name, item.jetty, "Confirm with operator"]);
  return `${hero("Explore the Islands", "Compare destinations, attractions, accommodation and boat access across Terengganu.", photos.islandHero, "Island")}
    ${section("Island directory", "Choose a destination to see travel tips, boat and jetty information, and places to stay.", islandSlider(items))}
    ${section("Boating & Jetties", "Departure times vary by route, season and operator. The wireframe does not show a live timetable.", table(["Destination", "Departure point", "Schedule"], rows), "section-soft")}
    ${callout("Plan for changing sea conditions", "Check the forecast and allow extra time for transfers.", "Weather & safety", "#safety")}
    ${footer()}`;
}
function islandDetailPage(key) {
  const item = islands.find(island => island.id === key);
  const rows = [[item.jetty, "Operator confirmation required", "Request a quote"]];
  return `${hero(item.name, item.description, photos.sea, `Island / ${item.name}`, { label: "Plan your island trip", href: "#package" })}
    ${section("Island overview", "", cards([
      { name: "Location", description: item.place.toUpperCase() },
      { name: "Main attractions", description: item.attractions },
      { name: "Accommodation", description: item.accommodation }
    ], 3, false))}
    ${section("Boat & jetty information", "Schedule and fares are not live. Confirm details with your boat operator.", table(["Departure point", "Outbound & return schedule", "Estimated fare"], rows), "section-soft")}
    ${section("Gallery & traveler reviews", "", `<div class="review-layout"><div><img class="review-image" src="${item.image}" alt="${item.name} shoreline" loading="lazy"><h3 class="section-title" style="font-size:11px;margin-top:6px">Specialty</h3><p class="section-copy">${item.attractions}, peaceful beaches and island time.</p></div><div class="review-copy"><h3 class="section-title" style="font-size:11px">Traveler reviews</h3><p>${item.name} is a popular destination for its clear waters, island scenery and welcoming local operators. Visitors can compare boat access, stays and activities before travelling.</p><p>Check current conditions and confirm transport arrangements with your operator before departure.</p></div></div>`)}
    ${callout("Travel tip", "Confirm the last boat, carry water and check the forecast before departure.", "Maritime safety", "#safety")}
    ${footer()}`;
}
function activityListingPage() {
  const items = activities.map(item => ({ name: item.name, description: item.description, image: item.image, kicker: "Water activity", href: `#${item.id}` }));
  return `${hero("Find Your Next Activity", "From calm shoreline paddles to guided dives, choose an outing that suits your confidence and interests.", photos.activityHero, "Activity")}
    ${section("Water activities", "Compare what to bring, where to go and what to check before you leave.", cards(items, 3))}
    ${callout("Before you enter the water", "Choose a suitable operator, check conditions and review basic water safety.", "Water safety", "#water-safety")}
    ${footer()}`;
}
function activityDetailPage(key) {
  const item = activities.find(activity => activity.id === key);
  return `${hero(item.name, item.description, item.image, `Activity / ${item.name}`)}
    ${section("Activity at a glance", "", cards([
      { name: "What to bring", description: item.bring },
      { name: "Experience & conditions", description: item.conditions.toUpperCase() },
      { name: "Where to try it", description: item.where }
    ], 3, false))}
    ${section("How to prepare", "Check age, ability and equipment requirements with the activity provider before booking.", cards([
      { kicker: "01 · Before you book", name: "Check requirements", description: "Ask a guide about entry points and check water clarity." },
      { kicker: "02 · At the site", name: "Listen to the briefing", description: "Listen to the briefing, check your equipment and stay within the marked area." },
      { kicker: "03 · Explore the activity", name: "Follow local guidance", description: "A destination video can be added here once its YouTube link is verified." }
    ], 3, false), "section-soft")}
    ${callout("Stay safe on the water", "Follow advice from local guides and postpone if conditions are unsafe.", "View water safety", "#water-safety")}
    ${footer()}`;
}
function packageListingPage() {
  const items = packages.map(item => ({ name: item.name, description: item.description, image: item.image, kicker: item.kicker, href: `#${item.id}` }));
  return `${hero("Compare Trip Packages", "Review activities, trip length, stays and budget items before choosing a package.", photos.packageHero, "Package")}
    ${section("Sample trip packages", "These are sample itineraries for comparison. Confirm current availability and prices with the operator.", cards(items, 3))}
    ${section("Compare before you book", "All trips shown are sample itineraries.", table(["Package", "Duration", "Budget items"], packages.map(item => [item.name, item.duration, item.included])), "section-soft")}
    ${footer()}`;
}
function packageDetailPage(key) {
  const item = packages.find(pkg => pkg.id === key);
  const itinerary = item.id === "kapas-day-escape"
    ? [["Morning", "Meet at Marang Jetty and transfer to Kapas."], ["Midday", "Beach time and optional snorkeling."], ["Afternoon", "Return boat to Marang."]]
    : [["Day 1", "Transfer and check in."], ["Day 2", "Join the planned activity or spend time at the beach."], ["Day 3", "Check out and take the return boat."]];
  return `${hero(item.name, `${item.description} Sample itinerary.`, item.image, `Package / ${item.name}`)}
    ${section("Package details", "", cards([
      { name: "Duration", description: item.duration },
      { name: "Activities included", description: item.included },
      { name: "Accommodation", description: item.accommodation }
    ], 3, false))}
    ${section("Sample itinerary", "Timing and inclusions are subject to operator confirmation.", table(["When", "Plan"], itinerary), "section-soft")}
    ${callout("Estimate your budget", "Compare transfers, equipment and meals. Request an itemized quote from the operator.", "Compare packages", "#package")}
    ${footer()}`;
}
const coastalLocations = [
  { name: "Kuala Terengganu", latitude: 5.3302, longitude: 103.1408 },
  { name: "Marang / Kapas", latitude: 5.2056, longitude: 103.2059 },
  { name: "Kuala Besut / Perhentian", latitude: 5.8325, longitude: 102.5590 },
  { name: "Dungun / Tenggol", latitude: 4.7767, longitude: 103.4167 }
];

function weatherIcon(code) {
  if (code === 0) return "☀";
  if (code <= 3) return "⛅";
  if (code <= 48) return "☁";
  if (code >= 51 && code <= 67) return "🌦";
  if (code >= 71 && code <= 77) return "❄";
  if (code >= 80 && code <= 82) return "🌧";
  if (code >= 95) return "⛈";
  return "☁";
}

function weatherForecastMarkup(compact = false) {
  return `<div class="weather-toolbar">
      <label for="weather-location">Pilih kawasan / Select area
        <select id="weather-location">${coastalLocations.map((location, index) => `<option value="${index}">${location.name}</option>`).join("")}</select>
      </label>
      <span class="weather-updated" id="weather-updated">Loading forecast… / Memuatkan ramalan…</span>
    </div>
    <div class="forecast-grid" id="weather-forecast" aria-live="polite">
      ${[["Today", "Loading", "--", "--", "--"], ["Day 2", "Loading", "--", "--", "--"], ["Day 3", "Loading", "--", "--", "--"], ["Day 4", "Loading", "--", "--", "--"], ["Day 5", "Loading", "--", "--", "--"]].map((day, index) => `<article class="forecast-card ${index === 0 ? "today" : ""}"><span class="forecast-date">${day[0]}</span><span class="forecast-icon">☁</span><span class="forecast-temp">${day[2]}°C</span><p>Rain: ${day[3]}%</p><p>Wind: ${day[4]} km/h</p><span class="forecast-status">Forecast loading</span></article>`).join("")}
    </div>
    ${!compact ? `<div class="official-links" style="margin-top:12px"><a href="https://www.met.gov.my/" target="_blank" rel="noopener noreferrer">MET Malaysia ↗</a><a href="https://www.mymarine.gov.my/" target="_blank" rel="noopener noreferrer">MyMarine / MD ↗</a><a href="https://myjodc.gov.my/" target="_blank" rel="noopener noreferrer">MyJODC Marine Data ↗</a></div>` : ""}`;
}

function weatherWarningsMarkup() {
  return `<div class="warning-grid">
      <article class="warning-card"><span class="warning-level">NORMAL</span><h3>General sea warning</h3><p>Check MET Malaysia and MyMarine before every trip. An absence of a posted warning does not guarantee calm conditions.</p></article>
      <article class="warning-card"><span class="warning-level yellow">CAUTION</span><h3>Wind, rain or thunderstorm</h3><p>Reduce exposure, wear a life jacket and postpone small-boat travel if winds strengthen or visibility becomes poor.</p></article>
      <article class="warning-card"><span class="warning-level red">DANGER</span><h3>Strong winds or rough seas</h3><p>Do not depart. Return to shore when safe if the crew or authorities advise. Call 999 for immediate rescue.</p></article>
    </div>`;
}

function weatherAlertsMarkup() {
  return `<div class="container">
      <div class="weather-alert danger"><span class="weather-alert-icon">!</span><div><h3>Before travelling: verify active official notices</h3><p>Forecast automation is an extra guide, not an official warning. Confirm strong-wind, thunderstorm and monsoon notices through MET Malaysia or MyMarine.</p></div></div>
      <div class="weather-alert"><span class="weather-alert-icon">i</span><div><h3>Travel decision rule</h3><p>Small-craft operators must follow official marine warnings and their own vessel limits. If weather changes, postpone or return safely.</p></div></div>
    </div>`;
}

function safetyPage() {
  const items = safetyGuides.map(item => ({ name: item.name, description: item.description, image: item.image, href: `#${item.id}` }));
  return `${hero("Maritime Safety Guidelines", "Ask about WaveWay, share feedback or report a marine issue.", photos.sea, "Maritime Safety Guidelines")}
    ${section("Safety guides", "Review both guides before travelling or joining an activity.", cards(items, 2))}
    ${section("Marine weather forecast", "Ramalan cuaca terma, hujan, angin dan ombak untuk kawasan pantai Terengganu.", weatherForecastMarkup())}
    ${section("Weather & sea warnings", "Use these levels as practical guidance. Always follow the latest official warning.", weatherWarningsMarkup(), "section-soft")}
    ${section("Report environmental pollution", "For suspected sea or coastal pollution, record the location and details, then submit the report to the Department of Environment (JAS).", `<div class="report-layout">
      <form class="report-form" id="pollution-report">
        <h2 class="section-title">Pollution report details</h2>
        <div class="form-grid">
          <div class="form-field"><label for="report-type">Type of pollution</label><select id="report-type" name="type" required><option value="">Choose a type</option><option>Oil or chemical spill</option><option>Water pollution or unusual colour</option><option>Illegal dumping or waste</option><option>Dead fish or marine wildlife</option><option>Other environmental issue</option></select></div>
          <div class="form-field"><label for="report-time">Date and time observed</label><input id="report-time" name="time" type="datetime-local" required></div>
          <div class="form-field wide"><label for="report-location">Location</label><input id="report-location" name="location" placeholder="Island, beach, jetty or nearest landmark" required></div>
          <div class="form-field wide"><label for="report-details">What did you observe?</label><textarea id="report-details" name="details" placeholder="Describe the pollution and any immediate risk." required></textarea></div>
        </div>
        <button class="button" type="submit" style="margin-top:9px">Prepare report →</button>
        <p class="status" id="pollution-status" role="status" aria-live="polite"></p>
      </form>
      <aside class="report-side"><h3>Submit to Jabatan Alam Sekitar</h3><p>The official JAS eAduan portal accepts reports of environmental pollution, including water pollution, oil spills and fish deaths.</p><a href="https://eaduan.doe.gov.my/" target="_blank" rel="noopener noreferrer">Open official JAS eAduan ↗</a><p style="margin-top:10px">This WaveWay demo does not transmit reports or personal information. Submit your details directly through the official portal.</p></aside>
    </div>`)}
    ${section("Emergency at sea", "", `<div class="emergency-box"><div><h3>Immediate danger or urgent rescue needed?</h3><p>Alert the boat crew or lifeguard and call Malaysia's emergency number. Do not wait to submit an online report.</p></div><a class="button" href="tel:999">Call 999</a></div>`)}
    ${footer()}`;
}
const safetyDetails = {
  "water-safety": {
    title: "Water Safety", breadcrumb: "Maritime Safety Guidelines / Water Safety", description: "Simple precautions for a safer day on or near the water.",
    section: "Water safety checklist",
    cards: [["On the boat", "Wear a properly fitted life jacket and follow the crew's instructions."], ["In the water", "Use designated areas, stay with a buddy and avoid unfamiliar currents."], ["Protect the reef", "Do not touch coral, feed wildlife or leave rubbish behind."]],
    emergency: "If there is an immediate danger, call 999."
  },
  "weather-emergencies": {
    title: "Weather & Emergencies", breadcrumb: "Maritime Safety Guidelines / Weather & Emergencies", description: "Know when to delay travel and how to ask for urgent assistance.",
    section: "Weather and emergency checklist",
    cards: [["Before departure", "Check official weather and marine advisories and confirm with your operator."], ["When conditions change", "Postpone travel or leave the water if instructed. Follow local guidance."], ["If there is an emergency", "Alert local responders. Share your location, the situation and the number of people affected."]],
    emergency: "If there is an immediate danger, contact local emergency services."
  }
};
function safetyDetailPage(key) {
  const item = safetyDetails[key];
  return `${hero(item.title, item.description, key === "water-safety" ? photos.lifejacket : photos.boat, item.breadcrumb)}
    ${section(item.section, "", cards(item.cards.map(([name, description]) => ({ name, description })), 3, false))}
    ${key === "weather-emergencies" ? `<div class="section">${weatherAlertsMarkup()}</div>${section("5-day coastal outlook", "Automatic forecast for the selected Terengganu coastal area.", weatherForecastMarkup(true), "section-soft")}${section("Maritime safety warnings", "Practical action levels for boats, islands and water activities.", weatherWarningsMarkup())}` : ""}
    ${callout("Emergency assistance", item.emergency, "Contact us", "#contact")}
    ${footer()}`;
}
function contactPage() {
  return `${hero("How can we help?", "Prepare for your trip, understand coastal conditions and know what to do if something goes wrong.", "", "Contact Us")}
    ${section("", "", `<div class="contact-layout">
      <form class="contact-form" id="contact-form"><h2 class="section-title">Send us a message</h2>
        <div class="form-grid">
          <div class="form-field"><label for="contact-name">Name</label><input id="contact-name" name="name" placeholder="Your full name" required></div>
          <div class="form-field"><label for="contact-email">Email</label><input id="contact-email" name="email" type="email" placeholder="you@example.com" required></div>
          <div class="form-field wide"><label for="contact-topic">Topic</label><select id="contact-topic" name="topic"><option>Select: Question / Website feedback / Marine issue</option><option>Question</option><option>Website feedback</option><option>Marine issue</option></select></div>
          <div class="form-field wide"><label for="contact-location">Location (for marine issues)</label><input id="contact-location" name="location" placeholder="Island, jetty or nearest landmark"></div>
          <div class="form-field wide"><label for="contact-message">Message</label><textarea id="contact-message" name="message" placeholder="Tell us what happened or how we can help." required></textarea></div>
        </div><button class="button" type="submit" style="margin-top:9px">Submit message →</button><p class="status" id="contact-status" role="status" aria-live="polite"></p>
      </form>
      <aside class="contact-side"><h3>Marine issue reports</h3><p>Include the location, date, time and a short description. Reports are intended for triage to the relevant government agency.</p><h3>Contact details</h3><p>Official administrator contact details are pending.</p><strong style="color:var(--navy);font-size:9px">For immediate danger in Malaysia, call 999.</strong></aside>
    </div>`)}
    ${footer()}`;
}

const pageRenderers = {
  home: homePage,
  about: aboutPage,
  island: islandListingPage,
  activity: activityListingPage,
  package: packageListingPage,
  safety: safetyPage,
  contact: contactPage,
  background: () => aboutDetailPage("background"),
  objectives: () => aboutDetailPage("objectives"),
  functions: () => aboutDetailPage("functions"),
  redang: () => islandDetailPage("redang"),
  perhentian: () => islandDetailPage("perhentian"),
  kapas: () => islandDetailPage("kapas"),
  tenggol: () => islandDetailPage("tenggol"),
  snorkeling: () => activityDetailPage("snorkeling"),
  "scuba-diving": () => activityDetailPage("scuba-diving"),
  kayaking: () => activityDetailPage("kayaking"),
  "kapas-day-escape": () => packageDetailPage("kapas-day-escape"),
  "redang-reef-retreat": () => packageDetailPage("redang-reef-retreat"),
  "perhentian-family-getaway": () => packageDetailPage("perhentian-family-getaway"),
  "water-safety": () => safetyDetailPage("water-safety"),
  "weather-emergencies": () => safetyDetailPage("weather-emergencies")
};
const app = document.querySelector("#app");
const navigation = document.querySelector("#site-nav");
const menuToggle = document.querySelector(".menu-toggle");
let slideshowTimer = null;
let weatherRequestId = 0;

async function loadCoastalWeather(locationIndex = 0) {
  const location = coastalLocations[locationIndex];
  const forecastGrid = document.querySelector("#weather-forecast");
  const updated = document.querySelector("#weather-updated");
  if (!forecastGrid || !updated) return;

  const requestId = ++weatherRequestId;
  updated.textContent = "Updating forecast… / Mengemas kini ramalan…";
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FKuala_Lumpur&forecast_days=5`;
  const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${location.latitude}&longitude=${location.longitude}&daily=wave_height_max,wave_period_max&timezone=Asia%2FKuala_Lumpur&forecast_days=5`;

  try {
    const [weatherResponse, marineResponse] = await Promise.all([
      fetch(weatherUrl),
      fetch(marineUrl).catch(() => null)
    ]);
    if (!weatherResponse.ok) throw new Error("Weather service unavailable");
    const weather = await weatherResponse.json();
    let marine = null;
    if (marineResponse && marineResponse.ok) marine = await marineResponse.json();
    if (requestId !== weatherRequestId) return;

    const days = weather.daily.time.slice(0, 5);
    forecastGrid.innerHTML = days.map((date, index) => {
      const code = weather.daily.weather_code[index];
      const max = Math.round(weather.daily.temperature_2m_max[index]);
      const min = Math.round(weather.daily.temperature_2m_min[index]);
      const rain = weather.daily.precipitation_probability_max[index];
      const wind = Math.round(weather.daily.wind_speed_10m_max[index]);
      const wave = marine?.daily?.wave_height_max?.[index];
      const waveText = Number.isFinite(wave) ? `${wave.toFixed(1)} m` : "Check source";
      let status = "Suitable - check notice";
      let statusClass = "";
      if (wave >= 2.5 || wind >= 40) {
        status = "Unsafe for small craft";
        statusClass = "unsafe";
      } else if (wave >= 1.5 || wind >= 25 || rain >= 70) {
        status = "Caution - monitor";
        statusClass = "caution";
      }
      const dateLabel = index === 0 ? "Today" : new Intl.DateTimeFormat("en-MY", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kuala_Lumpur" }).format(new Date(`${date}T12:00:00+08:00`));
      return `<article class="forecast-card ${index === 0 ? "today" : ""}">
        <span class="forecast-date">${dateLabel}</span>
        <span class="forecast-icon" aria-hidden="true">${weatherIcon(code)}</span>
        <span class="forecast-temp">${max}° / ${min}°C</span>
        <p>Rain chance: ${rain ?? "--"}%</p>
        <p>Wind gust: ${wind} km/h</p>
        <p>Wave height: ${waveText}</p>
        <span class="forecast-status ${statusClass}">${status}</span>
      </article>`;
    }).join("");
    const now = new Intl.DateTimeFormat("en-MY", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kuala_Lumpur" }).format(new Date());
    updated.textContent = `Updated ${now} · Open-Meteo forecast · Verify with MET Malaysia`;
  } catch (error) {
    if (requestId !== weatherRequestId) return;
    forecastGrid.innerHTML = `<article class="forecast-card" style="grid-column:1/-1"><h3 class="section-title" style="font-size:11px">Forecast currently unavailable</h3><p class="section-copy" style="margin:5px 0 0">The live weather service could not be reached. Check MET Malaysia and MyMarine before travelling.</p></article>`;
    updated.textContent = "Live forecast unavailable · Open official marine notices";
  }
}

function initSafetyWeather() {
  const locationSelect = document.querySelector("#weather-location");
  if (!locationSelect) return;
  locationSelect.addEventListener("change", () => loadCoastalWeather(Number(locationSelect.value)));
  loadCoastalWeather(Number(locationSelect.value));
}

function render() {
  if (slideshowTimer !== null) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }
  const route = location.hash.slice(1) || "home";
  const renderPage = pageRenderers[route] || homePage;
  app.innerHTML = renderPage();
  document.title = `${route === "home" ? "Discover Your Terengganu Escape" : app.querySelector("h1")?.textContent || "WaveWay"} | WaveWay`;
  navigation.querySelectorAll("a").forEach(link => link.classList.toggle("active", link.hash === `#${route}`));
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
  const videoFrame = app.querySelector(".video-frame");
  if (route === "home" && location.protocol === "file:" && videoFrame) {
    const slides = [
      { image: "assets/hero-boat.jpg", alt: "A boat beside a tropical island in Terengganu" },
      { image: "assets/island-beach.jpg", alt: "A tropical island beach" },
      { image: "assets/water-activities.jpg", alt: "Visitors enjoying water activities" },
      { image: "assets/maritime-safety.jpg", alt: "Safety equipment on a boat" }
    ];
    const slideshow = document.createElement("div");
    slideshow.className = "video-slideshow";
    slideshow.innerHTML = `<img src="${slides[0].image}" alt="${slides[0].alt}"><span class="slide-caption" aria-live="polite">1 / ${slides.length}</span><button class="slideshow-toggle" type="button" aria-pressed="true">Pause slideshow</button>`;
    videoFrame.replaceWith(slideshow);
    const slideImage = slideshow.querySelector("img");
    const caption = slideshow.querySelector(".slide-caption");
    const toggle = slideshow.querySelector(".slideshow-toggle");
    let slideIndex = 0;
    const advanceSlide = () => {
      slideIndex = (slideIndex + 1) % slides.length;
      slideImage.src = slides[slideIndex].image;
      slideImage.alt = slides[slideIndex].alt;
      caption.textContent = `${slideIndex + 1} / ${slides.length}`;
    };
    const startSlideshow = () => {
      slideshowTimer = window.setInterval(advanceSlide, 3500);
    };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    toggle.setAttribute("aria-pressed", String(!reducedMotion));
    toggle.textContent = reducedMotion ? "Play slideshow" : "Pause slideshow";
    if (!reducedMotion) startSlideshow();
    toggle.addEventListener("click", () => {
      if (slideshowTimer !== null) {
        clearInterval(slideshowTimer);
        slideshowTimer = null;
        toggle.textContent = "Play slideshow";
        toggle.setAttribute("aria-pressed", "false");
      } else {
        startSlideshow();
        toggle.textContent = "Pause slideshow";
        toggle.setAttribute("aria-pressed", "true");
      }
    });
  }
  app.querySelectorAll("[data-slider-button]").forEach(button => button.addEventListener("click", () => {
    const track = app.querySelector("#island-slider-track");
    if (track) track.scrollBy({ left: Number(button.dataset.sliderButton) * track.clientWidth * 0.85, behavior: "smooth" });
  }));
  const searchForm = document.querySelector("#quick-search");
  if (searchForm) searchForm.addEventListener("submit", event => {
    event.preventDefault();
    const query = document.querySelector("#search-input").value.trim().toLowerCase();
    const match = [...islands, ...activities, ...packages, ...safetyGuides].find(item => item.name.toLowerCase().includes(query) && query);
    const result = document.querySelector("#search-result");
    if (match) {
      result.textContent = `Showing information for ${match.name}.`;
      location.hash = `#${match.id}`;
    } else {
      result.textContent = query ? "No matching island, activity or package found. Try another search." : "Enter an island, activity or package to search.";
    }
  });
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) contactForm.addEventListener("submit", event => {
    event.preventDefault();
    document.querySelector("#contact-status").textContent = "Thank you for your comment. We will use your feedback to improve WaveWay. Demo only: this message has not been sent to a server.";
    contactForm.reset();
  });
  const pollutionForm = document.querySelector("#pollution-report");
  if (pollutionForm) pollutionForm.addEventListener("submit", event => {
    event.preventDefault();
    document.querySelector("#pollution-status").textContent = "Your report details are ready, but have not been sent. Please submit them through the official JAS eAduan portal.";
  });
  if (route === "safety" || route === "weather-emergencies") initSafetyWeather();
}
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  navigation.classList.toggle("open", !expanded);
});
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
window.addEventListener("hashchange", render);
render();
