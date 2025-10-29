const stock=["phone:7","lap:4","tablet:3","mouse:4","keybord:3"];

const MIN = 10;
const below = [];

for (const item of stock) {
    const [name, qtyStr] = item.split(':');
    const qty = parseInt(qtyStr, 10) || 0;
    if (qty < MIN) below.push({ name, qty });
}

console.log(`${below.length} items below minimum (${MIN}):`, below);