/*
  REL WEBSITE DATA
  Everything you see on the site comes from this file.
  Edit the text, paths and links here. You do not need to touch the HTML.

  Image paths are relative to the site root, for example "assets/events/summer-cup.jpg".
  Leave an image as "" and the site shows a placeholder tile instead.
  Leave a link as "" and the button shows a small "link not set" message when clicked.
*/

// Builds placeholder roster cards. Replace the call with a real list like:
// roster: [ { ign: "Jynx", name: "Juan Dela Cruz", role: "Player", photo: "assets/players/jynx.jpg" } ]
function placeholderRoster(players, officers) {
  const list = [];
  for (let i = 1; i <= players; i++) list.push({ ign: "IGN " + i, name: "Full Name", role: "Player", photo: "" });
  for (let i = 1; i <= officers; i++) list.push({ ign: "IGN", name: "Full Name", role: "Officer", photo: "" });
  return list;
}

window.REL = {
  /* ---------- Links (Google Forms and social pages) ---------- */
  links: {
    joinPlayer: "",   // Google Form for player applications
    joinOfficer: "",  // Google Form for officer applications
    faq: "",
    shipping: "",
    contact: "",
    socials: [
      { name: "Facebook", url: "" },
      { name: "Instagram", url: "" },
      { name: "YouTube", url: "" }
    ]
  },

  /* ---------- Partner logos shown under the header ---------- */
  partners: [
    { name: "Estudyante Esports", logo: "assets/partners/estudyante-esports.png", url: "" },
    { name: "Acadarena", logo: "assets/partners/acadarena.png", url: "" }
  ],

  /* ---------- Home page slideshow ---------- */
  features: [
    { title: "Feature title one", text: "Short line about this feature.", image: "", url: "" },
    { title: "Feature title two", text: "Short line about this feature.", image: "", url: "" },
    { title: "Feature title three", text: "Short line about this feature.", image: "", url: "" }
  ],

  /* ---------- Esports titles and their teams ---------- */
  /*
    One team in a title: the Teams page opens that roster directly.
    More than one team: the title opens a team picker first (logo and name).
    Team logo "" uses the REL mascot.
  */
  games: [
    {
      id: "mlbb", name: "Mobile Legends", logo: "",
      teams: [
        { id: "heavybombers", name: "Heavybombers", logo: "", roster: [] },
        { id: "apex", name: "Apex", logo: "", roster: [] },
        { id: "santai", name: "Santai", logo: "", roster: [] },
        { id: "nagasaki", name: "Nagasaki", logo: "", roster: [] }
      ]
    },
    {
      id: "wildrift", name: "League of Legends: Wild Rift", logo: "",
      teams: [
        { id: "osiris", name: "Osiris", logo: "", roster: [] }
      ]
    },
    {
      id: "valorant", name: "Valorant", logo: "",
      teams: [
        {
          id: "aeternum", name: "Aeternum", logo: "",
          roster: [
            { ign: "LexTsuki", name: "Lex D. Paruli", role: "Player", photo: "" },
            { ign: "Inferno666", name: "Ariola, Christian Yuri V.", role: "Player", photo: "" },
            { ign: "THE Reymoo", name: "Castro, Ramoncito Rafael V.", role: "Player", photo: "" },
            { ign: "seichi", name: "Marcelo, Keith Athan", role: "Player", photo: "" },
            { ign: "Tiffany", name: "Luis Martin T. Buenvenida", role: "Player", photo: "" }
          ]
        },
        {
          id: "primus", name: "Primus", logo: "",
          roster: [
            { ign: "FoxyAkuma", name: "Lopez, Kenji A.", role: "Player", photo: "" },
            { ign: "GreenHawkMan", name: "Tanyag, Luis Victor S.", role: "Player", photo: "" },
            { ign: "shinx", name: "Blanquisco, Kurt Paulo, Galdo.", role: "Player", photo: "" },
            { ign: "paiSENn", name: "Ednilao, Ken", role: "Player", photo: "" },
            { ign: "drv", name: "GO, Stephen Andrew M.", role: "Player", photo: "" },
            { ign: "Quantum", name: "Orbeta, Jhon Kurt, De Leon", role: "Player", photo: "" },
            { ign: "Mylo", name: "Azul, William Lei Shaun C.", role: "Player", photo: "" }
          ]
        }
      ]
    },
    {
      id: "hok", name: "Honor of Kings", logo: "",
      teams: [
        { id: "hades", name: "Hades", logo: "", roster: [] }
      ]
    },
    {
      // No team name: one roster only, so the title opens the roster directly.
      id: "tekken8", name: "Tekken 8", logo: "",
      teams: [
        { id: "roster", name: "Tekken 8", logo: "", roster: [] }
      ]
    }
  ],

  /* ---------- Events ---------- */
  events: {
    // The current event. Clicking it opens "url" (Google Form or any site).
    featured: {
      title: "Featured event name", date: "Month DD, YYYY",
      text: "A short description of the current event.", image: "", url: ""
    },
    // Older events, newest first.
    past: [
      { title: "Past event name", date: "Month DD, YYYY", image: "" },
      { title: "Past event name", date: "Month DD, YYYY", image: "" },
      { title: "Past event name", date: "Month DD, YYYY", image: "" },
      { title: "Past event name", date: "Month DD, YYYY", image: "" },
      { title: "Past event name", date: "Month DD, YYYY", image: "" },
      { title: "Past event name", date: "Month DD, YYYY", image: "" }
    ]
  },

  /* ---------- Media ---------- */
  media: {
    // The latest picture from the most recent event.
    featured: { caption: "Latest event photo", image: "" },
    // All other pictures, newest first.
    items: [
      { caption: "Photo caption", image: "" },
      { caption: "Photo caption", image: "" },
      { caption: "Photo caption", image: "" },
      { caption: "Photo caption", image: "" },
      { caption: "Photo caption", image: "" },
      { caption: "Photo caption", image: "" },
      { caption: "Photo caption", image: "" },
      { caption: "Photo caption", image: "" },
      { caption: "Photo caption", image: "" }
    ]
  },

  /* ---------- About ---------- */
  about: {
    mission: "Write the league's mission here.",
    vision: "Write the league's vision here.",
    goal: "Write the league's goal here."
  },

  /* ---------- Shop ---------- */
  /*
    images: list of pictures for the product page arrows. Use "" for a placeholder.
    sizes: leave [] for items without sizes.
    form: Google Form opened by Add to Cart for this product.
  */
  products: [
    {
      id: "jersey", name: "REL Jersey", price: 1200,
      images: ["", "", ""],
      description: "The official Rizalian Esports League team jersey.",
      features: ["Full sublimation print", "Breathable fabric", "Custom name and number available"],
      sizes: ["S", "M", "L", "XL", "2XL"], form: ""
    },
    {
      id: "hoodie", name: "REL Hoodie", price: 1500,
      images: ["", ""],
      description: "A warm hoodie with the REL mascot on the back.",
      features: ["Fleece lining", "Front pocket", "Embroidered chest logo"],
      sizes: ["S", "M", "L", "XL"], form: ""
    },
    {
      id: "tee", name: "REL Shirt", price: 600,
      images: [""],
      description: "Everyday cotton shirt with the REL logo.",
      features: ["100% cotton", "Regular fit"],
      sizes: ["S", "M", "L", "XL"], form: ""
    },
    {
      id: "mousepad", name: "REL Mousepad", price: 450,
      images: ["", ""],
      description: "Large desk mat for mouse and keyboard.",
      features: ["Stitched edges", "Non-slip rubber base"],
      sizes: [], form: ""
    },
    {
      id: "lanyard", name: "REL Lanyard", price: 150,
      images: [""],
      description: "Printed lanyard for your ID or event pass.",
      features: ["Double-sided print", "Metal clip"],
      sizes: [], form: ""
    },
    {
      id: "keychain", name: "REL Keychain", price: 120,
      images: ["", ""],
      description: "Acrylic keychain of the REL mascot.",
      features: ["Double-sided print", "Metal ring"],
      sizes: [], form: ""
    }
  ]
};
