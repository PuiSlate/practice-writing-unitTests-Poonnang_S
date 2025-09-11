function addItem(cart, item, quantity) {
  if (typeof item !== "string" || typeof quantity !== "number" || quantity <= 0) {
    throw new Error("Invalid input: item must be a string and quantity must be a positive number.");
  }

  let existingItem = cart.find(cartItem => cartItem.name === item);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ name: item, quantity: quantity });
  }

  return cart;
}


  
function removeItem(cart, item) {
   if (!Array.isArray(cart)) throw new Error("Cart must be an array");
  if (typeof item !== "string" || item.trim() === "") {
    throw new Error("Item must be a non-empty string");
  }

  let index = cart.findIndex(cartItem => cartItem.name === item);
  if (index !== -1) {
    cart.splice(index, 1);
  }
  return cart;
}

function getTotalItems(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0);
}


module.exports = {addItem, removeItem, getTotalItems};