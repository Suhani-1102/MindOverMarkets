import { db, auth } from "./firebase.js";
import { setDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

let currentUser = null;
let isAuthReady = false;

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
    isAuthReady = true;
    console.log("✅ User loaded:", user.uid);
  } else {
    alert("Please login first");
    window.location.href = "login.html";
  }
});

// =============================

let startingBalance = 100000;
let balance = startingBalance;

// Dummy stock data
let stocks = [
  { name: "RELIANCE", price: 2500, prev: 2500 },
  { name: "TCS", price: 3700, prev: 3700 },
  { name: "INFY", price: 1550, prev: 1550 },
  { name: "HDFCBANK", price: 1650, prev: 1650 },
  { name: "ITC", price: 430, prev: 430 },
  { name: "SBIN", price: 720, prev: 720 }
];

// Portfolio
let portfolio = {};

const balanceEl = document.getElementById("balance");
const portfolioValueEl = document.getElementById("portfolioValue");
const profitLossEl = document.getElementById("profitLoss");
const stocksBody = document.getElementById("stocksBody");
const portfolioBody = document.getElementById("portfolioBody");
const resetBtn = document.getElementById("resetBtn");

// Format INR
function inr(num) {
  return "₹" + Math.round(num).toLocaleString("en-IN");
}

// =============================
// RENDER STOCKS
// =============================
function renderStocks() {
  stocksBody.innerHTML = "";

  stocks.forEach((s, index) => {
    const change = s.price - s.prev;

    const row = document.createElement("tr");

    row.innerHTML = `
      <td><b>${s.name}</b></td>
      <td>${inr(s.price)}</td>
      <td class="${change >= 0 ? "green" : "red"}">
        ${change >= 0 ? "+" : ""}${change.toFixed(1)}
      </td>
      <td><button onclick="buyStock(${index})">Buy</button></td>
      <td><button onclick="sellStock(${index})">Sell</button></td>
    `;

    stocksBody.appendChild(row);
  });
}

// =============================
// RENDER PORTFOLIO
// =============================
function renderPortfolio() {
  const keys = Object.keys(portfolio);

  if (keys.length === 0) {
    portfolioBody.innerHTML = `<tr><td colspan="5">No stocks bought yet.</td></tr>`;
    updateStats();
    return;
  }

  portfolioBody.innerHTML = "";

  keys.forEach((stockName) => {
    const p = portfolio[stockName];
    const stock = stocks.find((x) => x.name === stockName);

    const avgBuy = p.totalBuyCost / p.qty;
    const current = stock.price;
    const value = current * p.qty;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><b>${stockName}</b></td>
      <td>${p.qty}</td>
      <td>${inr(avgBuy)}</td>
      <td>${inr(current)}</td>
      <td>${inr(value)}</td>
    `;

    portfolioBody.appendChild(row);
  });

  updateStats();
}

// =============================
// UPDATE STATS + SAVE TO FIREBASE
// =============================
function updateStats() {
  balanceEl.textContent = inr(balance);

  let totalValue = 0;

  for (let stockName in portfolio) {
    const p = portfolio[stockName];
    const stock = stocks.find((x) => x.name === stockName);
    totalValue += stock.price * p.qty;
  }

  portfolioValueEl.textContent = inr(totalValue);

  let invested = 0;
  for (let stockName in portfolio) {
    invested += portfolio[stockName].totalBuyCost;
  }

  const pl = totalValue - invested;
  profitLossEl.textContent = inr(pl);

  if (pl > 0) profitLossEl.className = "green";
  else if (pl < 0) profitLossEl.className = "red";
  else profitLossEl.className = "";

  // ✅ SAVE PROFIT
  if (currentUser) {
    setDoc(doc(db, "users", currentUser.uid), {
      profitLoss: pl
    }, { merge: true });
  }
}

// =============================
// BUY STOCK
// =============================
window.buyStock = async function (index) {

  if (!isAuthReady) {
    alert("Please wait... loading user");
    return;
  }

  const stock = stocks[index];

  if (balance < stock.price) {
    alert("Not enough balance!");
    return;
  }

  // Deduct balance
  balance -= stock.price;

  // Add to portfolio
  if (!portfolio[stock.name]) {
    portfolio[stock.name] = { qty: 0, totalBuyCost: 0 };
  }

  portfolio[stock.name].qty += 1;
  portfolio[stock.name].totalBuyCost += stock.price;

  // ✅ DEBUG (optional but useful)
  console.log("Saving BUY trade for:", currentUser.uid);

  // ✅ SAVE TO FIREBASE (CORRECT FORMAT)
  await setDoc(doc(db, "simulation_trades", Date.now().toString()), {
    userId: currentUser.uid,
    stockName: stock.name,
    tradeType: "BUY",
    price: stock.price,
    qty: 1,
    date: new Date().toISOString()
  });

  // Re-render UI
  renderPortfolio();
};

// =============================
// SELL STOCK
// =============================
window.sellStock = async function (index) {

  if (!isAuthReady) return;

  const stock = stocks[index];

  if (!portfolio[stock.name] || portfolio[stock.name].qty <= 0) {
    alert("No stock to sell!");
    return;
  }

  portfolio[stock.name].qty -= 1;

  const avgBuy = portfolio[stock.name].totalBuyCost / (portfolio[stock.name].qty + 1);
  portfolio[stock.name].totalBuyCost -= avgBuy;

  balance += stock.price;

  if (portfolio[stock.name].qty === 0) {
    delete portfolio[stock.name];
  }

  // ✅ NOW THIS WILL WORK
  await setDoc(doc(db, "simulation_trades", Date.now().toString()), {
    userId: currentUser.uid,
    stockName: stock.name,
    tradeType: "SELL",
    price: stock.price,
    qty: 1,
    date: new Date().toISOString()
  });

  renderPortfolio();
};
  
// =============================
// PRICE UPDATE
// =============================
function updatePrices() {
  stocks.forEach((s) => {
    s.prev = s.price;
    const change = (Math.random() * 2 - 1) * (s.price * 0.01);
    s.price = Math.max(10, s.price + change);
  });

  renderStocks();
  renderPortfolio();
}

// =============================
// RESET
// =============================
resetBtn.addEventListener("click", () => {
  if (confirm("Reset simulation?")) {
    balance = startingBalance;
    portfolio = {};
    renderStocks();
    renderPortfolio();
  }
});

// =============================
// INIT
// =============================
renderStocks();
renderPortfolio();
setInterval(updatePrices, 5000);