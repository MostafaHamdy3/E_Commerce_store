import type { Product } from '../../services/products';
import {
  calculateDiscountedPrice,
  filterActiveProducts,
  groupProductsByCategory,
} from '../productHelpers';

const makeProduct = (overrides: Partial<Product>): Product =>
  ({ id: 1, title: 'Item', price: 100, category: 'beauty', ...overrides }) as Product;

describe('productHelpers', () => {
  it('applies the discount percentage to the price', () => {
    expect(calculateDiscountedPrice(200, 25)).toBe(150);
    expect(calculateDiscountedPrice(80, 0)).toBe(80);
  });

  it('groups products by category and caps each group', () => {
    const products = [
      makeProduct({ id: 1, category: 'beauty' }),
      makeProduct({ id: 2, category: 'beauty' }),
      makeProduct({ id: 3, category: 'beauty' }),
      makeProduct({ id: 4, category: 'laptops' }),
    ];

    const groups = groupProductsByCategory(products, 2);

    expect(groups).toEqual([
      { category: 'beauty', products: [products[0], products[1]] },
      { category: 'laptops', products: [products[3]] },
    ]);
  });

  it('drops deleted products', () => {
    const active = makeProduct({ id: 1 });
    const deleted = makeProduct({ id: 2, isDeleted: true });

    expect(filterActiveProducts([active, deleted])).toEqual([active]);
  });
});
