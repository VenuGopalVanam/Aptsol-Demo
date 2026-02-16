function login(){
var user=document.getElementById("username").value;
var pass=document.getElementById("password").value;
if(user=="admin" && pass=="admin123"){
window.location="dashboard.html";
}else{
document.getElementById("error").innerHTML="Invalid Login";
}}
function logout(){window.location="login.html";}
function addEmployee(){
var name=document.getElementById("empName").value;
var li=document.createElement("li");
li.innerHTML=name;
document.getElementById("empList").appendChild(li);
}
function addPolicy(){
var name=document.getElementById("policy").value;
var li=document.createElement("li");
li.innerHTML=name;
document.getElementById("policyList").appendChild(li);
}