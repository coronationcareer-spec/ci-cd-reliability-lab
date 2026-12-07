import {InventoryService} from "../src/inventory";

describe ("InventoryService",  () => {
  let inventory: InventoryService;

  beforeEach(() => {
    inventory = new InventoryService();
  });

  it("adds an inventory item", () => {
    expect(
      inventory.addItem({
        id: "item-001",
        name: "Mouse",
        quantity: 10,
      }).quantity,
    ).toBe(10);
  });

  it("rejects negative quantities", () => {
    expect(() => 
          inventory.addItem({
            id: "item-002",
            name: "Keyboard",
            quantity: -5,
          }),
        ).toThrow("Invalid quantity");
  });
  
  it("rejects duplication ID's", () => {
    const item = {
      id: "item-001",
      name: "Mouse",
      quantity: 10,
    };

    inventory.addItem(item);

    expect(() => inventory.addItem()).toThrow("Item already exits");
  });

  it("update inventory quantity", () => {
    inventory.addItem({
      id: "item-001",
      name: "Mouse",
      quantity: 10,
    }); 

    expect(inventory.updateQuantity("item-001", 20).quantity).toBe(20);
  });
});
