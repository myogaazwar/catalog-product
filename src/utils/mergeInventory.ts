import type { InventoryModel } from '../types/model.types';
import type { Category, PriceList, ProductList } from '../types/raw.types';

export function mergeInventory(
  products: ProductList[],
  prices: PriceList[]
): InventoryModel {
  const productData = products[0];
  const priceData = prices[0];

  const result = {} as InventoryModel;

  for (const category of Object.keys(productData) as Category[]) {
    const priceMap = Object.fromEntries(
      priceData[category].map((p) => [p.key, p.value])
    ) as Record<string, number>;

    result[category] = [];

    for (const product of productData[category]) {
      const price = priceMap[product.key];
      if (price === undefined) continue;

      result[category].push({
        id: product.key,
        name: product.value,
        price,
      });
    }
  }

  return result;
}
