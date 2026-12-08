export type Product = {
  id: string
  name: string
  category: 'Apparel' | 'Footwear' | 'Accessories' | 'Home'
  price: number
  description: string
  details: string[]
  hue: number // drives the generated placeholder artwork color
  swatchCount: number
}

export const products: Product[] = [
  { id: 'p1', name: 'Essential Overshirt', category: 'Apparel', price: 3499, hue: 265, swatchCount: 3, description: 'A structured overshirt cut from brushed cotton twill, built to layer through every season.', details: ['100% brushed cotton twill', 'Relaxed, structured fit', 'Corozo button placket', 'Machine washable'] },
  { id: 'p2', name: 'Cloud Knit Sweater', category: 'Apparel', price: 2899, hue: 280, swatchCount: 4, description: 'A heavyweight knit with a soft brushed interior — the kind of sweater that becomes a daily habit.', details: ['Merino wool blend', 'Ribbed cuffs and hem', 'Regular fit', 'Dry clean recommended'] },
  { id: 'p3', name: 'Tapered Chino', category: 'Apparel', price: 2599, hue: 250, swatchCount: 3, description: 'A tapered chino with just enough stretch to move with you, from desk to dinner.', details: ['98% cotton, 2% elastane', 'Tapered leg', 'Hidden coin pocket', 'Machine washable'] },
  { id: 'p4', name: 'Minimal Trainer', category: 'Footwear', price: 5999, hue: 300, swatchCount: 2, description: 'A low-profile trainer in full-grain leather, built on a cushioned recycled-rubber sole.', details: ['Full-grain leather upper', 'Recycled rubber outsole', 'Memory foam insole', 'True to size'] },
  { id: 'p5', name: 'Desert Chukka', category: 'Footwear', price: 6499, hue: 30, swatchCount: 2, description: 'A suede chukka boot with a crepe sole, built for the transition into cooler months.', details: ['Premium suede upper', 'Natural crepe sole', 'Leather lining', 'Runs true to size'] },
  { id: 'p6', name: 'Trail Slide', category: 'Footwear', price: 1999, hue: 160, swatchCount: 3, description: 'A contoured slide with a textured footbed, equally at home at the beach or the gym.', details: ['Water-resistant EVA', 'Contoured footbed', 'Quick-dry construction', 'Unisex sizing'] },
  { id: 'p7', name: 'Structured Tote', category: 'Accessories', price: 4299, hue: 20, swatchCount: 2, description: 'A structured tote in vegetable-tanned leather that only gets better with age.', details: ['Vegetable-tanned leather', 'Interior zip pocket', 'Magnetic closure', 'Fits a 15" laptop'] },
  { id: 'p8', name: 'Everyday Belt', category: 'Accessories', price: 1499, hue: 15, swatchCount: 3, description: 'A full-grain leather belt with a solid brass buckle, built to be your only belt.', details: ['Full-grain leather', 'Solid brass buckle', '3.5cm width', 'Available in 4 sizes'] },
  { id: 'p9', name: 'Wool Scarf', category: 'Accessories', price: 1899, hue: 230, swatchCount: 4, description: 'A generously sized wool scarf, woven with a subtle herringbone texture.', details: ['100% merino wool', 'Herringbone weave', '180 x 30cm', 'Dry clean only'] },
  { id: 'p10', name: 'Ceramic Mug Set', category: 'Home', price: 1299, hue: 190, swatchCount: 3, description: 'A set of two stoneware mugs, hand-finished with a soft matte glaze.', details: ['Stoneware ceramic', 'Set of 2', 'Microwave & dishwasher safe', '350ml capacity'] },
  { id: 'p11', name: 'Linen Throw', category: 'Home', price: 2799, hue: 45, swatchCount: 3, description: 'A pre-washed linen throw with a relaxed drape, woven for everyday softness.', details: ['100% stonewashed linen', '130 x 170cm', 'Machine washable', 'Fringed edge'] },
  { id: 'p12', name: 'Scented Candle', category: 'Home', price: 999, hue: 10, swatchCount: 2, description: 'A soy wax candle with notes of cedar and amber, hand-poured in small batches.', details: ['Soy wax blend', '45-hour burn time', 'Cedar & amber notes', 'Reusable glass vessel'] },
]

export const categories = ['All', 'Apparel', 'Footwear', 'Accessories', 'Home'] as const
