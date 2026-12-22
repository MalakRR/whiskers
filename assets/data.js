/* ============================================================
   Whiskers — data
   Clinics: real Cairo clinics, collected 18 Dec 2026 from each
   clinic's own site or its Google listing. Update the "checked"
   date whenever you re-verify. Pets, products and posts are
   sample data for the demo.
   ============================================================ */

const CLINICS = [
  {
    name: "VENN Animal Hospital",
    area: "New Cairo",
    address: "First District, Life Medical Mall, New Cairo (5th Settlement)",
    phone: "01080000657",
    hours: "Open 24 hours",
    open24: true,
    tags: ["Emergency", "Surgery", "Imaging", "Lab", "Boarding", "Grooming"],
    surgery: true,
    dental: false,
    site: "https://vennvet.com/",
    source: "vennvet.com"
  },
  {
    name: "Dr Paws — New Cairo",
    area: "New Cairo",
    address: "Banafseg 9, Al Farouk Mall, opposite Iqraa Bookstore, First Settlement",
    phone: "01008886446",
    phone2: "01117873666",
    hours: "Open 24 hours",
    open24: true,
    tags: ["Emergency", "Surgery", "Diagnostics"],
    surgery: true,
    dental: false,
    site: "https://drpaws.com.eg/en/branches/new-cairo/",
    source: "drpaws.com.eg"
  },
  {
    name: "Petzone Clinics — New Cairo",
    area: "New Cairo",
    address: "259 Street 35, Fifth District, Area 5, behind Ikhnaton School, Fifth Settlement",
    phone: "01211288882",
    hours: "Call for today's hours",
    open24: false,
    tags: ["Dental", "Orthopedic surgery", "Cardiology", "Lab", "Grooming"],
    surgery: true,
    dental: true,
    site: "https://petzoneclinics.com/",
    source: "petzoneclinics.com"
  },
  {
    name: "Pet Cure — Fifth Settlement",
    area: "New Cairo",
    address: "Zahraa Mall, 50 Street, First District, Fifth Settlement, New Cairo",
    phone: "01090980050",
    hours: "24/7 contact line",
    open24: true,
    tags: ["Emergency", "Dental", "Surgery"],
    surgery: true,
    dental: true,
    site: "https://petcureclinics.com/contact-us",
    source: "petcureclinics.com"
  },
  {
    name: "MOJO Veterinary Care",
    area: "Maadi",
    address: "Maadi, Cairo",
    phone: "01003454200",
    hours: "Open 24 hours",
    open24: true,
    tags: ["Emergency", "Boarding"],
    surgery: false,
    dental: false,
    site: "https://www.mojovetcare.com/en",
    source: "mojovetcare.com"
  },
  {
    name: "British Animal Hospital — Maadi",
    area: "Maadi",
    address: "Road 200, Building 38/40, Maadi",
    phone: "01024446423",
    phone2: "01003381597",
    hours: "Call for today's hours",
    open24: false,
    tags: ["Surgery", "Dental", "Exotic pets", "Boarding", "Grooming"],
    surgery: true,
    dental: true,
    site: "https://britishanimalhospital.com/branches/maadi-branch",
    source: "britishanimalhospital.com"
  },
  {
    name: "New York Veterinary Center",
    area: "Maadi",
    address: "25 Ahmed Kamel Street, off El Laselky Street, Maadi",
    phone: "01101160688",
    phone2: "01101160644",
    hours: "Call for today's hours",
    open24: false,
    tags: ["Surgery", "Dental", "Neutering"],
    surgery: true,
    dental: true,
    site: "https://www.nyvetclinic.com/home/",
    source: "nyvetclinic.com"
  },
  {
    name: "Pets Town Center",
    area: "Maadi",
    address: "25 Street 199, Degla, Maadi",
    phone: "01060971628",
    hours: "Call for today's hours",
    open24: false,
    tags: ["Dental", "Clinic", "Hospital"],
    surgery: false,
    dental: true,
    site: "https://petstown.org/our_services/dental-care/",
    source: "petstown.org"
  },
  {
    name: "Pet Cure — Zahraa El Maadi",
    area: "Maadi",
    address: "El Merag El Oly, 6th Neighborhood, behind Carrefour, Mahmoud Metwally Street, Tower 6016",
    phone: "01099548480",
    hours: "Call for today's hours",
    open24: false,
    tags: ["Dental", "Surgery"],
    surgery: true,
    dental: true,
    site: "https://petcureclinics.com/contact-us",
    source: "petcureclinics.com"
  },
  {
    name: "Petway Vet Center",
    area: "Nasr City",
    address: "35 Abu Dawood Al-Zahiri Street, next to Arab African Bank, off Makram Ebeid",
    phone: "01060210004",
    hours: "Call for today's hours",
    open24: false,
    tags: ["Surgery", "Imaging", "Lab", "Vaccines"],
    surgery: true,
    dental: false,
    site: "https://petwayclinic.com/contact-2/",
    source: "petwayclinic.com"
  },
  {
    name: "Vetology Veterinary Clinic",
    area: "Nasr City",
    address: "Nasr City, Cairo",
    phone: "01277121313",
    hours: "Call for today's hours",
    open24: false,
    tags: ["Surgery", "Dental", "Diagnostics"],
    surgery: true,
    dental: true,
    site: "https://localegypt.net/business/vetology-veterinary-clinic-nasr-city",
    source: "Google listing"
  },
  {
    name: "Ohana Vet Clinic",
    area: "Nasr City",
    address: "29 Sharara Buildings, Hassan Maamoun, next to Al Ahly, Nasr City",
    phone: "01069336028",
    hours: "Daily 9:00 – 21:00",
    open24: false,
    tags: ["Check-ups", "Vaccines"],
    surgery: false,
    dental: false,
    site: "https://localegypt.net/en/business/ohana-vet-clinic-nasr-city",
    source: "Google listing"
  },
  {
    name: "Scout Vet Clinic",
    area: "Nasr City",
    address: "Building 847, off Al-Mithaq Street, Mohamed Khalf, 10th District, Nasr City",
    phone: "01035868300",
    hours: "Open 24 hours",
    open24: true,
    tags: ["Emergency", "Vaccines"],
    surgery: false,
    dental: false,
    site: "https://localegypt.net/en/business/scout-vet-clinic-nasr-city",
    source: "Google listing"
  },
  {
    name: "London Pet Clinic",
    area: "Nasr City",
    address: "17 Mohamed Al-Maqref Street, from Hassan Al-Mamoun (Ahly Club), Nasr City",
    phone: "01119990327",
    phone2: "01119990328",
    hours: "Call for today's hours",
    open24: false,
    tags: ["Dental", "Check-ups"],
    surgery: false,
    dental: true,
    site: "https://londonpetclinic.wixsite.com/londonpetcliniceg/pet-dental-care",
    source: "londonpetclinic"
  },
  {
    name: "Happy Pets — Nasr City",
    area: "Nasr City",
    address: "36 Hassan Ibrahim Street, off Makram Ebeid",
    phone: "0223496202",
    hours: "24/7 emergency",
    open24: true,
    tags: ["Emergency", "Surgery", "Dental"],
    surgery: true,
    dental: true,
    site: "https://happypetseg.com/en/contact/",
    source: "happypetseg.com"
  },
  {
    name: "British Animal Hospital — Zamalek",
    area: "Other areas",
    address: "23B Ismail Mohamed Street, in front of the Faculty of Applied Arts, Zamalek",
    phone: "01007161729",
    hours: "Call for today's hours",
    open24: false,
    tags: ["Surgery", "Dental", "Out-of-hours service"],
    surgery: true,
    dental: true,
    site: "https://britishanimalhospital.com/",
    source: "britishanimalhospital.com"
  }
];

