const trains = [
    {
        name: "Shatabdi Express",
        number: "12045",
        from: "Delhi",
        to: "Chandigarh",
        seats: 45
    },

    {
        name: "Rajdhani Express",
        number: "12951",
        from: "Mumbai",
        to: "Delhi",
        seats: 12
    },

    {
        name: "Punjab Mail",
        number: "12137",
        from: "Amritsar",
        to: "Mumbai",
        seats: 30
    },

    {
        name: "Kalka Express",
        number: "12311",
        from: "Kalka",
        to: "Delhi",
        seats: 25
    }
];


const trainContainer = document.getElementById("trainContainer");
const searchBtn = document.getElementById("searchBtn");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

let selectedTrain = "";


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

            selectedTrain = train.name;
            popup.style.display = "flex";

        });


        trainContainer.appendChild(card);

    });
}


// Initial Display
displayTrains(trains);


// Search Functionality
searchBtn.addEventListener("click", () => {

    const from = document.getElementById("from").value.toLowerCase();
    const to = document.getElementById("to").value.toLowerCase();

    const filteredTrains = trains.filter(train =>
        train.from.toLowerCase().includes(from) &&
        train.to.toLowerCase().includes(to)
    );

    displayTrains(filteredTrains);

});


// Close Popup
closePopup.addEventListener("click", () => {
    popup.style.display = "none";
});


// Confirm Booking
const confirmBooking = document.getElementById("confirmBooking");

confirmBooking.addEventListener("click", () => {

    const name = document.getElementById("passengerName").value;
    const age = document.getElementById("passengerAge").value;
    const seat = document.getElementById("seatType").value;


    if(name === "" || age === "") {
        alert("Please fill all details");
        return;
    }


    const booking = {
        train: selectedTrain,
        passenger: name,
        age: age,
        seat: seat
    };


    localStorage.setItem("booking", JSON.stringify(booking));


    alert(`Ticket Booked Successfully!\nTrain: ${selectedTrain}`);


    popup.style.display = "none";

});