document.getElementById('booking-form-container')
addEventListener('submit', function(event) {

event.preventDefault();

const name = document.getElementById('name').value;
const email = document.getElementById('email').value;
const checkIn = document.getElementById('checkin').value;
const checkOut = document.getElementById('checkout').value;
const guests = document.getElementById('guests').value;
const roomType = document.getElementById('roomtype').value;

const checkandConfirm = document.getElementById('checkandconfirm');
const userData = document.getElementById('userdata');
const confirmButtom = document.getElementById('confirmbutton');

userData.innerHTML = `
    <li>Your full name is    <strong>${name}</strong></li>
    <li>Your email is    <strong>${email}</strong></li>
    <li>Your check-in date is    <strong>${checkIn}</strong></li>
    <li>Your check-out date is    <strong>${checkOut}</strong></li>
    <li>Number of guest is    <strong>${guests} person/s</strong></li>
    <li>Room Type is    <strong>${roomType}</strong></li>`

checkandConfirm.style.display = 'block';
confirmbutton.style.display = 'block';
booking-form-container.reset();
});
