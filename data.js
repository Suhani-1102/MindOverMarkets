// ===============================
// LESSON CONTENT
// ===============================

export const lessons = [
  {
    id: "L1",
    title: "Stock Market Basics",
    content: `
The stock market is a platform where shares of companies are bought and sold.

What is a Share?
A share represents small ownership in a company. If you buy shares, you become a part owner.

What is a Stock Exchange?
It is a marketplace where shares are traded.
Examples: NSE (National Stock Exchange), BSE (Bombay Stock Exchange).

Investor vs Trader:
Investor → Long-term (years)
Trader → Short-term (minutes/days)

Why invest?
- Wealth creation
- Beat inflation
- Achieve financial goals
`
  },

  {
    id: "L2",
    title: "Fundamental Analysis",
    content: `
Fundamental Analysis studies company financial health.

Important factors:
- Revenue growth
- Net Profit
- Debt level
- Business model
- Management quality

Important Ratios:
P/E Ratio → Price compared to earnings
EPS → Earnings per share
ROE → Return on equity
Debt-to-Equity → Company debt level

Used mainly by long-term investors.
`
  },

  {
    id: "L3",
    title: "Technical Analysis",
    content: `
Technical Analysis studies price charts.

Main Concepts:
Trend → Uptrend / Downtrend
Support → Price floor
Resistance → Price ceiling

Indicators Used on Charts:

1. Moving Average (MA)
Shows average price over time.
Helps identify trend direction.

2. RSI (Relative Strength Index)
Measures overbought & oversold levels.
Above 70 → Overbought
Below 30 → Oversold

3. MACD
Shows momentum & trend reversal signals.

4. Volume
Shows strength of price movement.

Used mainly by traders.
`
  },

  {
    id: "L4",
    title: "Risk Management",
    content: `
Risk management protects your capital.

Rules:
- Risk only 1-2% per trade
- Always use Stop-loss
- Diversify investments
- Do not overtrade

Stop-loss:
Pre-decided exit point to limit loss.

Without risk management, trading becomes gambling.
`
  },

  {
    id: "L5",
    title: "Trading Psychology",
    content: `
Trading psychology controls emotions.

Common emotions:
Greed → Overtrading
Fear → Early exit
Revenge trading → Trading after loss emotionally

Best Practices:
- Follow trading plan
- Maintain discipline
- Keep trading journal
- Avoid emotional decisions
`
  }
];


// ===============================
// PRE TEST (Simple Level)
// ===============================

export const preTestQuestions = [
  {
    q: "What is a share?",
    options: ["Loan", "Ownership", "Tax", "Gold"],
    ans: 1
  },
  {
    q: "Stock market is used for?",
    options: ["Buying shares", "Buying cars", "Buying land", "Shopping"],
    ans: 0
  },
  {
    q: "Investor invests for?",
    options: ["Long term", "5 minutes", "1 hour", "1 day"],
    ans: 0
  },
  {
    q: "Stop-loss helps to?",
    options: ["Reduce loss", "Increase loss", "Double money", "Pay tax"],
    ans: 0
  },
  {
    q: "Charts are used in?",
    options: ["Technical analysis", "Cooking", "Sports", "Weather"],
    ans: 0
  }
];


// ===============================
// POST TEST (Advanced Level)
// ===============================

export const postTestQuestions = [
  {
    q: "If RSI is above 70, market is considered?",
    options: ["Oversold", "Overbought", "Stable", "Bearish"],
    ans: 1
  },
  {
    q: "Debt-to-Equity ratio shows?",
    options: ["Company debt level", "Chart pattern", "Trend direction", "Volume strength"],
    ans: 0
  },
  {
    q: "Moving Average helps to identify?",
    options: ["Trend direction", "Company CEO", "Tax rate", "Dividend date"],
    ans: 0
  },
  {
    q: "Risk per trade should be ideally?",
    options: ["1-2%", "50%", "25%", "100%"],
    ans: 0
  },
  {
    q: "Revenge trading happens due to?",
    options: ["Emotion after loss", "Long term plan", "High ROE", "Low P/E"],
    ans: 0
  }
];


// ===============================
// LESSON QUIZZES
// ===============================

export const lessonQuizzes = {

  L1: [
    { q: "NSE is a?", options: ["Stock exchange", "Bank", "School", "Company"], ans: 0 },
    { q: "Trader works for?", options: ["Short term", "10 years", "Retirement", "Lifetime"], ans: 0 }
  ],

  L2: [
    { q: "P/E ratio is used in?", options: ["Fundamental Analysis", "Technical Analysis", "Psychology", "Taxation"], ans: 0 },
    { q: "ROE stands for?", options: ["Return on Equity", "Rate of Entry", "Rise of Exchange", "Risk of Earnings"], ans: 0 }
  ],

  L3: [
    { q: "RSI below 30 indicates?", options: ["Oversold", "Overbought", "Uptrend", "Sideways"], ans: 0 },
    { q: "Moving Average shows?", options: ["Trend", "Debt", "Profit", "Tax"], ans: 0 }
  ],

  L4: [
    { q: "Stop-loss is used for?", options: ["Limiting loss", "Increasing loss", "Profit booking", "Tax saving"], ans: 0 },
    { q: "Good risk per trade?", options: ["1-2%", "80%", "60%", "40%"], ans: 0 }
  ],

  L5: [
    { q: "Greed leads to?", options: ["Overtrading", "Discipline", "Planning", "Patience"], ans: 0 },
    { q: "Trading journal helps in?", options: ["Improving performance", "Tax filing", "Buying shares", "Selling gold"], ans: 0 }
  ]
};