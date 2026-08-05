// document.getElementById("bookingForm").addEventListener("submit", function(event) {
//     event.preventDefault(); // Form submit aagama stop pannum

//     // document.getElementById("message").innerHTML = " Your table is booked successfully!";
//     alert("your table is booked sucessfully");
//     document.getElementById("message").style.color = "green";

//     // Optional: form clear aagum
//     this.reset();
// });

document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let toast = document.getElementById("toast");

    toast.classList.add("show");

    setTimeout(function() {
        toast.classList.remove("show");
    },3000);

    this.reset();
});