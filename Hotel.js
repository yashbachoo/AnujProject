// Array of hotel objects
const goluxHotels = [
    { name: "LUX Grand Baie", image: "HotelImages/GrandBaie.jpg", link: "GrandBaie.html" },
    { name: "Veranda", image: "HotelImages/Veranda.jpg", link: "Veranda.html" },
    { name: "Riu", image: "HotelImages/Riu.jpeg", link: "riu.html" },
    { name: "Tamassa", image: "HotelImages/Tamassa.jpeg", link: "tamassa.html" },
    { name: "St Regis", image: "HotelImages/StRegis.jpeg", link: "stregis.html" },
    { name: "Maritim", image: "HotelImages/Maritim.jpeg", link: "maritim.html" },
    { name: "So Sofitel", image:"HotelImages/SoSoditel.jpeg", link: "sofitel.html" },
    { name: "Constance", image: "HotelImages/Constance.jpeg", link: "constance.html" },
    { name: "The Oberoi Beach Resort", image: "HotelImages/oberoi.jpeg", link: "oberoi.html" },
    { name: "Le Palmiste", image: "HotelImages/LePalmiste.jpeg", link: "palmiste.html" }
  ];
  
  
  const goluxContainer = document.getElementById("golux-cardContainer");
  
  // Loop to display each card
  goluxHotels.forEach((hotel, index) => {

    const card = document.createElement("div");
    card.classList.add("golux-card");
    card.style.cursor = "pointer";
  
    card.addEventListener("click", function (e) {
      if (e.target.classList.contains("golux-button")) return;
      window.location.href = hotel.link;
    });
  
    card.innerHTML = `
      <img src="${hotel.image}" alt="${hotel.name}">
      <h3>${hotel.name}</h3>

    `;
  
    goluxContainer.appendChild(card);
  });
  
  

  


//   Search bar

const goluxSearchInput = document.getElementById("golux-searchInput");

goluxSearchInput.addEventListener("keyup", function () {
  const filter = goluxSearchInput.value.toLowerCase();
  const cards = document.querySelectorAll(".golux-card");

  cards.forEach(card => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    if (title.includes(filter)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
