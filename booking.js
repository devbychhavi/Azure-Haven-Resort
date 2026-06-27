const roomType = document.getElementById("roomType");
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");

const price = document.getElementById("price");
const bookBtn = document.querySelector(".book-btn");

const roomPrices = {
    "Deluxe Ocean Suite": 899,
    "Beachfront Villa": 1299,
    "Presidential Villa": 2499
};

/* PRICE CALCULATION */

function calculatePrice() {

    const room = roomType.value;

    if (!room) {
        price.innerHTML = "Choose a Room";
        bookBtn.disabled = true;
        return;
    }

    if (!checkin.value || !checkout.value) {
        price.innerHTML = `$${roomPrices[room]} / Night`;
        bookBtn.disabled = true;
        return;
    }

    const checkInDate = new Date(checkin.value);
    const checkOutDate = new Date(checkout.value);

    const nights =
        (checkOutDate - checkInDate) /
        (1000 * 60 * 60 * 24);

    if (nights <= 0) {
        price.innerHTML = "Invalid Dates";
        bookBtn.disabled = true;
        return;
    }

    const total = roomPrices[room] * nights;

    price.innerHTML =
        `$${total}<br><small>${nights} Night${nights > 1 ? "s" : ""}</small>`;

    bookBtn.disabled = false;
}

roomType.addEventListener("change", calculatePrice);
checkin.addEventListener("change", calculatePrice);
checkout.addEventListener("change", calculatePrice);

/* PHONE INPUT */

const phoneInput = document.querySelector("#phone");

let iti;

if (phoneInput) {

    iti = window.intlTelInput(phoneInput, {

        initialCountry: "in",

        separateDialCode: true,

        autoPlaceholder: "aggressive"

    });

}

/* BOOKING FORM */

document.getElementById("bookingForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        document.querySelector('input[type="text"]').value;

    const email =
        document.querySelector('input[type="email"]').value;

    const phone =
        iti ? iti.getNumber() : phoneInput.value;

    const checkIn =
        document.getElementById("checkin").value;

    const checkOut =
        document.getElementById("checkout").value;

    const guests =
        document.querySelector('input[type="number"]').value;

    const room =
        document.getElementById("roomType").value;

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    const nights =
        (checkOutDate - checkInDate) /
        (1000 * 60 * 60 * 24);

    const total =
        roomPrices[room] * nights;

    const reservationId =
        "AH-" + Date.now().toString().slice(-6);

    const today =
        new Date().toLocaleDateString();

    const message =

`AZURE HAVEN RESORT

━━━━━━━━━━━━━━━━━━

Reservation ID:
${reservationId}

Booking Date:
${today}

Guest Name:
${name}

Accommodation:
${room}

Guests:
${guests}

Check-In:
${checkIn}

Check-Out:
${checkOut}

Duration:
${nights} Night${nights > 1 ? "s" : ""}

Estimated Amount:
$${total}

Contact Number:
${phone}

Email Address:
${email}

━━━━━━━━━━━━━━━━━━

Reservation Request Successfully Submitted.

A dedicated concierge specialist will contact you shortly to confirm availability and complete your reservation.

Azure Haven Resort
Luxury Beyond Expectations`;

    alert(
        "Reservation Request Submitted Successfully!\n\nReservation ID: " +
        reservationId
    );

    const whatsappNumber = "919355580217";

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});