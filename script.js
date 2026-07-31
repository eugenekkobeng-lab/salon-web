const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("show");
});

document.getElementById("bookingForm").addEventListener("submit", function(e){

    e.preventDefault();

    alert("Your appointment has been booked successfully!");

    this.reset();

});