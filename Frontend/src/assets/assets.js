// ================= IMPORTS =================

import Contactus from './Contactus.png';
import front from './front.png';
import fireoffer from './fireoffer.png';

import lenenshirtbeige from './lenenshirtbeige.png';
import lenenshirtgreen from './lenenshirtgreen.png';
import lenenshirtwhite from './lenenshirtwhite.png';

import linenpantbeige from './linenpantbeige.png';
import linenpantwhite from './linenpantwhite.png';

import girlblueofficewearfull from './girlblueofficewearfull.png';
import girlspant from './girlspant.png';
import girlspantloosfit from './girlspantloosfit.png';

import girlspinktop from './girlspinktop.png';
import girlstop from './girlstop.png';

import logoscorp from './logoscorp.png';

import womenoffice from './womenoffice.png';
import womenoffice2 from './womenoffice2.png';

import bluelenenshirt from './bluelenenshirt.png';

import menlenenfullsetbeigeshirtbrownpant from './menlenenfullsetbeigeshirtbrownpant.png';

import suitformalpantmen from './suitformalpantmen.png';

import Aboutus from './Aboutus.png';

import user from './user.png';
import search from './search.png';
import cart from './cart.png';
import menu from './menu.png';
import dropdown from './dropdown.png';
import quality from './quality.png';
import returnpolicy from './returnpolicy.png';
import services from './services.png';
import searchicon from './searchicon.png';
import crossicon from './crossicon.png';
import bin from './bin.png';
import star_icon from './star_icon.png';
import half_star_icon from './half_star_icon.png'
import logoscorp1 from './logoscorp1.png'


// ================= LOGOS EXPORT =================

export const logos = {
  logoscorp,
  user,
  search,
  cart,
  menu,
  dropdown,
  quality,
  returnpolicy,
  services,
  searchicon,
  crossicon,
  bin,
  star_icon,
  half_star_icon,
  logoscorp1,
};


// ================= ASSETS EXPORT =================

export const assets = {
  Contactus,
  Aboutus,
  front,
  fireoffer,

  lenenshirtbeige,
  lenenshirtgreen,
  lenenshirtwhite,

  linenpantbeige,
  linenpantwhite,

  girlblueofficewearfull,
  girlspant,
  girlspantloosfit,

  girlspinktop,
  girlstop,

  womenoffice,
  womenoffice2,

  bluelenenshirt,
  menlenenfullsetbeigeshirtbrownpant,

  suitformalpantmen,
 
};


export const products = [

  {
    _id: "aaaa",
    name: "Women's Office Wear",
    description: "Premium oversized blue formal shirt paired with elegant white trousers.",
    price: 120,
    image: [womenoffice],
    category: "Women",
    subCategory: "Office Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456789,
    bestseller: true,
  },

  {
    _id: "aaab",
    name: "Executive Blue Blazer Set",
    description: "Luxury blue blazer with matching formal pants.",
    price: 165,
    image: [girlblueofficewearfull],
    category: "Women",
    subCategory: "Office Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456790,
    bestseller: true,
  },

  {
    _id: "aaac",
    name: "White Formal Office Set",
    description: "Classic white office shirt with premium formal trousers.",
    price: 125,
    image: [womenoffice2],
    category: "Women",
    subCategory: "Office Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456791,
    bestseller: true,
  },

  {
    _id: "aaad",
    name: "Blue Linen Shirt",
    description: "Luxury light blue linen shirt with premium styling.",
    price: 95,
    image: [bluelenenshirt],
    category: "Men",
    subCategory: "Top Wear",
    size: ["M", "L", "XL"],
    date: 123456792,
    bestseller: true,
  },

  {
    _id: "aaae",
    name: "Classic White Linen Shirt",
    description: "Soft white linen shirt designed for elegant aesthetics.",
    price: 100,
    image: [lenenshirtwhite],
    category: "Men",
    subCategory: "Top Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456793,
    bestseller: true,
  },

  {
    _id: "aaaf",
    name: "Premium Green Linen Shirt",
    description: "Premium green linen shirt with a modern luxury finish.",
    price: 98,
    image: [lenenshirtgreen],
    category: "Men",
    subCategory: "Top Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456794,
    bestseller: false,
  },

  {
    _id: "aaag",
    name: "Premium Beige Linen Shirt",
    description: "Modern beige linen shirt with luxury fashion finish.",
    price: 105,
    image: [lenenshirtbeige],
    category: "Men",
    subCategory: "Top Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456795,
    bestseller: false,
  },

  {
    _id: "aaah",
    name: "Premium White Linen Pant",
    description: "Elegant white linen pants crafted for a clean premium look.",
    price: 75,
    image: [linenpantwhite],
    category: "Men",
    subCategory: "Bottom Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456796,
    bestseller: false,
  },

  {
    _id: "aaai",
    name: "Premium Beige Linen Pant",
    description: "Comfortable beige linen pants with luxury styling.",
    price: 78,
    image: [linenpantbeige],
    category: "Men",
    subCategory: "Bottom Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456797,
    bestseller: false,
  },

  {
    _id: "aaaj",
    name: "Blue Linen Premium Set",
    description: "Luxury blue linen shirt paired with premium white linen pants.",
    price: 180,
    image: [fireoffer],
    category: "Men",
    subCategory: "Full Set",
    size: ["S", "M", "L", "XL"],
    date: 123456798,
    bestseller: true,
  },

  {
    _id: "aaak",
    name: "Beige Linen Full Set",
    description: "Premium beige linen shirt and trouser combination.",
    price: 170,
    image: [menlenenfullsetbeigeshirtbrownpant],
    category: "Men",
    subCategory: "Full Set",
    size: ["S", "M", "L", "XL"],
    date: 123456799,
    bestseller: true,
  },

  {
    _id: "aaal",
    name: "Soft Pink Top",
    description: "Elegant pink top designed for modern everyday styling.",
    price: 65,
    image: [girlspinktop],
    category: "Women",
    subCategory: "Top Wear",
    size: ["S", "M", "L"],
    date: 123456800,
    bestseller: false,
  },

  {
    _id: "aaam",
    name: "Women's Casual Top",
    description: "Premium casual top with a stylish and comfortable fit.",
    price: 60,
    image: [girlstop],
    category: "Women",
    subCategory: "Top Wear",
    size: ["S", "M", "L"],
    date: 123456801,
    bestseller: false,
  },

  {
    _id: "aaan",
    name: "Women's Formal Pant",
    description: "Elegant women's formal trousers for office and events.",
    price: 70,
    image: [girlspant],
    category: "Women",
    subCategory: "Bottom Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456802,
    bestseller: false,
  },

  {
    _id: "aaao",
    name: "Women's Loose Fit Pant",
    description: "Relaxed loose-fit pants offering style and comfort.",
    price: 72,
    image: [girlspantloosfit],
    category: "Women",
    subCategory: "Bottom Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456803,
    bestseller: true,
  },

  {
    _id: "aaap",
    name: "Women's Suit Formal Pant",
    description: "Professional formal pants tailored for a sophisticated look.",
    price: 82,
    image: [suitformalpantmen],
    category: "Women",
    subCategory: "Bottom Wear",
    size: ["S", "M", "L", "XL"],
    date: 123456804,
    bestseller: false,
  },

];

