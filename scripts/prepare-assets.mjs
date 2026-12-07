import { mkdir, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const imagesDir = path.join(publicDir, "images");
const destDir = path.join(imagesDir, "destinations");
const roomsDir = path.join(imagesDir, "rooms");
const galleryDir = path.join(imagesDir, "gallery");
const iconsDir = path.join(publicDir, "icons");
const appDir = path.join(root, "src", "app");

const USER_AGENT =
  "AtithiDeluxeHomestayWebsite/1.0 (local hospitality site build; https://localhost)";

const downloads = [
  {
    key: "statueLandscape",
    file: "statue-landscape.webp",
    folder: destDir,
    width: 1920,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Statue_of_Unity_from_3km_distance.jpg/1920px-Statue_of_Unity_from_3km_distance.jpg",
    credit: "Pradeep717",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Statue_of_Unity_from_3km_distance.jpg",
    alt: "Statue of Unity across the Narmada valley in Ekta Nagar, Gujarat",
  },
  {
    key: "statueNarmada",
    file: "statue-narmada.webp",
    folder: destDir,
    width: 1920,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Statue_of_Unity_-_View_from_the_other_bank_of_Narmada.jpg/1920px-Statue_of_Unity_-_View_from_the_other_bank_of_Narmada.jpg",
    credit: "Pradeep717",
    license: "CC BY-SA 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Statue_of_Unity_-_View_from_the_other_bank_of_Narmada.jpg",
    alt: "Statue of Unity viewed from the opposite bank of the Narmada River",
  },
  {
    key: "statuePortrait",
    file: "statue-portrait.webp",
    folder: destDir,
    width: 1280,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Statue_of_Unity.jpg/1280px-Statue_of_Unity.jpg",
    credit: "Snehrashmi",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Statue_of_Unity.jpg",
    alt: "The Statue of Unity in Kevadiya, Gujarat, dedicated to Sardar Vallabhbhai Patel",
  },
  {
    key: "statueFull",
    file: "statue-full.webp",
    folder: destDir,
    width: 1920,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Full_Length_shot_of_The_Statue_of_Unity.jpg/1920px-Full_Length_shot_of_The_Statue_of_Unity.jpg",
    credit: "Veera.sj",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Full_Length_shot_of_The_Statue_of_Unity.jpg",
    alt: "Full-length view of the Statue of Unity against the sky",
  },
  {
    key: "statueLowAngle",
    file: "statue-low-angle.webp",
    folder: destDir,
    width: 1280,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/THE_STATUE_OF_UNITY.jpg/1280px-THE_STATUE_OF_UNITY.jpg",
    credit: "LIFEUNCUT",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:THE_STATUE_OF_UNITY.jpg",
    alt: "Looking up at the Statue of Unity in Ekta Nagar",
  },
  {
    key: "statueNight",
    file: "statue-night.webp",
    folder: destDir,
    width: 1920,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Statue_of_Unity%2C_Kevadiya%2C_Gujarat.jpg/1920px-Statue_of_Unity%2C_Kevadiya%2C_Gujarat.jpg",
    credit: "AAK1969",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Statue_of_Unity,_Kevadiya,_Gujarat.jpg",
    alt: "Statue of Unity illuminated in the evening at Kevadiya, Gujarat",
  },
  {
    key: "statueClose",
    file: "statue-close.webp",
    folder: destDir,
    width: 1920,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Statue_of_Unity_2.jpg/1920px-Statue_of_Unity_2.jpg",
    credit: "Basavaraj M",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Statue_of_Unity_2.jpg",
    alt: "Close scenic view of the Statue of Unity in Kevadia",
  },
  {
    key: "statueMid",
    file: "statue-mid.webp",
    folder: destDir,
    width: 1920,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Statue_of_Unity_C.jpg/1920px-Statue_of_Unity_C.jpg",
    credit: "Coolshaurya",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Statue_of_Unity_C.jpg",
    alt: "Statue of Unity seen from a short distance with surrounding landscape",
  },
  {
    key: "sardarSarovarDam",
    file: "sardar-sarovar-dam.webp",
    folder: destDir,
    width: 1920,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Sardar_Sarovar_Dam.jpg/1920px-Sardar_Sarovar_Dam.jpg",
    credit: "Jaydantara",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Sardar_Sarovar_Dam.jpg",
    alt: "Sardar Sarovar Dam on the Narmada River in Gujarat",
  },
  {
    key: "statueLawns",
    file: "statue-lawns.webp",
    folder: destDir,
    width: 852,
    url: "https://upload.wikimedia.org/wikipedia/commons/2/20/Statue_lawns.jpg",
    credit: "Notthebestusername",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Statue_lawns.jpg",
    alt: "Landscaped lawns and gardens with the Statue of Unity in the distance",
  },
  {
    key: "jungleSafari",
    file: "jungle-safari.webp",
    folder: destDir,
    width: 1600,
    url: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Asiatic_Lion.jpg",
    credit: "Paül14",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Asiatic_Lion.jpg",
    alt: "Asiatic lion photographed at a jungle safari park in India",
  },
  {
    key: "cactusGarden",
    file: "cactus-garden.webp",
    folder: destDir,
    width: 1600,
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Kroenleinia_grusonii.jpg/1920px-Kroenleinia_grusonii.jpg",
    credit: "Astur",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Kroenleinia_grusonii.jpg",
    alt: "Golden barrel cactus in a cactus garden display",
  },
];

const placeholderRooms = [
  {
    key: "dualSharing",
    file: "dual-sharing.webp",
    title: "Dual Sharing Room",
    subtitle: "Representative image",
    note: "Replace with an actual property photograph",
    occupancy: "2 Guests",
  },
  {
    key: "quadSharing",
    file: "quad-sharing.webp",
    title: "Quad Sharing Room",
    subtitle: "Representative image",
    note: "Replace with an actual property photograph",
    occupancy: "4 Guests",
  },
  {
    key: "propertyExterior",
    file: "property-exterior.webp",
    title: "Property Exterior",
    subtitle: "Image slot",
    note: "Add an actual exterior photograph of Atithi Deluxe Homestay",
    occupancy: "",
  },
  {
    key: "propertyInterior",
    file: "property-interior.webp",
    title: "Property Interior",
    subtitle: "Image slot",
    note: "Add an actual interior photograph of Atithi Deluxe Homestay",
    occupancy: "",
  },
  {
    key: "propertyCommon",
    file: "property-common.webp",
    title: "Homestay Spaces",
    subtitle: "Image slot",
    note: "Add additional authentic property photographs here",
    occupancy: "",
  },
];

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function placeholderSvg({ title, subtitle, note, occupancy }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1066" viewBox="0 0 1600 1066">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#191B1E"/>
        <stop offset="55%" stop-color="#24262A"/>
        <stop offset="100%" stop-color="#35373B"/>
      </linearGradient>
    </defs>
    <rect width="1600" height="1066" fill="url(#bg)"/>
    <rect x="64" y="64" width="1472" height="938" rx="28" fill="none" stroke="#FFF8F0" stroke-opacity="0.18" stroke-width="2"/>
    <path d="M760 250 L800 214 L840 250" fill="none" stroke="#FF6500" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M748 250 H852 V338 H748 Z" fill="none" stroke="#FFF9F0" stroke-width="6"/>
    <rect x="786" y="292" width="28" height="46" fill="#FF6500"/>
    <text x="800" y="430" text-anchor="middle" fill="#FFF9F0" font-family="Georgia, serif" font-size="54">${escapeXml(title)}</text>
    <text x="800" y="490" text-anchor="middle" fill="#FF6500" font-family="Arial, sans-serif" font-size="28" letter-spacing="4">${escapeXml(subtitle.toUpperCase())}</text>
    ${occupancy ? `<text x="800" y="545" text-anchor="middle" fill="#FFF8F0" font-family="Arial, sans-serif" font-size="24">${escapeXml(occupancy)}</text>` : ""}
    <text x="800" y="640" text-anchor="middle" fill="#FFF8F0" font-family="Arial, sans-serif" font-size="22">${escapeXml(note)}</text>
    <text x="800" y="780" text-anchor="middle" fill="#FFF9F0" fill-opacity="0.7" font-family="Arial, sans-serif" font-size="18">Atithi Deluxe Homestay · Ekta Nagar</text>
  </svg>`;
}

function pngToIco(png32) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const entry = Buffer.alloc(16);
  entry.writeUInt8(32, 0);
  entry.writeUInt8(32, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png32.length, 8);
  entry.writeUInt32LE(22, 12);

  return Buffer.concat([header, entry, png32]);
}

async function fetchBuffer(url) {
  const response = await fetch(url, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "image/*,*/*;q=0.8",
    },
    redirect: "follow",
  });
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

async function main() {
  await Promise.all([
    mkdir(destDir, { recursive: true }),
    mkdir(roomsDir, { recursive: true }),
    mkdir(galleryDir, { recursive: true }),
    mkdir(iconsDir, { recursive: true }),
    mkdir(appDir, { recursive: true }),
  ]);

  const manifest = {};
  const credits = ["# Photo credits\n"];

  for (const item of downloads) {
    process.stdout.write(`Downloading ${item.key}...\n`);
    const input = await fetchBuffer(item.url);
    const outputPath = path.join(item.folder, item.file);
    const converted = await sharp(input)
      .rotate()
      .resize({ width: item.width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(outputPath);
    const publicPath = `/images/${path.relative(imagesDir, outputPath).replaceAll("\\", "/")}`;
    manifest[item.key] = {
      src: publicPath,
      width: converted.width,
      height: converted.height,
      alt: item.alt,
      credit: item.credit,
      license: item.license,
      source: item.source,
    };
    credits.push(
      `- ${item.alt}. Photo: ${item.credit}. License: ${item.license}. Source: ${item.source}`,
    );
  }

  for (const room of placeholderRooms) {
    const svg = placeholderSvg(room);
    const outputPath = path.join(roomsDir, room.file);
    const converted = await sharp(Buffer.from(svg))
      .webp({ quality: 82 })
      .toFile(outputPath);
    manifest[room.key] = {
      src: `/images/rooms/${room.file}`,
      width: converted.width,
      height: converted.height,
      alt: `${room.title} — labelled representative image until an actual property photograph is added`,
      placeholder: true,
    };
  }

  const ogSource = path.join(destDir, "statue-landscape.webp");
  await sharp(ogSource)
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 82 })
    .toFile(path.join(publicDir, "og.jpg"));
  await sharp(ogSource)
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .webp({ quality: 80 })
    .toFile(path.join(publicDir, "og.webp"));

  const logoSource = path.join(imagesDir, "brand", "statue-of-unity.jpg");
  const squarePng = (size) =>
    sharp(logoSource)
      .rotate()
      .resize(size, size, { fit: "cover", position: "centre" })
      .ensureAlpha()
      .png({ compressionLevel: 9 });

  const png32 = await squarePng(32).toBuffer();
  const png192 = await squarePng(192).toBuffer();
  const png180 = await squarePng(180).toBuffer();
  const ico = pngToIco(png32);

  await writeFile(path.join(publicDir, "favicon-32.png"), png32);
  await writeFile(path.join(publicDir, "icon-192.png"), png192);
  await writeFile(path.join(publicDir, "apple-touch-icon.png"), png180);
  await writeFile(path.join(iconsDir, "favicon-32.png"), png32);
  await writeFile(path.join(publicDir, "favicon.ico"), ico);
  await writeFile(path.join(appDir, "favicon.ico"), ico);
  await writeFile(path.join(appDir, "apple-icon.png"), png180);
  await writeFile(path.join(appDir, "icon.png"), png192);

  await writeFile(
    path.join(root, "src", "config", "image-manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
  await writeFile(path.join(root, "PHOTO-CREDITS.md"), `${credits.join("\n")}\n`);

  console.log("Assets ready.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
