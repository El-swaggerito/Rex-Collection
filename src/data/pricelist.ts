import { Product, CLOTHING_SIZES, ONE_SIZE } from '../types/product';
import { asset } from '../utils/assets';
export const priceListProducts: Product[] = [
  { id: 'rex-apex-tee', name: 'Rex Apex Tee', price: 35000, category: 'Tops', image: asset('Rex Apex Tee Display.webp'), description: 'Classic roundneck tee', isNew: true, imageFit: 'contain', colors: ['Black', 'Orange'], sizes: CLOTHING_SIZES },
  { id: 'relentless-tee', name: 'Rex Relentless Tee', price: 35000, category: 'Tops', image: asset('Rex Relentless Tee.webp'), description: 'Relentless front print tee', isNew: true, imageFit: 'contain', sizes: CLOTHING_SIZES },
  { id: 'blacklongsleeve', name: 'Black Long Sleeve', price: 40000, category: 'Tops', image: asset('BlackLongsleeveDisplay.webp'), description: 'Premium long sleeve top', isNew: true, sizes: CLOTHING_SIZES },
  { id: 'purplelongsleeve', name: 'Purple Long Sleeve', price: 40000, category: 'Tops', image: asset('PurpleLongsleeveDisplay.webp'), description: 'Premium long sleeve top', isNew: true, sizes: CLOTHING_SIZES },
  { id: 'blacktracksuit', name: 'Rex AstroWorld Tracksuits Black', price: 75000, category: 'Outerwear', image: asset('Rex AstroWorld Tracksuits Black.webp'), description: 'Comfortable tracksuit set', colors: ['Black', 'Blue' ,'Green', 'Red'], isNew: true, sizes: CLOTHING_SIZES },
  { id: 'bluetracksuit', name: 'Rex AstroWorld Tracksuits Blue', price: 75000, category: 'Outerwear', image: asset('Rex AstroWorld Tracksuits Blue.webp'), description: 'Comfortable tracksuit set', colors: ['Blue', 'Black', 'Green', 'Red'], isNew: true, sizes: CLOTHING_SIZES },
  { id: 'inferno-tee', name: 'Rex Inferno Tee', price: 35000, category: 'Tops', image: asset('Rex Inferno Tee.webp'), description: 'Graphic tee with Inferno design', imageFit: 'contain', colors: ['White', 'Black'], sizes: CLOTHING_SIZES },
  { id: 'city-kings-tee', name: 'City of Kings Tee', price: 35000, category: 'Tops', image: asset('City of kings tee.webp'), description: 'Bold City of Kings graphic tee', imageFit: 'contain', colors: ['Green', 'Black'], sizes: CLOTHING_SIZES },
  { id: 'angelic-empire-tee', name: 'Angelic Empire Tee', price: 35000, category: 'Tops', image: asset('Angelic Empire Tee.webp'), description: 'Angelic Empire graphic tee', imageFit: 'contain', sizes: CLOTHING_SIZES },
  { id: 'joggers', name: 'Joggers', price: 25000, category: 'Bottoms', image: asset('Joggers.webp'), description: 'Comfort fit joggers', colors:['Black', 'Green'], sizes: CLOTHING_SIZES },
  { id: 'short', name: 'Short', price: 20000, category: 'Bottoms', image: asset('Short.webp'), description: 'Casual shorts', colors:['Black', 'Green'], sizes: CLOTHING_SIZES },
  { id: 'tanktop', name: 'Tanktop', price: 25000, category: 'Tops', image: asset('White Tanktop.webp'), description: 'Sleeveless tank top', colors: ['Black', 'White', 'Red'], sizes: CLOTHING_SIZES },
  { id: 'croptop', name: 'Croptop', price: 20000, category: 'Tops', image: asset('Pink Cropped.webp'), description: 'Stylish crop top', colors: ['White' ,'Black', 'Pink', ], sizes: CLOTHING_SIZES },
  { id: 'female-croptop', name: 'Female Croptop', price: 20000, category: 'Tops', image: asset('femalecroptop.webp'), description: 'Stylish cropped top', colors: ['Black', 'White'], sizes: CLOTHING_SIZES },
  { id: 'facecap', name: 'Facecap', price: 15000, category: 'Accessories', image: asset('Facecap1.webp'), description: 'Classic facecap', imageFit: 'contain', colors:['Black', 'Green', 'White', 'Red', 'Blue'], sizes: ONE_SIZE },
  { id: 'headwarmer', name: 'Headwarmer', price: 10000, category: 'Accessories', image: asset('Headwarmers.webp'), description: 'Warm headwear', imageFit: 'contain', colors:['Black', 'Green', 'White', 'Red', 'Blue'], sizes: ONE_SIZE },
  { id: 'bucket-hat', name: 'Bucket Hat', price: 15000, category: 'Accessories', image: asset('Bucket Hat.webp'), description: 'Bucket hat', imageFit: 'contain', colors:['Black', 'Green', 'White', 'Red', 'Blue'], sizes: ONE_SIZE },
];
