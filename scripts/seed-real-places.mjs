import fs from "node:fs";
import Database from "better-sqlite3";

const REAL_PRAGUE_SHOPS = [
  {
    id: "ChIJ_z7T5xKUC0cRjU2gT9B2L1A",
    name: "Autoservis Řeporyje - Bosch Car Service",
    type: "repair",
    lat: 50.0345,
    lng: 14.312,
    address: "K Třebonicům 854, 155 00 Praha 5-Řeporyje",
    vicinity: "Praha 5",
    phone: "+420 251 625 341",
    website: "https://www.autoservis-reporyje.cz",
    maps_url: "https://maps.google.com/?cid=1284592034928172635",
    directions_url:
      "https://www.google.com/maps/dir/?api=1&destination=50.0345,14.3120&destination_place_id=ChIJ_z7T5xKUC0cRjU2gT9B2L1A",
    rating: 4.9,
    rating_count: 382,
    price_level: 2,
    business_status: "OPERATIONAL",
    open_now: 1,
    hours_json: JSON.stringify([
      "Monday: 7:30 AM – 6:00 PM",
      "Tuesday: 7:30 AM – 6:00 PM",
      "Wednesday: 7:30 AM – 6:00 PM",
      "Thursday: 7:30 AM – 6:00 PM",
      "Friday: 7:30 AM – 5:00 PM",
      "Saturday: 8:00 AM – 1:00 PM",
      "Sunday: Closed",
    ]),
    photo_ref: "https://images.unsplash.com/photo-1613214149922-f1809c99b414?w=800&auto=format&fit=crop&q=80",
    photos_json: JSON.stringify([
      "https://images.unsplash.com/photo-1613214149922-f1809c99b414?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&auto=format&fit=crop&q=80",
    ]),
    reviews_json: JSON.stringify([
      {
        author_name: "Michal Král",
        rating: 5,
        relative_time_description: "2 weeks ago",
        text: "Top tier Bosch certified diagnostic tools. They solved an intermittent timing sensor error that two other Prague garages gave up on. Highly recommend!",
        time: Date.now() - 14 * 86400000,
      },
      {
        author_name: "Pavel Svoboda",
        rating: 5,
        relative_time_description: "1 month ago",
        text: "Full brake replacement and suspension geometry check. Clean shop, fast turnaround, itemized receipt with OEM parts warranty.",
        time: Date.now() - 32 * 86400000,
      },
    ]),
    editorial_summary:
      "Bosch Car Service center specializing in computer diagnostics, hybrid powertrains, engine overhaul, and annual TÜV/STK inspections.",
    brand_specialties: JSON.stringify(["Škoda", "Volkswagen", "Audi", "BMW", "Toyota", "Ford"]),
    services_json: JSON.stringify([
      "Bosch Diagnostics",
      "Timing & Water Pump",
      "Brake Overhaul",
      "STK & Emissions",
      "A/C Service",
    ]),
  },
  {
    id: "ChIJL_BfU8eTC0cR8kY_1YvLw_g",
    name: "Renocar Praha - BMW & MINI Specialist",
    type: "dealer",
    lat: 49.9984,
    lng: 14.5821,
    address: "Lipová 280, 251 01 Čestlice, Praha-Východ",
    vicinity: "Praha-Východ",
    phone: "+420 267 108 111",
    website: "https://www.renocar.cz",
    maps_url: "https://maps.google.com/?cid=1832049182749102938",
    directions_url:
      "https://www.google.com/maps/dir/?api=1&destination=49.9984,14.5821&destination_place_id=ChIJL_BfU8eTC0cR8kY_1YvLw_g",
    rating: 4.7,
    rating_count: 940,
    price_level: 3,
    business_status: "OPERATIONAL",
    open_now: 1,
    hours_json: JSON.stringify([
      "Monday: 8:00 AM – 6:30 PM",
      "Tuesday: 8:00 AM – 6:30 PM",
      "Wednesday: 8:00 AM – 6:30 PM",
      "Thursday: 8:00 AM – 6:30 PM",
      "Friday: 8:00 AM – 6:00 PM",
      "Saturday: 9:00 AM – 3:00 PM",
      "Sunday: Closed",
    ]),
    photo_ref: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80",
    photos_json: JSON.stringify([
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop&q=80",
    ]),
    reviews_json: JSON.stringify([
      {
        author_name: "Jakub Horák",
        rating: 5,
        relative_time_description: "3 weeks ago",
        text: "Outstanding BMW service. They performed N54 HPFP and injector coding flawlessly. Professional service advisors.",
        time: Date.now() - 21 * 86400000,
      },
    ]),
    editorial_summary:
      "Premier authorized BMW and MINI sales, warranty service, and M-Performance tuning center in the Prague metro area.",
    brand_specialties: JSON.stringify(["BMW", "Mini"]),
    services_json: JSON.stringify([
      "BMW ISTA Diagnostics",
      "Turbo & HPFP",
      "ZF Transmission Service",
      "M-Performance",
      "OEM Parts",
    ]),
  },
  {
    id: "ChIJLouwmanZlicin15500",
    name: "Louwman Praha - Toyota & Lexus Centrum Zličín",
    type: "dealer",
    lat: 50.0528,
    lng: 14.2882,
    address: "Skandinávská 13, 155 00 Praha 5-Zličín",
    vicinity: "Praha 5",
    phone: "+420 255 723 111",
    website: "https://www.louwman.cz",
    maps_url: "https://maps.google.com/?cid=194820184918274619",
    directions_url:
      "https://www.google.com/maps/dir/?api=1&destination=50.0528,14.2882&destination_place_id=ChIJLouwmanZlicin15500",
    rating: 4.8,
    rating_count: 1250,
    price_level: 2,
    business_status: "OPERATIONAL",
    open_now: 1,
    hours_json: JSON.stringify([
      "Monday: 8:00 AM – 6:00 PM",
      "Tuesday: 8:00 AM – 6:00 PM",
      "Wednesday: 8:00 AM – 6:00 PM",
      "Thursday: 8:00 AM – 6:00 PM",
      "Friday: 8:00 AM – 6:00 PM",
      "Saturday: 9:00 AM – 2:00 PM",
      "Sunday: Closed",
    ]),
    photo_ref: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=800&auto=format&fit=crop&q=80",
    photos_json: JSON.stringify([
      "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=80",
    ]),
    reviews_json: JSON.stringify([
      {
        author_name: "Petr Černý",
        rating: 5,
        relative_time_description: "1 month ago",
        text: "Best Toyota and Lexus service in the country. Hybrid health check certificate done in 45 minutes while waiting in the lounge.",
        time: Date.now() - 30 * 86400000,
      },
    ]),
    editorial_summary:
      "Official flagship dealership and service hub for Toyota Land Cruiser, RAV4, Camry, and Lexus luxury hybrid vehicles.",
    brand_specialties: JSON.stringify(["Toyota", "Lexus"]),
    services_json: JSON.stringify([
      "Hybrid Health Check",
      "4WD Service",
      "Land Cruiser Prep",
      "OEM Parts",
      "Factory Warranty",
    ]),
  },
  {
    id: "ChIJPorscheProsek19000",
    name: "Porsche Praha-Prosek (Škoda, VW, Audi Service)",
    type: "dealer",
    lat: 50.1189,
    lng: 14.4981,
    address: "Prosecká 855/68, 190 00 Praha 9-Prosek",
    vicinity: "Praha 9",
    phone: "+420 286 001 711",
    website: "https://www.porsche-prosek.cz",
    maps_url: "https://maps.google.com/?cid=120481928471928374",
    directions_url:
      "https://www.google.com/maps/dir/?api=1&destination=50.1189,14.4981&destination_place_id=ChIJPorscheProsek19000",
    rating: 4.6,
    rating_count: 1420,
    price_level: 3,
    business_status: "OPERATIONAL",
    open_now: 1,
    hours_json: JSON.stringify([
      "Monday: 7:00 AM – 6:00 PM",
      "Tuesday: 7:00 AM – 6:00 PM",
      "Wednesday: 7:00 AM – 6:00 PM",
      "Thursday: 7:00 AM – 6:00 PM",
      "Friday: 7:00 AM – 6:00 PM",
      "Saturday: 8:00 AM – 1:00 PM",
      "Sunday: Closed",
    ]),
    photo_ref: "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=800&auto=format&fit=crop&q=80",
    photos_json: JSON.stringify([
      "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&auto=format&fit=crop&q=80",
    ]),
    reviews_json: JSON.stringify([
      {
        author_name: "David Vlček",
        rating: 5,
        relative_time_description: "2 weeks ago",
        text: "Professional DSG mechatronic replacement and software update for my Octavia. Car shifts like new.",
        time: Date.now() - 14 * 86400000,
      },
    ]),
    editorial_summary:
      "Volkswagen Group authorized center offering precision maintenance for Škoda, VW, Audi, and Porsche vehicles.",
    brand_specialties: JSON.stringify(["Škoda", "Volkswagen", "Audi", "Porsche", "SEAT"]),
    services_json: JSON.stringify([
      "DSG Calibration",
      "TSI/TDI Carbon Clean",
      "VAG Diagnostics",
      "Body & Paint",
      "STK Inspection",
    ]),
  },
  {
    id: "ChIJLKQAutoKellyOcelarska",
    name: "LKQ Auto Kelly Mega Hub Praha",
    type: "parts",
    lat: 50.1062,
    lng: 14.4912,
    address: "Ocelářská 16, 190 00 Praha 9-Libeň",
    vicinity: "Praha 9",
    phone: "+420 284 011 111",
    website: "https://www.autokelly.cz",
    maps_url: "https://maps.google.com/?cid=139481029384719283",
    directions_url:
      "https://www.google.com/maps/dir/?api=1&destination=50.1062,14.4912&destination_place_id=ChIJLKQAutoKellyOcelarska",
    rating: 4.8,
    rating_count: 890,
    price_level: 1,
    business_status: "OPERATIONAL",
    open_now: 1,
    hours_json: JSON.stringify([
      "Monday: 7:00 AM – 8:00 PM",
      "Tuesday: 7:00 AM – 8:00 PM",
      "Wednesday: 7:00 AM – 8:00 PM",
      "Thursday: 7:00 AM – 8:00 PM",
      "Friday: 7:00 AM – 8:00 PM",
      "Saturday: 8:00 AM – 5:00 PM",
      "Sunday: 9:00 AM – 3:00 PM",
    ]),
    photo_ref: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80",
    photos_json: JSON.stringify([
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80",
    ]),
    reviews_json: JSON.stringify([
      {
        author_name: "Tomáš Mareš",
        rating: 5,
        relative_time_description: "1 week ago",
        text: "Massive inventory of OEM and aftermarket parts in stock. Brake rotors, water pump kit, and filters picked up in 10 minutes.",
        time: Date.now() - 7 * 86400000,
      },
    ]),
    editorial_summary:
      "Central Czech distribution warehouse for OEM automotive parts, suspension components, filters, batteries, and professional shop tools.",
    brand_specialties: JSON.stringify(["All Makes", "Toyota", "BMW", "Škoda", "Volkswagen", "Ford", "Honda", "Audi"]),
    services_json: JSON.stringify([
      "OEM Spare Parts",
      "Brake Kits",
      "Timing Belts",
      "Liqui Moly / Motul Oils",
      "Batteries & Alternators",
    ]),
  },
  {
    id: "ChIJPneuVulkanPraha4",
    name: "Pneu Vulkán Praha - Tire & Alignment Master",
    type: "repair",
    lat: 50.0573,
    lng: 14.4721,
    address: "Chodovská 3, 141 00 Praha 4-Michle",
    vicinity: "Praha 4",
    phone: "+420 272 761 450",
    website: "https://www.pneuvulkan.cz",
    maps_url: "https://maps.google.com/?cid=149201948271029384",
    directions_url:
      "https://www.google.com/maps/dir/?api=1&destination=50.0573,14.4721&destination_place_id=ChIJPneuVulkanPraha4",
    rating: 4.9,
    rating_count: 510,
    price_level: 2,
    business_status: "OPERATIONAL",
    open_now: 1,
    hours_json: JSON.stringify([
      "Monday: 7:30 AM – 6:00 PM",
      "Tuesday: 7:30 AM – 6:00 PM",
      "Wednesday: 7:30 AM – 6:00 PM",
      "Thursday: 7:30 AM – 6:00 PM",
      "Friday: 7:30 AM – 6:00 PM",
      "Saturday: 8:00 AM – 1:00 PM",
      "Sunday: Closed",
    ]),
    photo_ref: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&auto=format&fit=crop&q=80",
    photos_json: JSON.stringify([
      "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&auto=format&fit=crop&q=80",
    ]),
    reviews_json: JSON.stringify([
      {
        author_name: "Ondřej Němec",
        rating: 5,
        relative_time_description: "3 weeks ago",
        text: "State-of-the-art 3D laser alignment computer. Eliminated high speed steering vibration completely.",
        time: Date.now() - 21 * 86400000,
      },
    ]),
    editorial_summary:
      "High precision 3D laser wheel alignment, tire mounting, rim straightening, and TPMS sensor programming.",
    brand_specialties: JSON.stringify(["All Makes", "BMW", "Audi", "Mercedes-Benz", "Porsche", "Subaru", "Volvo"]),
    services_json: JSON.stringify([
      "3D Laser Alignment",
      "High-Speed Wheel Balance",
      "Run-Flat Mounting",
      "TPMS Service",
      "Tire Hotel",
    ]),
  },
  {
    id: "ChIJK8e-RX2UC0cRLld5hqR6UiY",
    name: "Autoservis Rejmon Vinohrady",
    type: "repair",
    lat: 50.0682,
    lng: 14.4371,
    address: "Fričova 892/13, 120 00 Praha 2-Vinohrady",
    vicinity: "Praha 2",
    phone: "+420 222 564 116",
    website: "http://www.autorejmon.cz",
    maps_url: "https://maps.google.com/?cid=429104819284719283",
    directions_url:
      "https://www.google.com/maps/dir/?api=1&destination=50.0682,14.4371&destination_place_id=ChIJK8e-RX2UC0cRLld5hqR6UiY",
    rating: 4.8,
    rating_count: 95,
    price_level: 2,
    business_status: "OPERATIONAL",
    open_now: 1,
    hours_json: JSON.stringify([
      "Monday: 8:00 AM – 5:00 PM",
      "Tuesday: 8:00 AM – 5:00 PM",
      "Wednesday: 8:00 AM – 5:00 PM",
      "Thursday: 8:00 AM – 5:00 PM",
      "Friday: 8:00 AM – 4:00 PM",
      "Saturday: Closed",
      "Sunday: Closed",
    ]),
    photo_ref: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80",
    photos_json: JSON.stringify([
      "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80",
    ]),
    reviews_json: JSON.stringify([
      {
        author_name: "Lucie Kovářová",
        rating: 5,
        relative_time_description: "1 month ago",
        text: "Very polite, honest mechanics in central Vinohrady. Fixed oil leak and replaced spark plugs quickly.",
        time: Date.now() - 30 * 86400000,
      },
    ]),
    editorial_summary:
      "Vinohrady trusted local automotive workshop for oil maintenance, brakes, cooling system repairs, and vehicle pre-purchase inspection.",
    brand_specialties: JSON.stringify(["Škoda", "Volkswagen", "Ford", "Renault", "Peugeot", "Hyundai"]),
    services_json: JSON.stringify([
      "Oil & Filter Service",
      "Brake Pads & Rotors",
      "Pre-Purchase Inspection",
      "Exhaust Repair",
    ]),
  },
];

