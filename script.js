// Kata 1 - Caddie solidaire

const cart = [
    { name: "bananas", price: 1.2, quantity: 3 },
    { name: "apple", price: 1.2, quantity: 2 },
    { name: "orange", price: 3, quantity: 4 },
    { name: "lemon", price: 4, quantity: 5 },
    { name: "mango", price: 5, quantity: 1 },
];

function calculateTotal(items) {
  let total = 0;

  for (const item of items) {
    let lineTotal = item.price * item.quantity;

    if (item.quantity >= 5) {
      lineTotal *= 0.9;
    }

    total += lineTotal;
  }

  return Number(total.toFixed(2));
}

console.log (calculateTotal(cart));

// demandé par Julien en bonus

const calculateTotalv2 = items => Number(items.reduce((t, { price, quantity }) => t + price * quantity * (quantity >= 5 ? 0.9 : 1), 0).toFixed(2));
console.log(calculateTotalv2(cart));
