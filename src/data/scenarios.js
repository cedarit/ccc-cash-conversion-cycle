export const SCENARIOS = {
  healthy: {
    label: 'Healthy',
    biz: 'Mid-size retailer',
    dio: 60,
    dso: 25,
    dpo: 40,
    tone: 'ok',
    tagline: 'Supplier floats 40 days. You float the rest.',
    plainTagline: 'Your business is in decent shape. The supplier gives you 40 days before you have to pay — but you still wait 45 extra days for cash to come back.',
    caps: [
      ['📋  You Place an Order', 'Order placed. Supplier ships on 40-day credit terms.'],
      ['📦  Stock Arrives', 'Goods arrive. Your cash is now "sleeping" inside those boxes on the shelf.'],
      ['💸  You Pay the Supplier', 'Day 40 — money leaves your account to pay the supplier, even though nothing has sold yet.'],
      ['🛍️  A Customer Buys', 'Day 60 — someone finally buys! But they might pay by invoice, so you wait a little more.'],
      ['✅  Cash is Back', 'Day 85 — the customer pays. Your money is home. One full cycle done.'],
    ],
    narration: [
      "You order stock from a supplier. They're kind enough to say: 'pay us in 40 days.' Nothing leaves your account yet — you just made a promise.",
      "The boxes arrive at your warehouse. Your cash isn't gone yet, but it's 'frozen' inside this stock. Until someone buys it, you can't touch that money.",
      "Day 40 — time to pay the supplier. Cash leaves your bank account right now, even though those products are still on the shelf. This is the painful part.",
      "Day 60 — a customer finally buys! You're almost there. If they pay by card it's instant; if they pay by invoice you wait a bit longer.",
      "Day 85 — the customer's payment arrives. Your cash is back! You were out of pocket for 45 days (85 minus the 40-day credit). That's the Cash Conversion Cycle.",
    ],
  },
  strained: {
    label: 'Strained',
    biz: 'Slow-moving wholesale',
    dio: 110,
    dso: 45,
    dpo: 30,
    tone: 'warn',
    tagline: 'Inventory bloats, customers drag, suppliers tighten.',
    plainTagline: 'Things are tough. Stock takes 110 days to sell, customers take 45 days to pay, and the supplier wants money in just 30 days — before anything has even sold.',
    caps: [
      ['📋  You Place an Order', 'Order placed. Supplier only gives you 30 days to pay — a short window.'],
      ['📦  Stock Arrives', 'Goods arrive and fill the warehouse. Demand is slow — this could sit a long time.'],
      ['💸  You Pay the Supplier', 'Day 30 — you must pay the supplier NOW. But nothing has sold yet! Cash leaves the bank.'],
      ['🛍️  A Customer Buys', 'Day 110 — finally, a sale. You\'ve been waiting 110 days for this stock to move.'],
      ['⚠️  Cash Trickles Back', 'Day 155 — the customer finally pays. You were out of pocket for 125 days. That\'s serious pressure.'],
    ],
    narration: [
      "You order stock. But the supplier only gives you 30 days to pay. That's a short leash — you'll need to find that cash quickly.",
      "The stock arrives and sits in the warehouse. Demand is slow. These products could be here for months before anyone buys.",
      "Day 30 — you must pay the supplier RIGHT NOW. Your shelves are full but your bank account just took a hit. Nothing has sold yet.",
      "Day 110 — finally a sale. You've been carrying the cost of this stock for over three months. Your cash has been stuck for a long time.",
      "Day 155 — the customer eventually pays. You were out of pocket for 125 days. If this is every order, you constantly need extra cash just to keep going.",
    ],
  },
  negative: {
    label: 'Negative CCC',
    biz: 'Fast-selling / subscription-style',
    dio: 35,
    dso: 8,
    dpo: 95,
    tone: 'neg',
    tagline: 'Customers pay first. Suppliers wait. The cycle finances itself.',
    plainTagline: "This is the dream scenario. You collect cash from customers before you even have to pay the supplier. You're running the business on someone else's money.",
    caps: [
      ['📋  You Place an Order', 'Order placed. The supplier gives you a generous 95 days to pay — plenty of breathing room.'],
      ['📦  Stock Arrives & Sells Fast', 'Goods arrive and sell within 35 days. Fast-moving products are gold.'],
      ['🛍️  Customer Buys Immediately', 'Day 35 — sold already! Popular products fly off the shelf.'],
      ['✅  Cash Arrives in Days', 'Day 43 — customer pays in just 8 days. Your cash is back — and you still have 52 days before the supplier bill is due!'],
      ['🎉  You Pay the Supplier Last', 'Day 95 — only NOW do you pay the supplier. For 52 days you used their money interest-free. This is exceptional.'],
    ],
    narration: [
      "You place an order. The supplier gives you 95 days before you need to pay. That's over 3 months of breathing room — very generous terms.",
      "The stock arrives. Because it's popular, it sells within 35 days. Fast-selling products are powerful — they minimise the time money is 'frozen' in stock.",
      "Day 35 — someone buys! And because you sell direct or online, they pay almost immediately.",
      "Day 43 — cash is already back in your account. And here's the magic: you still have 52 days before you even need to pay the supplier.",
      "Day 95 — you pay the supplier. But by now you've already had the customer's cash for 52 days. You ran your business using the supplier's money — for free. This is why Amazon and subscription companies are so powerful.",
    ],
  },
};

export const COGS = 10_000_000;

export function getCCC(s) {
  return s.dio + s.dso - s.dpo;
}

export function getCCCColor(ccc) {
  if (ccc < 0) return 'var(--good)';
  if (ccc > 80) return 'var(--warn)';
  return 'var(--accent)';
}
