const trains = [
  {
    name: "Shatabdi Express",
    number: "12045",
    from: "Delhi",
    to: "Chandigarh",
    seats: 42
  },

  {
    name: "Rajdhani Express",
    number: "12951",
    from: "Mumbai",
    to: "Delhi",
    seats: 15
  },

  {
    name: "Punjab Mail",
    number: "12137",
    from: "Amritsar",
    to: "Mumbai",
    seats: 23
  },

  {
    name: "Kalka Express",
    number: "12311",
    from: "Kalka",
    to: "Delhi",
    seats: 30
  }
];

const trainContainer = document.getElementById("trainContainer");
const bookingContainer = document.getElementById("bookingContainer");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const notification = document.getElementById("notification");

let selectedTrain = null;


// Display Trains
function displayTrains(trainList) {

  trainContainer.innerHTML = "";

  trainList.forEach(train => {

    const card = document.createElement("div");

    card.classList.add("train-card");

    card.innerHTML = `
      <h3>${train.name}</h3>
      <p><strong>Train No:</strong> ${train.number}</p>
      <p><strong>From:</strong> ${train.from}</p>
      <p><strong>To:</strong> ${train.to}</p>
      <p><strong>Seats Available:</strong> ${train.seats}</p>

      <button class="book-btn">Book Ticket</button>
    `;


    const bookBtn = card.querySelector(".book-btn");

    bookBtn.addEventListener("click", () => {

      selectedTrain = train;

      popup.style.display = "flex";

    });

    trainContainer.appendChild(card);

  });

}


// Search Trains
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {

  const from = document.getElementById("from").value.toLowerCase();
  const to = document.getElementById("to").value.toLowerCase();

  const filtered = trains.filter(train =>
    train.from.toLowerCase().includes(from) &&
    train.to.toLowerCase().includes(to)
  );

  displayTrains(filtered);

});


// Close Popup
closePopup.addEventListener("click", () => {
  popup.style.display = "none";
});


// Booking
const confirmBooking = document.getElementById("confirmBooking");

confirmBooking.addEventListener("click", () => {

  const name = document.getElementById("passengerName").value;
  const age = document.getElementById("passengerAge").value;
  const seat = document.getElementById("seatType").value;


  if(name === "" || age === "") {
    alert("Please Fill All Details");
    return;
  }


  const ticket = {
    trainName: selectedTrain.name,
    trainNumber: selectedTrain.number,
    passenger: name,
    age: age,
    seat: seat
  };


  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookings.push(ticket);

  localStorage.setItem("bookings", JSON.stringify(bookings));


  popup.style.display = "none";

  showNotification();

  displayBookings();

});


// Notification
function showNotification() {

  notification.style.display = "block";

  setTimeout(() => {
    notification.style.display = "none";
  }, 3000);

}


// Display Bookings
function displayBookings() {

  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  bookingContainer.innerHTML = "";


  if(bookings.length === 0) {

    bookingContainer.innerHTML = `
      <p class="empty">No Tickets Booked Yet</p>
    `;

    return;
  }


  bookings.forEach(ticket => {

    const card = document.createElement("div");

    card.classList.add("ticket-card");

    card.innerHTML = `
      <h3>${ticket.trainName}</h3>
      <p><strong>Train No:</strong> ${ticket.trainNumber}</p>
      <p><strong>Passenger:</strong> ${ticket.passenger}</p>
      <p><strong>Age:</strong> ${ticket.age}</p>
      <p><strong>Seat:</strong> ${ticket.seat}</p>
      <p><strong>Status:</strong> Confirmed ✅</p>
    `;

    bookingContainer.appendChild(card);

  });

}


// Initial Load
displayTrains(trains);
displayBookings();