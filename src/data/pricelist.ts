import { Product, CLOTHING_SIZES, ONE_SIZE } from '../types/product';
import { asset } from '../utils/assets';
const skullCapImages = {
  Black: asset('rex-skull-cap-black.jpeg'),
  Pink: asset('rex-skull-cap-pink.jpeg'),
  Ash: asset('rex-skull-cap-ash.jpeg'),
  White: asset('rex-skull-cap-white.jpeg'),
};

export const skullCap: Product = {
  id: 'rex-skull-cap',
  name: 'Rex Skull Cap',
  price: 10000,
  category: 'Accessories',
  image: asset('rex-skull-cap-overview.jpeg'),
  imageFit: 'contain',
  description: 'The Reigning Kings skull cap features the crowned Rex logo on the front and a globe on the back. Its lightweight stretch fit sits close to the head.',
  sizes: ONE_SIZE,
  colors: Object.keys(skullCapImages),
  colorImages: skullCapImages,
  fabricCare: 'Fabric varies by colour. Check the individual colour photos for fabric details and follow the care label when washing.',
  isNew: true,
};

export const reigningKingsSet: Product = {
  id: 'rex-reigning-kings-set',
  disableQuickAdd: true,
  name: 'Rex Reigning Kings Hoodie & Shorts Set',
  price: 65000,
  category: 'Outerwear',
  image: asset('rex-reigning-kings-set.jpeg'),
  imageFit: 'contain',
  description: 'A beige zip-up hoodie and matching drawstring shorts with a black floral print and silver-tone studs. The crowned Rex logo sits on the chest and thigh, with the Reigning Kings globe across the back.',
  sizes: CLOTHING_SIZES,
  fabricCare: 'Follow the care labels on the hoodie and shorts for washing and drying instructions.',
  isNew: true,
};

export const alienWearTee: Product = {
  id: 'rex-alien-wear-tee',
  name: 'Rex Alien Wear Sleeveless Tee',
  price: 30000,
  category: 'Tops',
  image: asset('rex-alien-wear-front.jpeg'),
  imageFit: 'contain',
  description: 'This washed charcoal sleeveless tee pairs a framed alien and UFO graphic on the front with neon green “Abducted by Style” lettering on the back. Distressed details accent the shoulder and hem.',
  sizes: CLOTHING_SIZES,
  fabricCare: 'Stretch fit. Follow the garment label for washing and drying instructions.',
  disableQuickAdd: true,
  isNew: true,
};

const tanktopImages = {
  Black: asset('rex-tanktop-black.jpeg'),
  White: asset('rex-tanktop-white.jpeg'),
  Red: asset('rex-tanktop-red.jpeg'),
};

export const tanktop: Product = {
  id: 'tanktop',
  name: 'Tanktop',
  price: 25000,
  category: 'Tops',
  image: asset('rex-tanktop-overview.jpeg'),
  imageFit: 'contain',
  description: 'A sleeveless tank top with contrast trim, a Rex monogram on the chest and a crown on the back.',
  colors: Object.keys(tanktopImages),
  colorImages: tanktopImages,
  sizes: CLOTHING_SIZES,
};

const apexImages = {
  Orange: asset('rex-apex-orange.jpeg'),
  Black: asset('Rex Apex Tee Black.webp'),
};

export const cosmicLongSleeve: Product = {
  id: 'rex-cosmic-edition',
  name: 'Rex Cosmic Edition Long Sleeve',
  price: 35000,
  category: 'Tops',
  image: asset('rex-cosmic-both.jpeg'),
  imageFit: 'contain',
  description: 'A white tee with layered red-and-white striped sleeves and cutouts at the hem. A small alien emblem sits on the chest, with a UFO casting a red beam down the back.',
  sizes: CLOTHING_SIZES,
  fabricCare: 'Follow the garment label for washing and drying instructions.',
  disableQuickAdd: true,
  isNew: true,
};

