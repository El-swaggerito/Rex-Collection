import { Product } from './products';
import { asset } from '../utils/assets';
export const priceListProducts: Product[] = [
  { id: 'rex-apex-tee', name: 'Rex Apex Tee', price: 35000, category: 'Tops', image: asset('Rex Apex Tee Display.jpg'), description: 'Classic roundneck tee', isNew: true, imageFit: 'contain', colors: ['Black', 'Orange'] },
  { id: 'relentless-tee', name: 'Rex Relentless Tee', price: 35000, category: 'Tops', image: asset('Rex Relentless Tee.JPG'), description: 'Relentless front print tee', isNew: true, imageFit: 'contain' },
  { id: 'blacklongsleeve', name: 'Black Long Sleeve', price: 40000, category: 'Tops', image: asset('BlackLongsleeveDisplay.jpg'), description: 'Premium long sleeve top', isNew: true },
  { id: 'purplelongsleeve', name: 'Purple Long Sleeve', price: 40000, category: 'Tops', image: asset('PurpleLongsleeveDisplay.jpg'), description: 'Premium long sleeve top', isNew: true },
  { id: 'blacktracksuit', name: 'Rex AstroWorld Tracksuits Black', price: 75000, category: 'Outerwear', image: asset('Rex AstroWorld Tracksuits Black.jpg'), description: 'Comfortable tracksuit set', colors: ['Black', 'Blue' ,'Green', 'Red'], isNew: true },
  { id: 'bluetracksuit', name: 'Rex AstroWorld Tracksuits Blue', price: 75000, category: 'Outerwear', image: asset('Rex AstroWorld Tracksuits Blue.jpg'), description: 'Comfortable tracksuit set', colors: ['Blue', 'Black', 'Green', 'Red'], isNew: true },
  { id: 'inferno-tee', name: 'Rex Inferno Tee', price: 35000, category: 'Tops', image: asset('Rex Inferno Tee.jpg'), description: 'Graphic tee with Inferno design', imageFit: 'contain', colors: ['White', 'Black'] },
  { id: 'city-kings-tee', name: 'City of Kings Tee', price: 35000, category: 'Tops', image: asset('City of kings tee.jpg'), description: 'Bold City of Kings graphic tee', imageFit: 'contain', colors: ['Green', 'Black'] },
  { id: 'angelic-empire-tee', name: 'Angelic Empire Tee', price: 35000, category: 'Tops', image: asset('Angelic Empire Tee.jpg'), description: 'Angelic Empire graphic tee', imageFit: 'contain' },
  { id: 'joggers', name: 'Joggers', price: 25000, category: 'Bottoms', image: asset('Joggers.jpg'), description: 'Comfort fit joggers', colors:['Black', 'Green'] },
  { id: 'short', name: 'Short', price: 20000, category: 'Bottoms', image: asset('Short.jpg'), description: 'Casual shorts', colors:['Black', 'Green'] },
  { id: 'tanktop', name: 'Tanktop', price: 25000, category: 'Tops', image: asset('White Tanktop.jpeg'), description: 'Sleeveless tank top', colors: ['Black', 'White', 'Red']},
  { id: 'croptop', name: 'Croptop', price: 20000, category: 'Tops', image: asset('Pink Cropped.jpg'), description: 'Stylish crop top', colors: ['White' ,'Black', 'Pink', ] },
  { id: 'female-croptop', name: 'Female Croptop', price: 20000, category: 'Tops', image: asset('femalecroptop.jpeg'), description: 'Stylish cropped top', colors: ['Black', 'White']},
  { id: 'facecap', name: 'Facecap', price: 15000, category: 'Outerwear', image: asset('Facecap1.JPG'), description: 'Classic facecap', imageFit: 'contain', colors:['Black', 'Green', 'White', 'Red', 'Blue'] },
  { id: 'headwarmer', name: 'Headwarmer', price: 10000, category: 'Outerwear', image: asset('Headwarmers.JPG'), description: 'Warm headwear', imageFit: 'contain', colors:['Black', 'Green', 'White', 'Red', 'Blue'] },
  { id: 'bucket-hat', name: 'Bucket Hat', price: 15000, category: 'Outerwear', image: asset('Bucket Hat.jpg'), description: 'Bucket hat', imageFit: 'contain', colors:['Black', 'Green', 'White', 'Red', 'Blue'] },
];
