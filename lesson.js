import { lessons } from "./data.js";

const params = new URLSearchParams(window.location.search);

const lessonId = params.get("id");

const lesson = lessons.find(l => l.id === lessonId);

if(lesson){

document.getElementById("lessonTitle").innerText = lesson.title;
document.getElementById("lessonContent").innerText = lesson.content;

}