const VET_FILTERS = [
  { id: "all", label: "All clinics" },
  { id: "open24", label: "24/7 emergency" },
  { id: "Nasr City", label: "Nasr City" },
  { id: "Maadi", label: "Maadi" },
  { id: "New Cairo", label: "New Cairo" },
  { id: "surgery", label: "Surgery" },
  { id: "dental", label: "Dental" }
];

const TIPS = [
  "Cats hide pain. A cat that stops jumping or starts sleeping in a new corner is often saying something.",
  "Fresh water twice a day beats one big bowl. Most cats drink more when the water is not next to their food.",
  "Nails, ears, teeth: pick one each week instead of all three once a month. It is calmer for both of you.",
  "Hot pavements burn paws. If the ground is too hot for your palm, it is too hot for a walk.",
  "A new collar needs two fingers of room underneath, and a check that the tag still reads clearly."
];

const PRODUCTS = [
  { id: "p1", name: "Grain-free chicken kibble, 2 kg", brand: "Pawly", price: 640, cat: "Essentials", art: "🥣" },
  { id: "p2", name: "Salmon wet food, 12 pouches", brand: "Miso Pet", price: 420, cat: "Essentials", art: "🐟" },
  { id: "p3", name: "Dental chews, 14 pack", brand: "Bright Bite", price: 180, cat: "Essentials", art: "🦴" },
  { id: "p4", name: "Soft mesh harness", brand: "Walkwell", price: 350, cat: "Style", art: "🦺" },
  { id: "p5", name: "Bow tie collar", brand: "Whiskers Studio", price: 220, cat: "Style", art: "🎀" },
  { id: "p6", name: "Cave bed, washable", brand: "Nook", price: 890, cat: "Style", art: "🛏️" },
  { id: "p7", name: "Smart GPS collar (pre-order)", brand: "Whiskers", price: 2400, cat: "Tech", art: "📡" },
  { id: "p8", name: "Automatic feeder, 4 L", brand: "Pawly", price: 1750, cat: "Tech", art: "⏲️" },
  { id: "p9", name: "Pet camera with treat toss", brand: "Nook", price: 2100, cat: "Tech", art: "📷" },
  { id: "p10", name: "Clumping litter, 10 L", brand: "Pawly", price: 260, cat: "Essentials", art: "🧴" },
  { id: "p11", name: "Travel carrier, airline size", brand: "Nook", price: 720, cat: "Style", art: "🧳" },
  { id: "p12", name: "Dental kit: brush and paste", brand: "Bright Bite", price: 240, cat: "Essentials", art: "🪥" }
];