export const priceListProducts: Product[] = [
  cosmicLongSleeve,
  alienWearTee,
  reigningKingsSet,
  skullCap,
  { id: 'rex-apex-tee', name: 'Rex Apex Tee', price: 35000, category: 'Tops', image: apexImages.Orange, description: 'Classic roundneck tee', imageFit: 'contain', colors: Object.keys(apexImages), colorImages: apexImages, sizes: CLOTHING_SIZES },
  { id: 'relentless-tee', name: 'Rex Relentless Tee', price: 35000, category: 'Tops', image: asset('Rex Relentless Tee.webp'), description: 'Relentless front print tee', imageFit: 'contain', sizes: CLOTHING_SIZES },
  { id: 'blacklongsleeve', name: 'Black Long Sleeve', price: 40000, category: 'Tops', image: asset('rex-black-long-sleeve.jpeg'), imageFit: 'contain', description: 'Premium long sleeve top', sizes: CLOTHING_SIZES },
  { id: 'purplelongsleeve', name: 'Purple Long Sleeve', price: 40000, category: 'Tops', image: asset('rex-purple-long-sleeve.jpeg'), imageFit: 'contain', description: 'Premium long sleeve top', sizes: CLOTHING_SIZES },
  { id: 'blacktracksuit', name: 'Rex AstroWorld Tracksuits Black', price: 75000, category: 'Outerwear', image: asset('Rex AstroWorld Tracksuits Black.webp'), description: 'Comfortable tracksuit set', colors: ['Black', 'Blue' ,'Green', 'Red'], sizes: CLOTHING_SIZES },
  { id: 'bluetracksuit', name: 'Rex AstroWorld Tracksuits Blue', price: 75000, category: 'Outerwear', image: asset('Rex AstroWorld Tracksuits Blue.webp'), description: 'Comfortable tracksuit set', colors: ['Blue', 'Black', 'Green', 'Red'], sizes: CLOTHING_SIZES },
  { id: 'inferno-tee', name: 'Rex Inferno Tee', price: 35000, category: 'Tops', image: asset('Rex Inferno Tee.webp'), description: 'Graphic tee with Inferno design', imageFit: 'contain', colors: ['White', 'Black'], sizes: CLOTHING_SIZES },
  { id: 'city-kings-tee', name: 'City of Kings Tee', price: 35000, category: 'Tops', image: asset('City of kings tee.webp'), description: 'Bold City of Kings graphic tee', imageFit: 'contain', colors: ['Green', 'Black'], sizes: CLOTHING_SIZES },
  { id: 'angelic-empire-tee', name: 'Angelic Empire Tee', price: 35000, category: 'Tops', image: asset('Angelic Empire Tee.webp'), description: 'Angelic Empire graphic tee', imageFit: 'contain', sizes: CLOTHING_SIZES },
  { id: 'joggers', name: 'Joggers', price: 25000, category: 'Bottoms', image: asset('Joggers.webp'), description: 'Comfort fit joggers', colors:['Black', 'Green'], sizes: CLOTHING_SIZES },
  { id: 'short', name: 'Short', price: 20000, category: 'Bottoms', image: asset('Short.webp'), description: 'Casual shorts', colors:['Black', 'Green'], sizes: CLOTHING_SIZES },
  tanktop,
  { id: 'croptop', name: 'Croptop', price: 20000, category: 'Tops', image: asset('Pink Cropped.webp'), description: 'Stylish crop top', colors: ['White' ,'Black', 'Pink', ], sizes: CLOTHING_SIZES },
  { id: 'female-croptop', name: 'Female Croptop', price: 20000, category: 'Tops', image: asset('femalecroptop.webp'), description: 'Stylish cropped top', colors: ['Black', 'White'], sizes: CLOTHING_SIZES },
  { id: 'facecap', name: 'Facecap', price: 15000, category: 'Accessories', image: asset('Facecap1.webp'), description: 'Classic facecap', imageFit: 'contain', colors:['Black', 'Green', 'White', 'Red', 'Blue'], sizes: ONE_SIZE },
  { id: 'headwarmer', name: 'Headwarmer', price: 10000, category: 'Accessories', image: asset('Headwarmers.webp'), description: 'Warm headwear', imageFit: 'contain', colors:['Black', 'Green', 'White', 'Red', 'Blue'], sizes: ONE_SIZE },
  { id: 'bucket-hat', name: 'Bucket Hat', price: 15000, category: 'Accessories', image: asset('Bucket Hat.webp'), description: 'Bucket hat', imageFit: 'contain', colors:['Black', 'Green', 'White', 'Red', 'Blue'], sizes: ONE_SIZE },
];
