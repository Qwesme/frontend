export const CATEGORIES = ['Furniture', 'Lighting', 'Decor'] as const

export type Category = (typeof CATEGORIES)[number]

export interface Product {
  id: number
  name: string
  category: Category
  price: number
  image: string
  description: string
}

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Oak Lounge Chair', category: 'Furniture', price: 249, image: '/images/chair.jpg', description: 'A relaxed lounge chair with a solid oak frame and a woven linen seat. Easy to assemble and made to last.' },
  { id: 2, name: 'Studio Table Lamp', category: 'Lighting', price: 89, image: '/images/lamp.jpg', description: 'A soft, mushroom-shaped table lamp in matte ceramic. Warm, diffused light for evenings in.' },
  { id: 3, name: 'Forma Ceramic Vase', category: 'Decor', price: 39, image: '/images/vase.jpg', description: 'Hand-finished stoneware vase with an organic, asymmetric lip. Perfect for dried stems.' },
  { id: 4, name: 'Linen Sofa, 3-seat', category: 'Furniture', price: 1290, image: '/images/sofa.jpg', description: 'Deep, generous seating upholstered in washed European linen with removable covers.' },
  { id: 5, name: 'Round Oak Side Table', category: 'Furniture', price: 179, image: '/images/table.jpg', description: 'A compact round side table in solid oak with a natural oil finish.' },
  { id: 6, name: 'Terracotta Bottle', category: 'Decor', price: 49, image: '/images/bottle.jpg', description: 'A tall terracotta bottle with a hand-glazed finish. Sculptural on its own or in a group.' },
  { id: 7, name: 'Woven Jute Rug', category: 'Decor', price: 219, image: '/images/rug.jpg', description: 'A natural jute rug, flat woven for durability and texture underfoot.' },
  { id: 8, name: 'Brass Pendant Light', category: 'Lighting', price: 129, image: '/images/light.jpg', description: 'A spun-brass pendant that throws a warm pool of light over a table or reading nook.' },
]
