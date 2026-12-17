alert("Welcome to Collins Omondi's Portfolio!");
function backToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
const today= new Date();
document.getElementById("date").innerHTML = today. toDateString();

