
document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let toast = document.getElementById("toast");

    toast.classList.add("show");

    setTimeout(function() {
        toast.classList.remove("show");
    },3000);

    this.reset();
});