const FIRST_AID = [
  {
    title: "CPR for a cat or dog",
    body: `<p>Only start CPR if your pet is not breathing and you cannot feel a heartbeat.</p>
      <ol>
        <li>Lay them on their right side on a firm surface.</li>
        <li>Place your hands over the widest part of the chest and press down about a third of the chest depth, 100 to 120 times a minute.</li>
        <li>Give 2 rescue breaths after every 30 compressions, closing the mouth and breathing into the nose.</li>
        <li>Keep going and get someone to call the nearest open clinic while you do it.</li>
      </ol>
      <p>Small pets need one hand, large dogs need two. Swap the person compressing every two minutes if you can.</p>`
  },
  {
    title: "Choking",
    body: `<p>Signs: pawing at the mouth, gagging, a high-pitched noise, blue gums.</p>
      <ol>
        <li>Open the mouth and look. Only pull out what you can see, never push your fingers down blindly.</li>
        <li>Small pets: hold back legs up and give 5 firm taps between the shoulder blades.</li>
        <li>Large dogs: 5 sharp pushes just behind the last rib, like a Heimlich manoeuvre.</li>
        <li>Go to a vet even if the object comes out, because the throat can be damaged.</li>
      </ol>`
  },
  {
    title: "Foods that are toxic",
    body: `<p>Keep these away from cats and dogs:</p>
      <ul>
        <li>Chocolate, coffee and anything with caffeine</li>
        <li>Grapes and raisins</li>
        <li>Onions, garlic, leeks and chives</li>
        <li>Xylitol, the sweetener in sugar-free gum and some peanut butters</li>
        <li>Alcohol, and raw bread dough</li>
        <li>Macadamia nuts</li>
      </ul>
      <p>If any of these were eaten, call a vet with the amount and the time. Do not wait for symptoms.</p>`
  },
  {
    title: "Cleaning a wound",
    body: `<ol>
        <li>Stay calm and muzzle a frightened dog with a soft strip of fabric if you need to.</li>
        <li>For bleeding, press a clean cloth on the wound for 3 to 5 minutes without lifting it to check.</li>
        <li>Rinse a dirty wound with clean saline or cool water. Skip alcohol and hydrogen peroxide, they damage tissue.</li>
        <li>Cover it loosely and go to a vet the same day, especially for a bite or a deep cut.</li>
      </ol>`
  },
  {
    title: "Heatstroke",
    body: `<p>Heavy panting, drooling, wobbling or collapse in hot weather is an emergency.</p>
      <ol>
        <li>Move them to shade and pour cool, not icy, water over the belly, paws and neck.</li>
        <li>Offer small sips of water.</li>
        <li>Drive to a clinic while cooling them in the car. Heatstroke damages organs within minutes.</li>
      </ol>`
  }
];

const ADOPT = [
  { id: "a1", name: "Zizi", kind: "Cat", age: "1 year", shelter: "Maadi Shelter Friends", area: "Maadi", art: "🐈", note: "Talks to everyone who walks past, sleeps on shoulders." },
  { id: "a2", name: "Biscuit", kind: "Dog", age: "3 years", shelter: "New Cairo Rescue", area: "New Cairo", art: "🐕", note: "Knows sit and paw, walks nicely on a lead, scared of scooters." },
  { id: "a3", name: "Olive", kind: "Cat", age: "4 months", shelter: "Nasr City Cat Rescue", area: "Nasr City", art: "🐱", note: "Found in a garage with her brothers. Playful, needs a calm home." },
  { id: "a4", name: "Simba", kind: "Dog", age: "6 years", shelter: "Maadi Shelter Friends", area: "Maadi", art: "🐶", note: "Older gentleman, good with children, would rather nap than run." }
];

const LOST = [
  { title: "Grey tabby, answers to Mocha", area: "Nasr City, 10th district", when: "Missing since 16 Dec", body: "Grey with a white chin, no collar, very friendly. Please call rather than chase, he spooks easily." },
  { title: "Found: small black cat, green eyes", area: "Maadi, Degla", when: "Found 17 Dec", body: "Sitting in a building entrance for two days. Fed and safe with a neighbour for now. Proof of ownership needed." }
];

const FEED = [
  { who: "Nour", when: "2 hours ago", body: "First week with a rescue kitten and the AI helper talked me through the 3 am worry. Turns out she just wanted a warmer bed." },
  { who: "Omar", when: "Yesterday", body: "The clinic filter for 24/7 saved us. Scout in Nasr City took my dog at 1 am and he is fine now." },
  { who: "Dina", when: "2 days ago", body: "Anyone else's cat obsessed with the tap? Mine ignores the fountain I bought and drinks from the sink." }
];
