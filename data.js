/*
  data.js — Emergency Vet Clinics data
  =====================================
  This is the ONLY file you (or Claude) need to touch to add, edit, or
  remove a clinic. Everything else (map, cards, sorting) reads from here
  automatically.

  HOW TO UPDATE THIS FILE
  ------------------------
  Manually:
    1. Copy one of the entries in the CLINICS array below.
    2. Paste it in as a new item (don't forget the comma between entries).
    3. Fill in the fields — see the guide under each field name below.
    4. Save, commit, and push to GitHub. The live site updates automatically
       within about a minute.

  Via Claude (easiest):
    Paste a prompt like this into any Claude conversation:
      "Here's my data.js file from my emergency vet GitHub Pages site: [paste
      file contents]. Add a new clinic: [name, address, phone, hours]. Give me
      back the full updated data.js file."
    Then replace this file's contents with what Claude gives you and push it
    to GitHub (or ask Claude to do it directly if it has access to the repo).

  FIELD GUIDE
  -----------
  name         Clinic name, shown as the card title.
  address      Full street address. This is what powers the "Get Directions"
               button — it does NOT need to be geocoded precisely.
  lat / lng    Approximate map coordinates, just for placing the pin. Doesn't
               need to be exact — directions always use the address above.
               To get better coordinates: search the address in Google Maps,
               right-click the pin, click the coordinates to copy them.
  phone        Displayed and used for the "Call" button. Any format is fine.
  hours        Plain text description of hours. Keep it short.
  open24_7     true or false — controls the "Open 24/7" badge.
  notes        Optional short note (e.g. "Walk-ins only", "Call ahead").
*/

// Reference point used to calculate "distance from home" for sorting.
// This is the approximate center of zip code 64152 (Platte County / KC Northland).
const HOME = {
  label: "Home area (64152)",
  lat: 39.1955,
  lng: -94.6942
};

const CLINICS = [
  {
    name: "Kansas City Animal Emergency",
    address: "2610 NE 60th St, Gladstone, MO 64119",
    lat: 39.2160,
    lng: -94.5490,
    phone: "(816) 492-6006",
    hours: "Mon 6pm–2am · Tue 6pm–12am · Wed 6pm–2am · Thu 6pm–2am · Fri 6pm–2am · Sat–Sun Closed",
    open24_7: false,
    notes: "Closest option to 64152. Evening/overnight hours only — call ahead."
  },
  {
    name: "BluePearl Pet Hospital – Kansas City Northland",
    address: "139 NE 91st St, Kansas City, MO 64155",
    lat: 39.2385,
    lng: -94.5401,
    phone: "(816) 759-5016",
    hours: "Mon/Tue/Fri 6pm–12am · Sat–Sun 8am–12am · Wed–Thu Closed",
    open24_7: false,
    notes: "Some listings show this location as temporarily closed — call ahead to confirm."
  },
  {
    name: "VEG ER for Pets",
    address: "6347 W 119th St, Ste H2, Overland Park, KS 66210",
    lat: 38.9107,
    lng: -94.6390,
    phone: "(913) 297-3676",
    hours: "Open 24 hours, 7 days a week",
    open24_7: true,
    notes: "Walk-ins welcome, no appointment needed."
  },
  {
    name: "BluePearl Pet Hospital – Overland Park",
    address: "11950 W 110th St, Overland Park, KS 66210",
    lat: 38.9328,
    lng: -94.6584,
    phone: "(913) 642-9563",
    hours: "Open 24 hours, 7 days a week",
    open24_7: true,
    notes: ""
  },
  {
    name: "Overland Park Veterinary Emergency & Specialty",
    address: "8301 W 163rd St, Overland Park, KS 66223",
    lat: 38.8631,
    lng: -94.6389,
    phone: "(913) 361-3800",
    hours: "Open 24 hours, 7 days a week",
    open24_7: true,
    notes: ""
  },
  {
    name: "UrgentVet Overland Park",
    address: "13713 Metcalf Ave, Overland Park, KS 66223",
    lat: 38.8830,
    lng: -94.6738,
    phone: "(913) 348-7070",
    hours: "Daily 3pm–11pm",
    open24_7: false,
    notes: "Urgent care, not overnight — for non-life-threatening issues after your regular vet closes."
  },
  {
    name: "Emergency Animal Clinic of Topeka",
    address: "5501 SW 29th St, Ste 1, Topeka, KS 66614",
    lat: 39.0173,
    lng: -95.7513,
    phone: "(785) 272-2926",
    hours: "Mon–Fri 5:30pm–midnight · Sat 12pm–midnight · Sun/holidays 8am–midnight",
    open24_7: false,
    notes: ""
  },
  {
    name: "Kansas State University Veterinary Health Center",
    address: "1800 Denison Ave, Manhattan, KS 66506",
    lat: 39.1946,
    lng: -96.5847,
    phone: "(785) 532-5690",
    hours: "Open 24 hours, 7 days a week",
    open24_7: true,
    notes: "University teaching hospital."
  },
  {
    name: "Horton Animal Hospital – Discovery",
    address: "3609 Endeavor Ave, Columbia, MO 65201",
    lat: 39.0281,
    lng: -92.3169,
    phone: "(573) 777-3609",
    hours: "Open 24 hours, 7 days a week",
    open24_7: true,
    notes: "Just outside the 120 mile radius, included as a backup option."
  }
];
