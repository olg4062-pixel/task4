window.onload = function(){
    var panel = document.querySelector(".panel");
if (panel) {
var header = document.createElement("div");
header.innerHTML = "<div style = 'text-aling:center;'><b>Условные обозначения<b></div>";
header.style.margin = "5px";
panel.insertBefore(header, panel.firstChild);
}
}