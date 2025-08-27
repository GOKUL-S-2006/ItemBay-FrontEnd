// auth.js
$(document).ready(function(){
  const token = localStorage.getItem("token");
  if(!token){
    window.location.href = "login.html"; // redirect if not logged in
  }
});
