const {addItem, removeItem, getTotalItems} = require('../cart.js');

 //Testing addItem function
  describe("addItem", () => {
 // positive cases
   test("adds a new item with a valid name and quantity to an empty cart", () => {
    let cart = [];
    addItem(cart, "Mango", 3);
    expect(cart).toEqual([{ name: "Mango", quantity: 3 }]);
  });

    test("throws an error when adding an item with negative quantity", () => {
    let cart = [];
    expect(() => addItem(cart, "Apple", -3)).toThrow(
      "Invalid input: item must be a string and quantity must be a positive number."
    );
  });

  test("throws an error when adding an item with quantity zero", () => {
    let cart = [];
    expect(() => addItem(cart, "Watermelon", 0)).toThrow(
      "Invalid input: item must be a string and quantity must be a positive number."
    );
  });

});


//testing removeItem function
describe ("removeItem", () => {
    //positive case
   test("removes an existing item from the cart", () => {
    let cart = [
      { name: "Apple", quantity: 4 },
      { name: "Watermelon", quantity: 2 }
    ];

    removeItem(cart, "Apple");

    expect(cart).toEqual([{ name: "Watermelon", quantity: 2 }]);
});
    //negative case
    test("attempt to remove an item not in the cart.", () => {
        let cart = [
            {name: "Apple", quantity: 4 },
      { name: "Watermelon", quantity: 2 }
        ];
       removeItem(cart, "Orange");
       //the cart remain unchanged
       expect(cart).toEqual([
            {name: "Apple", quantity: 4 },
      { name: "Watermelon", quantity: 2 }
        ]);
});
    //edge case
    test("remove the last item from the cart", () => {
        let cart = [{name: "Apple", quantity: 1}];
        removeItem(cart, "Apple");
        //returns the updated cart empty array
        expect(cart).toEqual[{}];
    });
    });


describe ("getTotalItems", () => {
    //positive case
    test("Calculate the total number of items correctly", () => {
        let cart = [
            {name: "Apple", quantity: 4},
      {name: "Watermelon", quantity: 2}
        ];
        const total = getTotalItems(cart);
        expect(total).toBe(6);
    });
    //negative case
    test("returns 0 for an empty cart", () => {
        let cart = []; // empty cart
        const total = getTotalItems(cart);
        expect(total).toBe(0);
    });
    //edge case with unusually large quantities
    test("Calculate with large quantities", () => {
        let cart = [
            {name: "Lemon", quantity: 1000000},
            {name: "Orange", quantity: 3000000}
        ];
        const total = getTotalItems(cart);
        expect(total).toBe(4000000);
    })

});
