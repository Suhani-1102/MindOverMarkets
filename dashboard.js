import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const userInfo = document.getElementById("userInfo");
const logoutBtn = document.getElementById("logoutBtn");

onAuthStateChanged(auth,(user)=>{

if(user){

userInfo.innerText = "Logged in as: " + user.email;

}else{

window.location.href="login.html";

}

});

logoutBtn.onclick = async ()=>{

await signOut(auth);

window.location.href="login.html";

};