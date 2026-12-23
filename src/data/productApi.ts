// Data layer for products.
//
// Every function returns a Promise, so pages don't care where the data lives.
// When the backend exists, replace the bodies with fetch() calls.
import { PRODUCTS, type Product } from './products'

export async function listProducts(): Promise<Product[]> {
  return PRODUCTS
}
