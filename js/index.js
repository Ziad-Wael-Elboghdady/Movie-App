// HTML Elements
let navBtn = document.querySelector("#btn-open");
let navDiv = document.querySelector("#nav-div");
let logoAnchor = document.querySelector("#logo-a");
let nowContainer = document.querySelector("#now-container");
let searchInput = document.querySelector(".search-input");
let nameInput = document.getElementById("Name");
let emailInput = document.getElementById("Email");
let phoneInput = document.getElementById("Phone");
let ageInput = document.getElementById("Age");
let passwordInput = document.getElementById("Password");
let rePasswordInput = document.getElementById("RePassword");
let submitBtn = document.getElementById("form-btn");
navBtn.addEventListener("click", () => {
  if (navDiv.classList.contains("ms-0")) {
    navDiv.classList.remove("ms-0");
    navDiv.classList.add("margin-nav");
  } else {
    navDiv.classList.remove("margin-nav");
    navDiv.classList.add("ms-0");
  }
  navDiv.classList.add("bg-white");
});
let nowBtn = document.getElementById("Now");
let popularBtn = document.getElementById("Popular");
let topBtn = document.getElementById("Top");
let trendBtn = document.getElementById("Trending");
let upcomeBtn = document.getElementById("Upcoming");

//* App Variables
const nameRegex = /^[a-zA-Z0-9_-]{3,15}$/;
const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
const ageRegex = /^(1[6-9]|[2-9][0-9])$/;
const passRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;

const rePassRegex = passwordInput.value;
// ^ Functions
async function getNowPlaying() {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=eba8b9a7199efdcb0ca1f96879b83c44&include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&with_release_type=2|3&release_date.gte=2000-1-1&release_date.lte=2025-11-1`
    );
    const data = await response.json();

    for (let i = 0; i < data.results.length; i++) {
      displayMovies(data, i);
    }

    console.log(data);
  } catch (error) {
    window.alert("Error");
  }
}
getNowPlaying();

async function getPopular() {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=eba8b9a7199efdcb0ca1f96879b83c44&include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`
    );
    const data = await response.json();

    for (let i = 0; i < data.results.length; i++) {
      displayMovies(data, i);
    }

    console.log(data);
  } catch (error) {
    window.alert("Error");
  }
}
async function getTrending() {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/trending/all/day?api_key=eba8b9a7199efdcb0ca1f96879b83c44`
    );
    const data = await response.json();

    for (let i = 0; i < data.results.length; i++) {
      displayMovies(data, i);
    }

    console.log(data);
  } catch (error) {
    window.alert("Error");
  }
}
async function getTopRated() {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=eba8b9a7199efdcb0ca1f96879b83c44&include_adult=false&include_video=false&language=en-US&page=1&sort_by=vote_average.desc&without_genres=99,10755&vote_count.gte=200`
    );
    const data = await response.json();

    for (let i = 0; i < data.results.length; i++) {
      displayMovies(data, i);
    }

    console.log(data);
  } catch (error) {
    window.alert("Error");
  }
}
async function getUpcoming() {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=eba8b9a7199efdcb0ca1f96879b83c44&include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&with_release_type=2|3&release_date.gte=2025-11-29&release_date.lte=2030-1-1`
    );
    const data = await response.json();

    for (let i = 0; i < data.results.length; i++) {
      displayMovies(data, i);
    }

    console.log(data);
  } catch (error) {
    window.alert("Error");
  }
}
function displayMovies(data, i) {
  let img = data.results[i].poster_path;
  let imgSrc = `https://image.tmdb.org/t/p/w500${img}`;
  let title = data.results[i].title;
  let descr = data.results[i].overview;
  let releaseDate = data.results[i].release_date;
  let voteAvrg = data.results[i].vote_average;
  let vote = parseFloat(voteAvrg.toFixed(1));
  const cardMovie = `<div class="col-12 col-md-6 col-lg-4">
              <div class="card overflow-hidden p-0 border-0 rounded-0 position-relative">
                <img
                  src="${imgSrc}"
                  class="w-100 card-image"
                  alt=""
                />
                <div
                  class="layer py-5 top-0 bottom-0 position-absolute text-center text-white d-flex flex-column gap-3"
                >
                  <h2 class="mb-0">${title}</h2>
                  <p class="fs-5 p-1">
                    ${descr}
                  </p>
                  <h3 class="text-start ms-3 mb-0">Realese Date:${releaseDate}</h3>
                  <span class="rate-span text-start ms-3 mb-0">${vote}</span>
                </div>
              </div>
            </div>`;
  nowContainer.innerHTML += cardMovie;
}

function validate(input, regex) {
  if (regex.test(input.value)) {
    input.nextElementSibling.classList.add("invisible");
    input.nextElementSibling.classList.remove("error-input");
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    submitBtn.classList.remove("bg-danger");
    return true;
  } else {
    input.nextElementSibling.classList.remove("invisible");
    input.nextElementSibling.classList.add("error-input");
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    submitBtn.classList.add("bg-danger");

    return false;
  }
}

// & Events
nameInput.addEventListener("input", () => {
  validate(nameInput, nameRegex);
});
emailInput.addEventListener("input", () => {
  validate(emailInput, emailRegex);
});
phoneInput.addEventListener("input", () => {
  validate(phoneInput, phoneRegex);
});
ageInput.addEventListener("input", () => {
  validate(ageInput, ageRegex);
});
passwordInput.addEventListener("input", () => {
  validate(passwordInput, passRegex);
});

rePasswordInput.addEventListener("input", () => {
  if (rePasswordInput.value === passwordInput.value) {
    rePasswordInput.nextElementSibling.classList.add("invisible");
    rePasswordInput.nextElementSibling.classList.remove("error-input");
    rePasswordInput.classList.remove("is-invalid");
    rePasswordInput.classList.add("is-valid");
  } else {
    rePasswordInput.nextElementSibling.classList.remove("invisible");
    rePasswordInput.nextElementSibling.classList.add("error-input");
    rePasswordInput.classList.remove("is-valid");
    rePasswordInput.classList.add("is-invalid");
  }
});

nowBtn.addEventListener("click", () => {
  nowContainer.innerHTML = "";
  getNowPlaying();
});

popularBtn.addEventListener("click", () => {
  nowContainer.innerHTML = "";
  getPopular();
});

topBtn.addEventListener("click", () => {
  nowContainer.innerHTML = "";
  getTopRated();
});

trendBtn.addEventListener("click", () => {
  nowContainer.innerHTML = "";
  getTrending();
});

upcomeBtn.addEventListener("click", () => {
  nowContainer.innerHTML = "";
  getUpcoming();
});

// Function to filter movies based on search input
searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.toLowerCase();
  const cards = document.querySelectorAll("#now-container .col-12");

  cards.forEach((card) => {
    const title = card.querySelector(".layer h2").textContent.toLowerCase();
    if (title.includes(searchTerm)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
