import { db } from "./firebase.js";
import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const tableBody = document.querySelector("#dataTable tbody");
const downloadBtn = document.getElementById("downloadBtn");

let finalData = [];

async function loadData() {
  try {
    const preSnapshot = await getDocs(collection(db, "pre_test_results"));
    const postSnapshot = await getDocs(collection(db, "post_test_results"));

    let preData = {};
    let postData = {};

    // Store pre-test
    preSnapshot.forEach(doc => {
      const data = doc.data();
      const uid = data.userId;
      preData[uid] = data.percentage || 0;
    });

    // Store post-test
    postSnapshot.forEach(doc => {
      const data = doc.data();
      const uid = data.userId;
      postData[uid] = data.percentage || 0;
    });

    const allUsers = new Set([
      ...Object.keys(preData),
      ...Object.keys(postData)
    ]);

    tableBody.innerHTML = "";

    finalData = []; // ✅ IMPORTANT FIX (reset before adding)

    allUsers.forEach(uid => {
      const pre = preData[uid] || 0;
      const post = postData[uid] || 0;
      const improvement = post - pre;

      finalData.push({ uid, pre, post, improvement });

      const row = `
        <tr>
          <td>${uid}</td>
          <td>${pre}</td>
          <td>${post}</td>
          <td>${improvement}</td>
        </tr>
      `;

      tableBody.innerHTML += row;
    });

  } catch (error) {
    console.error("Error:", error);
  }
}
finalData.sort((a, b) => b.post - a.post);
loadData();


// 📥 DOWNLOAD CSV
downloadBtn.addEventListener("click", () => {
  let csv = "UserID,Pre-Test,Post-Test,Improvement\n";

  finalData.forEach(user => {
    csv += `${user.uid},${user.pre},${user.post},${user.improvement}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "report.csv";
  a.click();

  window.URL.revokeObjectURL(url);
});