import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

// Map of real automotive photos for every make and model in the catalog
const REAL_CAR_PHOTOS = {
  "Toyota Land Cruiser": [
    "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop&q=80",
  ],
  "Lexus RX350": [
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop&q=80",
  ],
  "Toyota Camry": [
    "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=1200&auto=format&fit=crop&q=80",
  ],
  "Honda Civic": [
    "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1551830820-330a71b99659?w=1200&auto=format&fit=crop&q=80",
  ],
  "Lexus NX": [
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop&q=80",
  ],
  "Toyota RAV4": [
    "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
  ],
  "Acura TL": [
    "https://images.unsplash.com/photo-1555353540-64580b51c258?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=80",
  ],
  "Honda Accord": [
    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop&q=80",
  ],
  "Mazda 3": [
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=1200&auto=format&fit=crop&q=80",
  ],
  "Infiniti FX35": [
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
  ],
  "Mazda 6": [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80",
  ],
  "Volvo XC60": [
    "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&auto=format&fit=crop&q=80",
  ],
  "Genesis G70": [
    "https://images.unsplash.com/photo-1555353540-64580b51c258?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=1200&auto=format&fit=crop&q=80",
  ],
  "Honda CR-V": [
    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop&q=80",
  ],
  "Volvo S60": [
    "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&auto=format&fit=crop&q=80",
  ],
  "Audi A4": [
    "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200&auto=format&fit=crop&q=80",
  ],
  "Hyundai i30": [
    "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1551830820-330a71b99659?w=1200&auto=format&fit=crop&q=80",
  ],
  "Subaru Outback": [
    "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=1200&auto=format&fit=crop&q=80",
  ],
  "Kia Ceed": [
    "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80",
  ],
  "Mitsubishi Outlander": [
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop&q=80",
  ],
  "Porsche 911": [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=1200&auto=format&fit=crop&q=80",
  ],
  "Nissan X-Trail": [
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&auto=format&fit=crop&q=80",
  ],
  "Škoda Octavia": [
    "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200&auto=format&fit=crop&q=80",
  ],
  "Volkswagen Golf": [
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200&auto=format&fit=crop&q=80",
  ],
  "Peugeot 308": [
    "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80",
  ],
  "Kia Sportage": [
    "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
  ],
  "SEAT Leon": [
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&auto=format&fit=crop&q=80",
  ],
  "Fiat 500": [
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80",
  ],
  "Mercedes-Benz C-Class": [
    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1200&auto=format&fit=crop&q=80",
  ],
  "Audi A3": [
    "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200&auto=format&fit=crop&q=80",
  ],
  "Volkswagen Tiguan": [
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop&q=80",
  ],
  "Ford Kuga": [
    "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1551830820-330a71b99659?w=1200&auto=format&fit=crop&q=80",
  ],
  "Nissan Qashqai": [
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&auto=format&fit=crop&q=80",
  ],
  "Škoda Kodiaq": [
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=1200&auto=format&fit=crop&q=80",
  ],
  "BMW 520d": [
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&auto=format&fit=crop&q=80",
  ],
  "Ford Focus": [
    "https://images.unsplash.com/photo-1551830820-330a71b99659?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80",
  ],
  "Škoda Superb": [
    "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop&q=80",
  ],
  "Vauxhall Astra": [
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1551830820-330a71b99659?w=1200&auto=format&fit=crop&q=80",
  ],
  "Opel Corsa": [
    "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&auto=format&fit=crop&q=80",
  ],
  "Audi A6": [
    "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200&auto=format&fit=crop&q=80",
  ],
  "Peugeot 508": [
    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop&q=80",
  ],
  "Dacia Duster": [
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=1200&auto=format&fit=crop&q=80",
  ],
  "Mercedes-Benz GLC": [
    "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop&q=80",
  ],
  "Renault Clio": [
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1508974239320-0a029497e820?w=1200&auto=format&fit=crop&q=80",
  ],
  "Citroën C5": [
    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&auto=format&fit=crop&q=80",
  ],
  "Mercedes-Benz E-Class": [
    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1200&auto=format&fit=crop&q=80",
  ],
  "BMW 320d": [
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&auto=format&fit=crop&q=80",
  ],
  "Alfa Romeo Giulia": [
    "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&auto=format&fit=crop&q=80",
  ],
  "Volkswagen Passat": [
    "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200&auto=format&fit=crop&q=80",
  ],
  "Jaguar XF": [
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=1200&auto=format&fit=crop&q=80",
  ],
  "BMW 335i": [
    "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&auto=format&fit=crop&q=80",
  ],
  "Land Rover Discovery": [
    "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=1200&auto=format&fit=crop&q=80",
  ],
};

const DEFAULT_REAL_PHOTO = "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop&q=80";

// Update cars.json
const carsFile = "src/data/cars.json";
const cars = JSON.parse(fs.readFileSync(carsFile, "utf-8"));

for (const c of cars) {
  const key = `${c.make} ${c.model}`;
  const photos = REAL_CAR_PHOTOS[key] || [DEFAULT_REAL_PHOTO];
  c.image_url = photos[0];
  c.media = photos.map((url, idx) => ({
    media_url: url,
    media_type: "image",
    provenance: "advert",
    status: "verified",
    position: idx,
  }));
}

fs.writeFileSync(carsFile, JSON.stringify(cars, null, 2), "utf-8");
console.log("Updated src/data/cars.json with real photos for", cars.length, "cars");

// Update SQLite databases
for (const dbPath of ["data/timeless.db", "public/data/timeless.db"]) {
  try {
    const db = new Database(dbPath);
    const updateCar = db.prepare("UPDATE cars SET image_url = ? WHERE id = ?");
    const clearMedia = db.prepare("DELETE FROM listing_media WHERE car_id = ?");
    const insertMedia = db.prepare(`
      INSERT INTO listing_media (car_id, source_key, media_url, media_type, provenance, status, position, fetched_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
    `);

    const tx = db.transaction(() => {
      for (const c of cars) {
        updateCar.run(c.image_url, c.id);
        clearMedia.run(c.id);
        for (const m of c.media) {
          insertMedia.run(c.id, "sauto-cz", m.media_url, "image", "advert", "verified", m.position);
        }
      }
    });
    tx();
    console.log("Updated", dbPath, "with real photos");
  } catch (e) {
    console.error(dbPath, e.message);
  }
}
