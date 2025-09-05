let bottone = document.getElementById("accendiSpegni");
let lamp = document.getElementById("lampadina");

document.body.style.backgroundColor = "#333";
document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";
document.body.style.margin = "0";

lamp.style.width = "350px";
bottone.style.padding = "12px 24px";
bottone.style.fontSize = "18px";
bottone.style.fontWeight = "bold";
bottone.style.border = "none";
bottone.style.borderRadius = "8px";
bottone.style.cursor = "pointer";
bottone.style.marginTop = "20px";
bottone.style.transition = "all 0.3s ease";
bottone.style.backgroundColor = "#555";
bottone.style.color = "#fff";

bottone.addEventListener("mouseenter", () => {
    bottone.style.backgroundColor = "#777";
});
bottone.addEventListener("mouseleave", () => {
    bottone.style.backgroundColor = "#555";
});

bottone.addEventListener("click", function () {
    if (bottone.innerText.includes("ACCENDI")) {
        lamp.src = "asset/img/yellow_lamp.png";
        bottone.innerText = "SPEGNI";
        document.body.style.backgroundColor = "#fff";
        console.log("Hai acceso la lampadina");
    } else if (bottone.innerText.includes("SPEGNI")) {
        lamp.src = "asset/img/white_lamp.png";
        bottone.innerText = "ACCENDI";
        document.body.style.backgroundColor = "#333";
        console.log("Hai spento la lampadina");
    }
});