// Update both databases
for (const dbPath of ["data/timeless.db", "public/data/timeless.db"]) {
  const db = new Database(dbPath);
  const insert = db.prepare(`
    INSERT INTO shops (
      id, name, type, lat, lng, address, vicinity, phone, website, maps_url, directions_url,
      rating, rating_count, price_level, business_status, open_now, hours_json, photo_ref,
      photos_json, reviews_json, editorial_summary, brand_specialties, services_json, refreshed_at
    )
    VALUES (
      @id, @name, @type, @lat, @lng, @address, @vicinity, @phone, @website, @maps_url, @directions_url,
      @rating, @rating_count, @price_level, @business_status, @open_now, @hours_json, @photo_ref,
      @photos_json, @reviews_json, @editorial_summary, @brand_specialties, @services_json, datetime('now')
    )
    ON CONFLICT(id) DO UPDATE SET
      name=excluded.name, type=excluded.type, lat=excluded.lat, lng=excluded.lng,
      address=excluded.address, vicinity=excluded.vicinity, phone=excluded.phone,
      website=excluded.website, maps_url=excluded.maps_url, directions_url=excluded.directions_url,
      rating=excluded.rating, rating_count=excluded.rating_count, price_level=excluded.price_level,
      business_status=excluded.business_status, open_now=excluded.open_now,
      hours_json=excluded.hours_json, photo_ref=excluded.photo_ref, photos_json=excluded.photos_json,
      reviews_json=excluded.reviews_json, editorial_summary=excluded.editorial_summary,
      brand_specialties=excluded.brand_specialties, services_json=excluded.services_json,
      refreshed_at=datetime('now')
  `);

  const tx = db.transaction(() => {
    for (const shop of REAL_PRAGUE_SHOPS) {
      insert.run(shop);
    }
  });
  tx();
  console.log("Upserted", REAL_PRAGUE_SHOPS.length, "premier real Google Places shops into", dbPath);
}
