export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
}

export class InventoryService {
  private items: InventoryItem[] = [];

  addItem (item: InventoryItem): InventoryItem {
    if (!item.id || !item.name){
      throw new Error("Item ID and name are required");
    }

    if (!Number.isInteger(item.quantity) || item.quantity < 0) {
      throw new Error("Invalid quantity");
    }

    if (this.items.some((existing) => existing.id === item.id)) {
      throw new Error("Item already exists");
    }

    this.items.push({ ...item });
    return{ ...item };
  }

    getItems(): InventoryItem[] {
      return this.items.map((items) => ({ ...item }));
    }

    updateQuantity(id: string, quantity: number): InventoryItem {
      if (!Number.isInteger(quantity) || quantity < 0) {
        throw new Error("Invalid quantity");
      }

      const item = this.items.find((entry) => entry.id === id);

      if (!item) {
        throw new Error("Items not found");
      }

      item.quantity = quantity;
      return { ...item };
    }
  }
