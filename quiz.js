import { db, auth } from "./firebase.js";
import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
  preTestQuestions,
  postTestQuestions,
  lessonQuizzes,
  lessons
} from "./data.js";

const quizTitle = document.getElementById("quizTitle");
const quizInfo = document.getElementById("quizInfo");
const quizBox = document.getElementById("quizBox");
const submitBtn = document.getElementById("submitBtn");

const params = new URLSearchParams(window.location.search);
const mode = params.get("mode");
const lessonId = params.get("lessonId");

let questions = [];

// ✅ SAFETY CHECK
if (!mode) {
  alert("Invalid quiz mode!");
}

// SET QUESTIONS
if (mode === "pre") {
  quizTitle.innerText = "Pre Test";
  quizInfo.innerText = "Basic knowledge test";
  questions = preTestQuestions;
}

else if (mode === "post") {
  quizTitle.innerText = "Post Test";
  quizInfo.innerText = "Test based on lessons learned";
  questions = postTestQuestions;
}

else if (mode === "lesson") {
  const lesson = lessons.find(l => l.id === lessonId);
  quizTitle.innerText = "Lesson Quiz: " + lesson.title;
  questions = lessonQuizzes[lessonId];
}

// RENDER QUIZ
function renderQuiz() {
  quizBox.innerHTML = "";

  questions.forEach((q, index) => {
    const card = document.createElement("div");
    card.className = "card";

    let optionsHTML = "";

    q.options.forEach((opt, optIndex) => {
      optionsHTML += `
        <label>
          <input type="radio" name="q${index}" value="${optIndex}">
          ${opt}
        </label><br>
      `;
    });

    card.innerHTML = `
      <h3>Q${index+1}. ${q.q}</h3>
      ${optionsHTML}
    `;

    quizBox.appendChild(card);
  });
}

renderQuiz();

// SUBMIT LOGIC
submitBtn.onclick = async function(){

  let score = 0;

  questions.forEach((q,index)=>{
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if(selected && Number(selected.value) === q.ans){
      score++;
    }
  });

  const percentage = Math.round((score / questions.length) * 100);

  alert("Score: " + score + " / " + questions.length);

  const user = auth.currentUser;

  if (!user) {
    alert("User not logged in!");
    return;
  }

  const uid = user.uid;

  try {

    if (mode === "pre") {
      await setDoc(doc(db, "pre_test_results", uid), {
        percentage: percentage,
        userId: uid
      });
    }

    else if (mode === "post") {
      await setDoc(doc(db, "post_test_results", uid), {
        percentage: percentage,
        userId: uid
      });
    }

    else if (mode === "lesson") {
      await setDoc(doc(db, "quiz_results", uid + "_" + lessonId), {
        percentage: percentage,
        userId: uid
      });
    }

    alert("Saved to Firebase ✅");

    // ✅ AUTO REDIRECT (IMPORTANT)
    setTimeout(() => {
      window.location.href = "analytics.html";
    }, 1000);

  } catch (error) {
    console.error("Error saving:", error);
    alert("Error saving data!");
  }

};