/* ============================================================
   Whiskers — data
   Clinics: real Egyptian clinics. The 16 Cairo ones were collected
   18 Dec 2026 from each clinic's own site or its Google listing;
   the rest were collected 22 Dec 2026, each with the source it came
   from. Update the "checked" date whenever you re-verify.
   Pets, products and posts are sample data for the demo.
   ============================================================ */

const CLINICS = [
  {
    name: "VENN Animal Hospital",
    city: "Cairo",
    area: "New Cairo",
    address: "First District, Life Medical Mall, New Cairo (5th Settlement)",
    phones: ["01080000657"],
    hours: "Open 24 hours", open24: true, mobile: false,
    tags: ["Emergency", "Surgery", "Imaging", "Lab", "Boarding", "Grooming"], surgery: true, dental: false,
    species: [], speciesNote: "",
    site: "https://vennvet.com/", source: "https://vennvet.com/", sourceType: ""
  },
  {
    name: "Dr Paws — New Cairo",
    city: "Cairo",
    area: "New Cairo",
    address: "Banafseg 9, Al Farouk Mall, opposite Iqraa Bookstore, First Settlement",
    phones: ["01008886446", "01117873666"],
    hours: "Open 24 hours", open24: true, mobile: false,
    tags: ["Emergency", "Surgery", "Diagnostics"], surgery: true, dental: false,
    species: [], speciesNote: "",
    site: "https://drpaws.com.eg/en/branches/new-cairo/", source: "https://drpaws.com.eg/en/branches/new-cairo/", sourceType: ""
  },
  {
    name: "Petzone Clinics — New Cairo",
    city: "Cairo",
    area: "New Cairo",
    address: "259 Street 35, Fifth District, Area 5, behind Ikhnaton School, Fifth Settlement",
    phones: ["01211288882"],
    hours: "Call for today's hours", open24: false, mobile: false,
    tags: ["Dental", "Orthopedic surgery", "Cardiology", "Lab", "Grooming"], surgery: true, dental: true,
    species: [], speciesNote: "",
    site: "https://petzoneclinics.com/", source: "https://petzoneclinics.com/", sourceType: ""
  },
  {
    name: "Pet Cure — Fifth Settlement",
    city: "Cairo",
    area: "New Cairo",
    address: "Zahraa Mall, 50 Street, First District, Fifth Settlement, New Cairo",
    phones: ["01090980050"],
    hours: "24/7 contact line", open24: true, mobile: false,
    tags: ["Emergency", "Dental", "Surgery"], surgery: true, dental: true,
    species: [], speciesNote: "",
    site: "https://petcureclinics.com/contact-us", source: "https://petcureclinics.com/contact-us", sourceType: ""
  },
  {
    name: "MOJO Veterinary Care",
    city: "Cairo",
    area: "Maadi",
    address: "Maadi, Cairo",
    phones: ["01003454200"],
    hours: "Open 24 hours", open24: true, mobile: false,
    tags: ["Emergency", "Boarding"], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "https://www.mojovetcare.com/en", source: "https://www.mojovetcare.com/en", sourceType: ""
  },
  {
    name: "British Animal Hospital — Maadi",
    city: "Cairo",
    area: "Maadi",
    address: "Road 200, Building 38/40, Maadi",
    phones: ["01024446423", "01003381597"],
    hours: "Call for today's hours", open24: false, mobile: false,
    tags: ["Surgery", "Dental", "Exotic pets", "Boarding", "Grooming"], surgery: true, dental: true,
    species: [], speciesNote: "",
    site: "https://britishanimalhospital.com/branches/maadi-branch", source: "https://britishanimalhospital.com/branches/maadi-branch", sourceType: ""
  },
  {
    name: "New York Veterinary Center",
    city: "Cairo",
    area: "Maadi",
    address: "25 Ahmed Kamel Street, off El Laselky Street, Maadi",
    phones: ["01101160688", "01101160644"],
    hours: "Call for today's hours", open24: false, mobile: false,
    tags: ["Surgery", "Dental", "Neutering"], surgery: true, dental: true,
    species: [], speciesNote: "",
    site: "https://www.nyvetclinic.com/home/", source: "https://www.nyvetclinic.com/home/", sourceType: ""
  },
  {
    name: "Pets Town Center",
    city: "Cairo",
    area: "Maadi",
    address: "25 Street 199, Degla, Maadi",
    phones: ["01060971628"],
    hours: "Call for today's hours", open24: false, mobile: false,
    tags: ["Dental", "Clinic", "Hospital"], surgery: false, dental: true,
    species: [], speciesNote: "",
    site: "https://petstown.org/our_services/dental-care/", source: "https://petstown.org/our_services/dental-care/", sourceType: ""
  },
  {
    name: "Pet Cure — Zahraa El Maadi",
    city: "Cairo",
    area: "Maadi",
    address: "El Merag El Oly, 6th Neighborhood, behind Carrefour, Mahmoud Metwally Street, Tower 6016",
    phones: ["01099548480"],
    hours: "Call for today's hours", open24: false, mobile: false,
    tags: ["Dental", "Surgery"], surgery: true, dental: true,
    species: [], speciesNote: "",
    site: "https://petcureclinics.com/contact-us", source: "https://petcureclinics.com/contact-us", sourceType: ""
  },
  {
    name: "Petway Vet Center",
    city: "Cairo",
    area: "Nasr City",
    address: "35 Abu Dawood Al-Zahiri Street, next to Arab African Bank, off Makram Ebeid",
    phones: ["01060210004"],
    hours: "Call for today's hours", open24: false, mobile: false,
    tags: ["Surgery", "Imaging", "Lab", "Vaccines"], surgery: true, dental: false,
    species: [], speciesNote: "",
    site: "https://petwayclinic.com/contact-2/", source: "https://petwayclinic.com/contact-2/", sourceType: ""
  },
  {
    name: "Vetology Veterinary Clinic",
    city: "Cairo",
    area: "Nasr City",
    address: "Nasr City, Cairo",
    phones: ["01277121313"],
    hours: "Call for today's hours", open24: false, mobile: false,
    tags: ["Surgery", "Dental", "Diagnostics"], surgery: true, dental: true,
    species: [], speciesNote: "",
    site: "https://localegypt.net/business/vetology-veterinary-clinic-nasr-city", source: "https://localegypt.net/business/vetology-veterinary-clinic-nasr-city", sourceType: ""
  },
  {
    name: "Ohana Vet Clinic",
    city: "Cairo",
    area: "Nasr City",
    address: "29 Sharara Buildings, Hassan Maamoun, next to Al Ahly, Nasr City",
    phones: ["01069336028"],
    hours: "Daily 9:00 – 21:00", open24: false, mobile: false,
    tags: ["Check-ups", "Vaccines"], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "https://localegypt.net/en/business/ohana-vet-clinic-nasr-city", source: "https://localegypt.net/en/business/ohana-vet-clinic-nasr-city", sourceType: ""
  },
  {
    name: "Scout Vet Clinic",
    city: "Cairo",
    area: "Nasr City",
    address: "Building 847, off Al-Mithaq Street, Mohamed Khalf, 10th District, Nasr City",
    phones: ["01035868300"],
    hours: "Open 24 hours", open24: true, mobile: false,
    tags: ["Emergency", "Vaccines"], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "https://localegypt.net/en/business/scout-vet-clinic-nasr-city", source: "https://localegypt.net/en/business/scout-vet-clinic-nasr-city", sourceType: ""
  },
  {
    name: "London Pet Clinic",
    city: "Cairo",
    area: "Nasr City",
    address: "17 Mohamed Al-Maqref Street, from Hassan Al-Mamoun (Ahly Club), Nasr City",
    phones: ["01119990327", "01119990328"],
    hours: "Call for today's hours", open24: false, mobile: false,
    tags: ["Dental", "Check-ups"], surgery: false, dental: true,
    species: [], speciesNote: "",
    site: "https://londonpetclinic.wixsite.com/londonpetcliniceg/pet-dental-care", source: "https://londonpetclinic.wixsite.com/londonpetcliniceg/pet-dental-care", sourceType: ""
  },
  {
    name: "Happy Pets — Nasr City",
    city: "Cairo",
    area: "Nasr City",
    address: "36 Hassan Ibrahim Street, off Makram Ebeid",
    phones: ["0223496202"],
    hours: "24/7 emergency", open24: true, mobile: false,
    tags: ["Emergency", "Surgery", "Dental"], surgery: true, dental: true,
    species: [], speciesNote: "",
    site: "https://happypetseg.com/en/contact/", source: "https://happypetseg.com/en/contact/", sourceType: ""
  },
  {
    name: "British Animal Hospital — Zamalek",
    city: "Cairo",
    area: "Zamalek",
    address: "23B Ismail Mohamed Street, in front of the Faculty of Applied Arts, Zamalek",
    phones: ["01007161729"],
    hours: "Call for today's hours", open24: false, mobile: false,
    tags: ["Surgery", "Dental", "Out-of-hours service"], surgery: true, dental: true,
    species: [], speciesNote: "",
    site: "https://britishanimalhospital.com/", source: "https://britishanimalhospital.com/", sourceType: ""
  },
  {
    name: "Dr Mostafa Aboul Azayem — Nasr City",
    city: "Cairo",
    area: "Nasr City",
    address: "4 Emarat Rabea El Estitmari, El Nasr Road, start of Abbas El Akkad, in front of El Gam3a El Amaleya (4 عمارات رابعة الاستثمارى – طريق النصر أول عباس العقاد – أمام الجامعة العمالية)",
    phones: ["01014212212", "01014220055", "01110777003", "01111766866"],
    hours: "Not published on the branch page", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "https://drmostafaaboulazayem.com/", source: "https://drmostafaaboulazayem.com/%d9%81%d8%b1%d8%b9-%d9%85%d8%af%d9%8a%d9%86%d9%87-%d9%86%d8%b5%d8%b1/", sourceType: "clinic's own site"
  },
  {
    name: "V.I. Pets (في اي بيتس)",
    city: "Cairo",
    area: "Nasr City",
    address: "16 Gamal El Din Wael Street, next to Abbas El Akkad School, Nasr City",
    phones: ["01121109111", "01121105111"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "", source: "https://wslny.com/public/index.php/company/%D9%81%D9%8A-%D8%A7%D9%8A-%D8%A8%D9%8A%D8%AA%D8%B3/32824", sourceType: "business directory (Wslny)"
  },
  {
    name: "European Veterinary Clinic (EUVC)",
    city: "Cairo",
    area: "Maadi",
    address: "13 Abrag Othman, Corniche El Nil, Maadi",
    phones: ["01155528298"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "", source: "https://www.voofla.com/EG/Cairo/2216963045203752/European-Veterinary-Clinic---EUVC", sourceType: "directory listing (Voofla, mirrors a Facebook page)"
  },
  {
    name: "Pet Palace Veterinary Clinic",
    city: "Cairo",
    area: "New Cairo",
    address: "Marcato Mall, beside Nile International College and Qebba Mosque, Fifth District, Fifth Settlement, New Cairo",
    phones: ["01126778882", "01126778883", "02 25608567"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Imaging"], surgery: false, dental: false,
    species: ["dogs"], speciesNote: "Dogs (named on the clinic's page)",
    site: "", source: "https://www.findhealthclinics.org/EG/Cairo/178875125500610/Pet-Palace-Veterinary-Clinic", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Pet Cure — Madinaty",
    city: "Cairo",
    area: "Madinaty",
    address: "Madinaty (street address not published on the contact page)",
    phones: ["01011396672"],
    hours: "24/7 contact line", open24: true, mobile: false,
    tags: ["Emergency", "Home visits"], surgery: false, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "https://petcureclinics.com/", source: "https://petcureclinics.com/contact-us", sourceType: "clinic's own site"
  },
  {
    name: "Pets Field Clinics",
    city: "Cairo",
    area: "Madinaty & El Shorouk",
    address: "Madinaty and El Shorouk (clinic addresses not published on the site)",
    phones: ["01144474476"],
    hours: "Open 24/7", open24: true, mobile: false,
    tags: ["Dental", "Imaging", "Grooming", "Home visits", "Vaccines"], surgery: false, dental: true,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "https://petsfieldclinics.com/", source: "https://petsfieldclinics.com/en/about-us/", sourceType: "clinic's own site"
  },
  {
    name: "Clinipet",
    city: "Cairo",
    area: "Heliopolis",
    address: "14 Al Nasser Street, El Mahkama Square, Heliopolis (14 شارع الناصر – ميدان المحكمة – مصر الجديدة)",
    phones: ["01020195573"],
    hours: "24/7 emergency clinic", open24: true, mobile: false,
    tags: ["Emergency", "Surgery", "Imaging", "Boarding", "Grooming", "Vaccines"], surgery: true, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "https://clinipet.net/", source: "https://clinipet.net/", sourceType: "clinic's own site"
  },
  {
    name: "Petcare Vet (PCV)",
    city: "Cairo",
    area: "Heliopolis",
    address: "117 Omar Ibn El-Khattab Street, in front of Tivoli Dome, Almaza, Heliopolis",
    phones: ["01503924492"],
    hours: "24/7 emergency", open24: true, mobile: false,
    tags: ["Emergency", "Surgery", "Imaging", "Boarding", "Grooming"], surgery: true, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small", "fish"], speciesNote: "'all pets' phrase as given (لكل الحيوانات الأليفة)",
    site: "https://www.petcareveteg.com/", source: "https://www.petcareveteg.com/", sourceType: "clinic's own site"
  },
  {
    name: "Petzone Clinics — Heliopolis",
    city: "Cairo",
    area: "Heliopolis",
    address: "Opel Center, Mostafa Mokhtar Street, off Ammar Ibn Yasser, in front of Metro Market, Heliopolis",
    phones: ["01211288882", "01090390071 (directory listing)"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Imaging", "Lab", "Boarding", "Grooming"], surgery: true, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs (named in customer reviews, not by the clinic)",
    site: "https://petzoneclinics.com/", source: "https://petzoneclinics.com/contact-1/", sourceType: "clinic's own site (branch address) + directory for the direct line"
  },
  {
    name: "British Animal Hospital — Mohandessin",
    city: "Cairo",
    area: "Mohandessin",
    address: "Building 74, Street of the Mosque of Arab States (Gamat El Dewal), before Qadrh, Mohandessin, Giza",
    phones: ["01006344025", "01023330252", "02 37626883"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Dental", "Imaging"], surgery: true, dental: true,
    species: ["cats", "dogs", "birds", "reptiles", "small"], speciesNote: "Dogs, cats and exotic pets",
    site: "https://britishanimalhospital.com/", source: "https://britishanimalhospital.com/branches/mohandessin-branch", sourceType: "clinic's own site"
  },
  {
    name: "Vet Help Clinic",
    city: "Cairo",
    area: "Mohandessin",
    address: "45 Ahmed Orabi Street, beside the TotalEnergies petrol station, Mohandessin, Giza",
    phones: ["01126291657"],
    hours: "Working hours only (clinic says it replies within minutes during working hours); exact hours not published", open24: false, mobile: false,
    tags: ["Vaccines"], surgery: false, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small"], speciesNote: "Cats, dogs, birds, small exotic mammals (species named on the site)",
    site: "https://www.vethelpclinic.com/", source: "https://www.vethelpclinic.com/en/contact", sourceType: "clinic's own site"
  },
  {
    name: "Happy Pets — Mohandessin",
    city: "Cairo",
    area: "Mohandessin",
    address: "64 Lebanon Square, Mohandessin",
    phones: ["0233020687"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "https://happypetseg.com/", source: "https://happypetseg.com/en/contact-us/", sourceType: "clinic's own site"
  },
  {
    name: "Petzone Clinics — Mohandessin",
    city: "Cairo",
    area: "Mohandessin",
    address: "15 El Madina El Menwarra Street, Mohy El Din, Mohandessin",
    phones: ["01211288882"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Imaging", "Lab", "Boarding", "Grooming"], surgery: true, dental: false,
    species: [], speciesNote: "",
    site: "https://petzoneclinics.com/", source: "https://petzoneclinics.com/contact-1/", sourceType: "clinic's own site"
  },
  {
    name: "British Animal Hospital — Dokki",
    city: "Cairo",
    area: "Dokki",
    address: "45 Al Ansar Street, from Mohie El Din Abo El Ezz, Dokki, Giza",
    phones: ["01026441196", "01005796478"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Dental", "Imaging"], surgery: true, dental: true,
    species: ["cats", "dogs", "birds", "reptiles", "small"], speciesNote: "Dogs, cats and exotic pets",
    site: "https://britishanimalhospital.com/", source: "https://www.britishanimalhospital.com/branches/dokki-branch", sourceType: "clinic's own site"
  },
  {
    name: "Pet Lovers Clinic (Dr Mohamed El Ashkar)",
    city: "Cairo",
    area: "Dokki",
    address: "23 Omar Ibn El Khattab Street, Dokki, Giza, behind Starbucks",
    phones: ["01096792270", "01221948424"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "", source: "https://egyptdoc.com/doctor-profile/17431-pet-lovers-clinic-dr-mohamed-el-ashkar-veterinarians", sourceType: "directory (EgyptDoc address; HealthEG and FindInEgypt for the numbers)"
  },
  {
    name: "British Animal Hospital — Zamalek 1",
    city: "Cairo",
    area: "Zamalek",
    address: "21A Bahgat Ali Street, Zamalek",
    phones: ["01224935654", "01006491666", "02 27370785"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Dental", "Imaging"], surgery: true, dental: true,
    species: ["cats", "dogs", "birds", "reptiles", "small"], speciesNote: "Dogs, cats and exotic pets",
    site: "https://britishanimalhospital.com/", source: "https://britishanimalhospital.com/branches/zamalek-1-branch", sourceType: "clinic's own site"
  },
  {
    name: "El Gezira Pets Clinic",
    city: "Cairo",
    area: "Zamalek",
    address: "9 Youssef Kamel Street (El Gezira El Wosta), ground floor, apartment 1, Zamalek",
    phones: ["01092939299"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Imaging", "Vaccines"], surgery: true, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small", "fish"], speciesNote: "Dogs named on the clinic's page; 'every pet' phrase used",
    site: "", source: "https://www.voofla.com/EG/Cairo/107496514824155/El-Gezira-Pets-Clinic", sourceType: "directory listing (Voofla, mirrors a Facebook page)"
  },
  {
    name: "Family Vet Center",
    city: "Cairo",
    area: "6th of October City",
    address: "6th of October City, West Somid",
    phones: ["01005200319"],
    hours: "24/7 emergency", open24: true, mobile: false,
    tags: ["Emergency", "Surgery", "Dental"], surgery: true, dental: true,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "https://familyvetcenter.com/", source: "https://familyvetcenter.com/", sourceType: "clinic's own site"
  },
  {
    name: "Elite Veterinary Center",
    city: "Cairo",
    area: "6th of October City",
    address: "Al Yasmine Mall, above Metro Supermarket, First Tourist Al Nassayem Road, Al Motamayez District, 6th of October City, 12568",
    phones: ["01099010555"],
    hours: "24/7 emergency line; routine days vary (Sunday listed as emergency only)", open24: true, mobile: false,
    tags: ["Surgery", "Lab", "Vaccines"], surgery: true, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "https://www.elitevetcenter.com/", source: "https://www.elitevetcenter.com/contact", sourceType: "clinic's own site"
  },
  {
    name: "CATDOG Hospital",
    city: "Cairo",
    area: "6th of October City",
    address: "163 10th Street, 5th District, 6th of October City, Giza Governorate, 12566",
    phones: ["01032288638"],
    hours: "24/7 emergency care", open24: true, mobile: false,
    tags: ["Emergency"], surgery: false, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small", "fish"], speciesNote: "Dogs named on the page; 'all pets' phrase used",
    site: "https://www.catdoghospital6oct.com/", source: "https://www.catdoghospital6oct.com/", sourceType: "clinic's own site"
  },
  {
    name: "British Animal Hospital — Sheikh Zayed",
    city: "Cairo",
    area: "Sheikh Zayed City",
    address: "Business Point, Sheikh Zayed City, Giza Governorate",
    phones: ["01224708702", "01023330245"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Dental", "Imaging"], surgery: true, dental: true,
    species: ["cats", "dogs", "birds", "reptiles", "small"], speciesNote: "Dogs, cats and exotic pets",
    site: "https://britishanimalhospital.com/", source: "https://britishanimalhospital.com/branches/sheikh-zayed-branch", sourceType: "clinic's own site"
  },
  {
    name: "Petfinity Animal Hospital",
    city: "Cairo",
    area: "Sheikh Zayed City",
    address: "Mall 16, Gate 8, Beverly Hills, Sheikh Zayed City, Giza",
    phones: ["01004431199"],
    hours: "Open late, 7 days (exact hours not published)", open24: false, mobile: false,
    tags: ["Emergency", "Surgery", "Imaging", "Vaccines"], surgery: true, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small", "fish"], speciesNote: "Cats and dogs; 'all pets' phrase used",
    site: "https://petfinityanimalhospital.com/", source: "https://petfinityanimalhospital.com/en", sourceType: "clinic's own site"
  },
  {
    name: "Columbia Pet Care",
    city: "Cairo",
    area: "Sheikh Zayed City",
    address: "Gate 9, Beverly Hills, Sheikh Zayed City, Giza, in front of Gold's Gym",
    phones: ["01020405694"],
    hours: "24/7 emergency and critical care", open24: true, mobile: false,
    tags: ["Emergency", "Surgery", "Boarding", "Grooming"], surgery: true, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small"], speciesNote: "Cats, dogs and exotic pets",
    site: "https://columbiapetcare.net/", source: "https://columbiapetcare.net/", sourceType: "clinic's own site"
  },
  {
    name: "Dr Paws — Sheikh Zayed",
    city: "Cairo",
    area: "Sheikh Zayed City",
    address: "Sheikh Zayed City (street address not published on the branch page)",
    phones: ["01030795778", "01117873666 (central line)"],
    hours: "Open 24 hours", open24: true, mobile: false,
    tags: ["Surgery", "Boarding", "Grooming", "Home visits"], surgery: true, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small"], speciesNote: "Cats and dogs; birds and exotic pets",
    site: "https://drpaws.com.eg/", source: "https://drpaws.com.eg/en/branches/sheikh-zayed/", sourceType: "clinic's own site"
  },
  {
    name: "Dr Paws — October / New Giza",
    city: "Cairo",
    area: "New Giza",
    address: "Midtown Clinics, B1, October — New Giza",
    phones: ["01060504468", "01117873666 (central line)"],
    hours: "Call to confirm; 24/7 emergency support by phone", open24: true, mobile: false,
    tags: ["Surgery", "Boarding", "Grooming", "Home visits"], surgery: true, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small"], speciesNote: "Cats and dogs; birds and exotic pets",
    site: "https://drpaws.com.eg/", source: "https://drpaws.com.eg/en/branches/new-giza/", sourceType: "clinic's own site"
  },
  {
    name: "Royal Vet Clinic",
    city: "Alexandria",
    area: "Laurent",
    address: "50 Omar Al-Mukhtar Street, Janaklis, off Abu Qir Street, at the start of the street by the National Bank, next to Coffee Zone, Alexandria",
    phones: ["01062978075", "03 5744415"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Dental", "Imaging", "Vaccines"], surgery: true, dental: true,
    species: [], speciesNote: "",
    site: "https://royalvetclinic.com/", source: "https://royalvetclinic.com/en/call-us/", sourceType: "clinic's own site"
  },
  {
    name: "Animal Planet Clinic",
    city: "Alexandria",
    area: "Sporting",
    address: "194 Port Said Street, above El Quds Pharmacy, Sporting, Alexandria",
    phones: ["01100022210"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Boarding", "Grooming", "Vaccines"], surgery: true, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "https://animalplanet.clinic/", source: "https://animalplanet.clinic/animal-clinic/", sourceType: "clinic's own site"
  },
  {
    name: "PetCare Clinic",
    city: "Alexandria",
    area: "Janaklees",
    address: "5 Mohamed Nagy Street, Janaklees, Alexandria",
    phones: ["01144447592"],
    hours: "Listed as 11:00 AM – 9:00 PM (only the Sunday row was shown on the listing)", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: ["dogs"], speciesNote: "Dogs named on the page",
    site: "", source: "https://www.voofla.com/EG/Alexandria/1395138220791077/PetCare-Clinic", sourceType: "directory listing (Voofla, mirrors a Facebook page)"
  },
  {
    name: "Stanley Veterinary Clinic",
    city: "Alexandria",
    area: "Stanley",
    address: "Mostafa Lotfy Street, first street after Sultanate Stanley, Building 9, Apartment 1, Stanley, Alexandria",
    phones: ["01097469409"],
    hours: "Daily 10:00 AM – 10:00 PM", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small", "fish"], speciesNote: "'every pet' phrase used",
    site: "", source: "https://www.dalilimedical.com/en/doctor-18634/Stanley-Veterinary-Clinic", sourceType: "directory (Dalili Medical)"
  },
  {
    name: "Go Vet Clinic — Faisal & Haram",
    city: "Giza",
    area: "Faisal / Haram",
    address: "156 King Faisal Street, Kom El Akhdar, Giza",
    phones: ["01033670022"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "", source: "https://www.petshops1.com/EG/Giza/110331724429890/%D8%A7%D9%84%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%A8%D9%8A%D8%B7%D8%B1%D9%8A%D8%A9-%D8%A8%D9%81%D9%8A%D8%B5%D9%84-%D9%88%D8%A7%D9%84%D9%87%D8%B1%D9%85-Go-Vet", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Cats & Dogs Veterinary Hospital",
    city: "Giza",
    area: "Haram",
    address: "55 Tersa Street, corner of El Sarf Street, in front of El Mokhtabar laboratory, Al Haram, Giza",
    phones: ["01026999298"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs (name of the hospital)",
    site: "", source: "https://yalqa.com/en/p/cats-and-dogs-veterinary-hospital-b08e5cb1", sourceType: "directory listing (Yalqa, details last updated 14 Oct 2026)"
  },
  {
    name: "Petsy Care Veterinary Center",
    city: "Giza",
    area: "Faisal and Haram",
    address: "Faisal branch: 185 Teraat El Zomor, Nasr El Din, start of Faisal, in front of Faisal traffic department. Haram branch: 77 Marioutia, Haram, Bank Misr building, in front of Studio Misr, El Orouba station",
    phones: ["01140250272"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "", source: "https://www.voofla.com/EG/Giza/106478110781282/Petsy-Care---Veterinary-Center---Egypt", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "PetiCare Animal Hospital",
    city: "Mansoura",
    area: "University district",
    address: "El Hendawy Street, University district, in front of the Olympic Village gate, corner of Helwany Abu Adel and Ben El Moataz, Mansoura",
    phones: ["01555345999", "050 2383139"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Imaging", "Vaccines"], surgery: true, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "https://peticareanimalhospital.com/", source: "https://peticareanimalhospital.com/", sourceType: "clinic's own site"
  },
  {
    name: "Vetalia Pet Clinic",
    city: "Mansoura",
    area: "Mansoura",
    address: "17 Anas Ibn Malik Street, off Ahmed Maher Street, at the start of the street, next to Mylo Kids, Mansoura",
    phones: ["01068235866"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Grooming"], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "", source: "https://www.voofla.com/EG/Mansoura/105237955608039/Vetalia-Pet-Clinic", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Pet Espitalia",
    city: "Mansoura",
    area: "Mansoura",
    address: "Ahmed Maher Street at Street 2, Khattab division, next to Zed Store, Mansoura 35511",
    phones: ["01033788455"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Grooming"], surgery: true, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "", source: "https://www.voofla.com/EG/Mansoura/226570925995326/Pet-Espitalia---Mansoura", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Brooke Hospital for Animals — Mansoura",
    city: "Mansoura",
    area: "Gedela",
    address: "27 Mahmoud Shukri Street, Gedela, Mansoura",
    phones: ["050 2479690"],
    hours: "Daily 8:30 AM – 4:00 PM", open24: false, mobile: false,
    tags: ["Surgery", "Imaging"], surgery: true, dental: false,
    species: ["equine"], speciesNote: "Equines only (horses, donkeys, mules). Brooke states it does not treat cats or dogs",
    site: "https://thebrookeegypt.org/", source: "https://thebrookeegypt.org/contact-us/", sourceType: "charity's own site"
  },
  {
    name: "Dr Gabry Pet Hospital",
    city: "Tanta",
    area: "Tanta",
    address: "Ibn El Farid Street, next to Zahma restaurant, Tanta",
    phones: ["01019800553"],
    hours: "24-hour emergency", open24: true, mobile: false,
    tags: ["Emergency", "Surgery", "Vaccines"], surgery: true, dental: false,
    species: ["cats", "dogs", "birds", "reptiles"], speciesNote: "Cats, dogs, birds, reptiles",
    site: "", source: "https://www.voofla.com/EG/Tanta/297272063671349/Dr-Gabry-Pet-Hospital", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Port Said Veterinary Clinic",
    city: "Port Said",
    area: "El Shark district",
    address: "Abdel Salam Aref Street, beside El Motaheda for Air Conditioning, El Shark district, Port Said",
    phones: ["01111302895", "066 3345873"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "", source: "https://healtheg.com/en/Item/20993/Port-Said-Veterinary-Clinic", sourceType: "directory (HealthEG)"
  },
  {
    name: "Pet Life Clinics (Dr Ahmed Eid)",
    city: "Port Said",
    area: "Port Fouad",
    address: "Furn El Shorta Street, next to Hydra Pharmacy, Port Fouad, Port Said",
    phones: ["01228106335", "066 3406179"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Vaccines"], surgery: true, dental: false,
    species: ["cats"], speciesNote: "Cats",
    site: "", source: "https://www.findhealthclinics.org/EG/Port-Said/1770959366505913/Pet-Life-Clinics-EGYPT-%D8%AF.%D8%A3%D8%AD%D9%85%D8%AF-%D8%B9%D9%8A%D8%AF.---%D8%B7%D8%A8%D9%8A%D8%A8-%D9%88%D8%AC%D8%B1%D8%A7%D8%AD-%D8%A7%D9%84%D8%AD%D9%8A%D9%88%D8%A7%D9%86%D8%A7%D8%AA-%D8%A7%D9%84%D8%A3%D9%84%D9%8A%D9%81%D9%87", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Ismailia Vet Clinic",
    city: "Ismailia",
    area: "Ismailia",
    address: "Mohamed Ali Street, beside the '7 Banat' Hospital, Ismailia",
    phones: ["01116401144"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "", source: "https://www.petshops1.com/EG/Ismailia/199539346737184/Ismailia-Vet-Clinic", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Aleef Veterinary Center (AVC)",
    city: "Ismailia",
    area: "Ismailia",
    address: "Old University Street 1, Ismailia",
    phones: ["01203952003"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery"], surgery: true, dental: false,
    species: ["cats", "dogs", "birds", "reptiles", "small"], speciesNote: "Cats and dogs, exotic pets",
    site: "", source: "https://www.petshops1.com/EG/Ismailia/103237292451486/Aleef-Veterinary-Center-AVC---%D9%85%D8%B1%D9%83%D8%B2-%D8%A3%D9%84%D9%8A%D9%81-%D9%84%D8%B7%D8%A8-%D9%88%D8%AC%D8%B1%D8%A7%D8%AD%D8%A9-%D8%A7%D9%84%D8%AD%D9%8A%D9%88%D8%A7%D9%86", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Dr VET Clinic",
    city: "Ismailia",
    area: "Ismailia",
    address: "El Mansoura Street, Hay El Salam, next to El Sabereen Mosque, Ismailia",
    phones: ["01273262169"],
    hours: "Not published", open24: false, mobile: false,
    tags: [], surgery: false, dental: false,
    species: [], speciesNote: "",
    site: "", source: "https://www.voofla.com/EG/Ismailia/165626846640041/Dr-VET-Clinic", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "The Ark Veterinary Clinic",
    city: "Hurghada",
    area: "Hurghada 1",
    address: "6R3F+6R6, Hurghada 1, Red Sea Governorate 1964002 (Google Plus Code; the clinic publishes no street address)",
    phones: ["01064693169"],
    hours: "Appointments booked by phone; hours not published", open24: false, mobile: false,
    tags: ["Emergency", "Surgery", "Imaging", "Lab", "Vaccines"], surgery: true, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "https://the-ark-clinic-hurghada.com/", source: "https://the-ark-clinic-hurghada.com/en", sourceType: "clinic's own site"
  },
  {
    name: "Fayrouz Vet Hospital",
    city: "Hurghada",
    area: "Al Kawthar",
    address: "Metro Street, Al Kawthar, in front of Gad Restaurant, next to El Zahraa Patisseries, Hurghada",
    phones: ["01038310506", "01556752588"],
    hours: "24/7 emergency line", open24: true, mobile: false,
    tags: ["Emergency", "Dental", "Boarding", "Vaccines"], surgery: false, dental: true,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "https://www.fayrouz-vet-hospital.com/", source: "https://www.fayrouz-vet-hospital.com/", sourceType: "clinic's own site"
  },
  {
    name: "Animal Care in Egypt (ACE)",
    city: "Luxor",
    area: "El Habil Road",
    address: "El Habil Road, off the road leading to El Habil, near the traffic police offices, Luxor",
    phones: ["01000452929", "01003999716 (English advice line)"],
    hours: "8:00 AM – 5:00 PM daily", open24: false, mobile: false,
    tags: ["Surgery", "Imaging"], surgery: true, dental: false,
    species: ["cats", "dogs", "equine"], speciesNote: "Cats and dogs (small-animal clinic); equines and livestock (large-animal clinic)",
    site: "https://www.ace-egypt.org.uk/", source: "https://www.ace-egypt.org.uk/our-clinics", sourceType: "charity's own site"
  },
  {
    name: "Happy Tail Veterinary Clinic (Dr Shady Zakaria)",
    city: "Luxor",
    area: "Luxor",
    address: "No fixed clinic address published; the vet travels to the pet's home",
    phones: ["01019146852"],
    hours: "By appointment", open24: false, mobile: true,
    tags: ["Emergency", "Home visits", "Vaccines"], surgery: false, dental: false,
    species: ["cats", "dogs"], speciesNote: "Cats and dogs",
    site: "", source: "https://www.voofla.com/EG/Luxor/100206514891699/Happy-Tail-Veterinary-Clinic", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Brooke Hospital for Animals — Luxor",
    city: "Luxor",
    area: "Al Bayadeya",
    address: "Al Negoum Street (Television Street), Al Bayadeya, Luxor",
    phones: ["0952301186"],
    hours: "Daily 8:30 AM – 4:00 PM", open24: false, mobile: false,
    tags: ["Surgery"], surgery: true, dental: false,
    species: ["equine"], speciesNote: "Equines only (horses, donkeys, mules). Brooke states it does not treat cats or dogs",
    site: "https://thebrookeegypt.org/", source: "https://thebrookeegypt.org/contact-us/", sourceType: "charity's own site"
  },
  {
    name: "Dr Mai Salem — Comprehensive Veterinary Clinic",
    city: "Aswan",
    area: "Aswan",
    address: "End of Airport Street, next to the level crossing, directly behind the Veterinary Medicine Directorate, Aswan",
    phones: ["01227186221"],
    hours: "Not published", open24: false, mobile: false,
    tags: ["Surgery", "Vaccines"], surgery: true, dental: false,
    species: ["cats", "dogs", "birds"], speciesNote: "Cats, dogs, ruminants/livestock, poultry",
    site: "", source: "https://www.voofla.com/EG/Aswan/107481645543836/Dr.Mai-Salem_Vet-Doctor", sourceType: "directory listing (mirrors a Facebook page)"
  },
  {
    name: "Brooke Hospital for Animals — Aswan",
    city: "Aswan",
    area: "El Corniche",
    address: "El Sultan, Abou El Ela Street, El Corniche, Aswan",
    phones: ["0972450536"],
    hours: "Daily 8:30 AM – 4:00 PM", open24: false, mobile: false,
    tags: ["Surgery"], surgery: true, dental: false,
    species: ["equine"], speciesNote: "Equines only (horses, donkeys, mules). Brooke states it does not treat cats or dogs",
    site: "https://thebrookeegypt.org/", source: "https://thebrookeegypt.org/contact-us/", sourceType: "charity's own site"
  },
];

const VET_CARE = [
  { id: "all", label: "All clinics" },
  { id: "open24", label: "24/7 emergency" },
  { id: "surgery", label: "Surgery" },
  { id: "dental", label: "Dental" }
];

const VET_SPECIES = [
  { id: "allpets", label: "All pets" },
  { id: "cats", label: "Cats" },
  { id: "dogs", label: "Dogs" },
  { id: "birds", label: "Birds" },
  { id: "reptiles", label: "Reptiles" },
  { id: "small", label: "Small mammals" },
  { id: "fish", label: "Fish" },
  { id: "equine", label: "Equine" }
];

const SPECIES_LABEL = { cats: "cats", dogs: "dogs", birds: "birds", reptiles: "reptiles", small: "small mammals", fish: "fish", equine: "equine" };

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
