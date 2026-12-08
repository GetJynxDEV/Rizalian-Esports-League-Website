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
      id: "valorant", name: "Valorant", logo: "",
      teams: [
        { id: "blue", name: "REL Blue", logo: "", roster: placeholderRoster(5, 1) },
        { id: "gold", name: "REL Gold", logo: "", roster: placeholderRoster(5, 1) }
      ]
    },
    {
      id: "mlbb", name: "Mobile Legends: Bang Bang", logo: "",
      teams: [
        { id: "alpha", name: "REL Alpha", logo: "", roster: placeholderRoster(5, 1) },
        { id: "bravo", name: "REL Bravo", logo: "", roster: placeholderRoster(5, 1) },
        { id: "charlie", name: "REL Charlie", logo: "", roster: placeholderRoster(5, 1) }
      ]
    },
    {
      id: "dota2", name: "Dota 2", logo: "",
      teams: [
        { id: "main", name: "REL Dota 2", logo: "", roster: placeholderRoster(5, 1) }
      ]
    },
    {
      id: "codm", name: "Call of Duty: Mobile", logo: "",
      teams: [
        { id: "main", name: "REL CODM", logo: "", roster: placeholderRoster(5, 1) }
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
