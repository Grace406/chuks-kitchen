import jollof400 from '../assets/img/jollof-400.webp';
import jollof800 from '../assets/img/jollof-800.webp';
import swallow400 from '../assets/img/swallow-400.webp';
import swallow800 from '../assets/img/swallow-800.webp';
import grills400 from '../assets/img/grills-400.webp';
import grills800 from '../assets/img/grills-800.webp';
import sweetTreats400 from '../assets/img/sweet-treats-400.webp';
import sweetTreats800 from '../assets/img/sweet-treats-800.webp';
import jollofChicken400 from '../assets/img/jollof-&-fried-chicken-400.webp';
import jollofChicken800 from '../assets/img/jollof-&-fried-chicken-800.webp';
import pepperSoup400 from '../assets/img/pepper-soup-400.webp';
import pepperSoup800 from '../assets/img/pepper-soup-800.webp';
import egusiSoup400 from '../assets/img/egusi-soup-400.webp';
import egusiSoup800 from '../assets/img/egusi-soup-800.webp';

export const CATEGORIES = [
  {
    id: 'jollof',
    name: 'Jollof Delights',
    image: jollof400,
    srcSet: `${jollof400} 400w, ${jollof800} 800w`,
    alt: 'Jollof rice served with fried chicken',
    mobileVisible: true,
  },
  {
    id: 'swallow',
    name: 'Swallow & Soups',
    image: swallow400,
    srcSet: `${swallow400} 400w, ${swallow800} 800w`,
    alt: 'Swallow served with Nigerian soup',
    mobileVisible: true,
  },
  {
    id: 'grills',
    name: 'Grills & BBQ',
    image: grills400,
    srcSet: `${grills400} 400w, ${grills800} 800w`,
    alt: 'Grilled skewers and BBQ',
    mobileVisible: true,
  },
  {
    id: 'treats',
    name: 'Sweet Treats',
    image: sweetTreats400,
    srcSet: `${sweetTreats400} 400w, ${sweetTreats800} 800w`,
    alt: 'Assorted Nigerian sweet treats',
    mobileVisible: false,
  },
  {
    id: 'pepper-soup',
    name: 'Pepper Soups',
    image: pepperSoup400,
    srcSet: `${pepperSoup400} 400w, ${pepperSoup800} 800w`,
    alt: 'Spicy Nigerian tilapia pepper soup',
    mobileVisible: false,
  },
  {
    id: 'traditional',
    name: 'Traditional Pots',
    image: egusiSoup400,
    srcSet: `${egusiSoup400} 400w, ${egusiSoup800} 800w`,
    alt: 'Rich Egusi soup with pounded yam',
    mobileVisible: false,
  },
];

export const MENU_ITEMS = [
  {
    id: 'jollof-fried-chicken',
    name: 'Jollof Rice & Fried Chicken',
    description:
      'Our signature Jollof rice, cooked to perfection, served with succulent fried chicken.',
    price: 3500,
    categories: ['jollof'],
    image: jollofChicken400,
    srcSet: `${jollofChicken400} 400w, ${jollofChicken800} 800w`,
    alt: 'Jollof rice served with fried chicken',
    mobileVisible: true,
  },
  {
    id: 'spicy-tilapia-pepper-soup',
    name: 'Spicy Tilapia Pepper Soup',
    description:
      'A comforting and spicy soup with tender tilapia fish, a true Nigerian delicacy.',
    price: 3500,
    categories: ['pepper-soup', 'swallow', 'traditional'],
    image: pepperSoup400,
    srcSet: `${pepperSoup400} 400w, ${pepperSoup800} 800w`,
    alt: 'Spicy tilapia pepper soup in a bowl',
    mobileVisible: true,
  },
  {
    id: 'jollof-smoked-chicken',
    name: 'Jollof Rice & Smoked Chicken',
    description:
      'Our signature smoky party Jollof rice, cooked to perfection, served with tender smoked chicken.',
    price: 3500,
    categories: ['jollof'],
    image: jollof400,
    srcSet: `${jollof400} 400w, ${jollof800} 800w`,
    alt: 'Jollof Rice and Smoked Chicken',
    mobileVisible: true,
  },
  {
    id: 'egusi-pounded-yam',
    name: 'Egusi Soup & Pounded Yam',
    description:
      'Rich and savory Egusi soup with assorted meats, paired with freshly pounded yam.',
    price: 3500,
    categories: ['swallow', 'traditional'],
    image: egusiSoup400,
    srcSet: `${egusiSoup400} 400w, ${egusiSoup800} 800w`,
    alt: 'Egusi Soup and Pounded Yam',
    mobileVisible: false,
  },
  {
    id: 'suya-grill-platter',
    name: 'Spiced BBQ & Grill Skewers',
    description:
      'Flame-grilled beef skewers seasoned with authentic yaji spice and roasted peppers.',
    price: 4000,
    categories: ['grills'],
    image: grills400,
    srcSet: `${grills400} 400w, ${grills800} 800w`,
    alt: 'Flame-grilled Nigerian BBQ skewers',
    mobileVisible: false,
  },
  {
    id: 'sweet-treats-box',
    name: 'Chuks Sweet Treats Box',
    description:
      'Freshly made golden pastries and sweet Nigerian snacks, perfect for sharing or dessert.',
    price: 2500,
    categories: ['treats'],
    image: sweetTreats400,
    srcSet: `${sweetTreats400} 400w, ${sweetTreats800} 800w`,
    alt: 'Chuks Sweet Treats dessert box',
    mobileVisible: false,
  },
];

export function formatNaira(amount) {
  return `₦${amount.toLocaleString('en-NG')}`;
}
