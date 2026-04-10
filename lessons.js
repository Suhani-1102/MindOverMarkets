import { lessons } from "./data.js";
import { auth, db } from "./firebase.js";
import { setDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const lessonList = document.getElementById("lessonList");

lessons.forEach(lesson => {

const card = document.createElement("div");
card.className = "card";

card.innerHTML = `
<h2>${lesson.title}</h2>
<p>${lesson.content}</p>

<button onclick="completeLesson('${lesson.id}')">
Mark Completed
</button>

<a href="quiz.html?mode=lesson&lessonId=${lesson.id}">
Take Quiz
</a>
`;

lessonList.appendChild(card);

});

window.completeLesson = async function(id){

const user = auth.currentUser;

if(user){

await setDoc(doc(db,"lesson_progress",user.uid + "_" + id),{
  userId: user.uid,
  lesson: id,
  completed: true,
  date: new Date().toISOString()
});

alert("Lesson completed");

}

}