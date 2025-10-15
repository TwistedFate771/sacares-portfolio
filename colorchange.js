document.getElementById("changeColorBtn").addEventListener("click", function () {
    const box = document.getElementById("colorBox");
    const colors = ["#ff6f61", "#4f9cff", "#62c370", "#ffde59", "#8a2be2", "#ff1493"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    box.style.backgroundColor = randomColor;
});
