import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  doc,
  getDoc,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const analyticsBox = document.getElementById("analyticsBox");

function metricCard(title, value, note = "") {
  return `
    <div class="card">
      <h2>${title}</h2>
      <p style="font-size:22px; font-weight:bold;">${value}</p>
      <p class="small">${note}</p>
    </div>
  `;
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  analyticsBox.innerHTML = "";

  try {

    // =========================
    // USER DATA
    // =========================
    const userSnap = await getDoc(doc(db, "users", user.uid));
    const userData = userSnap.exists() ? userSnap.data() : {};

    // =========================
    // PRE & POST
    // =========================
    const preSnap = await getDoc(doc(db, "pre_test_results", user.uid));
    const postSnap = await getDoc(doc(db, "post_test_results", user.uid));

    const pre = preSnap.exists() ? preSnap.data() : null;
    const post = postSnap.exists() ? postSnap.data() : null;

    // =========================
    // LESSON COMPLETION
    // =========================
    const lessonSnap = await getDocs(collection(db, "lessonProgress"));
    let lessonsCompleted = 0;

    lessonSnap.forEach(doc => {
      if (doc.data().email === user.email) {
        lessonsCompleted++;
      }
    });

    // =========================
    // QUIZ AVERAGE + WEAK TOPIC
    // =========================
    const quizSnap = await getDocs(collection(db, "quiz_results"));

    let quizAvg = 0;
    let quizCount = 0;

    quizSnap.forEach(doc => {
      const data = doc.data();
      if (data.userId === user.uid) {
        quizAvg += data.percentage;
        quizCount++;
      }
    });

    if (quizCount > 0) {
      quizAvg = Math.round(quizAvg / quizCount);
    }

    // Weak Topic Detection
    let weakArea = "None";
    if (quizAvg < 40) weakArea = "Basics are weak";
    else if (quizAvg < 70) weakArea = "Need more practice";
    else weakArea = "Strong understanding";

    // =========================
    // TRADES + PROFIT GRAPH
    // =========================
    const tradeSnap = await getDocs(collection(db, "simulation_trades"));

    let trades = 0;
    let labels = [];
    let profits = [];
    let runningProfit = 0;

    tradeSnap.forEach(doc => {
      const data = doc.data();

      if (data.userId === user.uid) {
        trades++;

        labels.push(data.date.substring(0, 10));

        if (data.tradeType === "SELL") {
          runningProfit += data.price * data.qty;
        } else {
          runningProfit -= data.price * data.qty;
        }

        profits.push(runningProfit);
      }
    });

    // =========================
    // IMPROVEMENT
    // =========================
    let improvement = "N/A";
    if (pre && post) {
      improvement = `${post.percentage - pre.percentage}%`;
    }

    // =========================
    // PERSONALIZED SUGGESTION
    // =========================
    let suggestion = "Keep going 👍";

    if (quizAvg < 40) {
      suggestion = "Revise lessons again 📘";
    } else if (quizAvg < 70) {
      suggestion = "Practice more quizzes 🧠";
    } else {
      suggestion = "Try advanced trading 🚀";
    }

    // =========================
    // DISPLAY
    // =========================
    analyticsBox.innerHTML += metricCard("Pre-Test Score", pre ? `${pre.percentage}%` : "Not Done");
    analyticsBox.innerHTML += metricCard("Post-Test Score", post ? `${post.percentage}%` : "Not Done");
    analyticsBox.innerHTML += metricCard("Improvement", improvement);
    analyticsBox.innerHTML += metricCard("Lessons Completed", `${lessonsCompleted}/5`);
    analyticsBox.innerHTML += metricCard("Quiz Average", `${quizAvg}%`);
    analyticsBox.innerHTML += metricCard("Weak Area", weakArea);
    analyticsBox.innerHTML += metricCard("Suggestion", suggestion);
    analyticsBox.innerHTML += metricCard("Total Trades", trades);
    analyticsBox.innerHTML += metricCard(
      "Profit/Loss",
      `₹${userData && userData.profitLoss ? userData.profitLoss : 0}`
    );

    // =========================
    // CHART
    // =========================
    const ctx = document.getElementById("profitChart");

    if (ctx && profits.length > 0) {
      new Chart(ctx, {
        type: "line",
        data: {
          labels: labels,
          datasets: [{
            label: "Profit Trend",
            data: profits,
            borderWidth: 2,
            tension: 0.3
          }]
        }
      });
    }

  } catch (error) {
    console.error("Analytics Error:", error);
    analyticsBox.innerHTML = "Error loading analytics";
  }
});