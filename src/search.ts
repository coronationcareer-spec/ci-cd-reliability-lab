import {InvenotoryItem} from "./inventory";

export function searchInventory(
  item: InventoryItem[],
  query: string,
): InventoryItem[]{
    const normalizedQuery = query.toLowerCase();

    return items.filter((items) => 
      item.name.toLowerCase().includes(normalizedQuery),
    );
}
