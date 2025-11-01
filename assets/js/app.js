const cl = console.log;

const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModal");
const movieModal = document.getElementById("movieModal");
const backDrop = document.getElementById("backDrop");
const showModalBtn = document.getElementById("showModalBtn");

let moviesArr = [];

if (localStorage.getItem("moviesArr")) {
  moviesArr = JSON.parse(localStorage.getItem("moviesArr"));
}

cl(moviesArr);

const uuid = () => {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
    const random = (Math.random() * 16) | 0;
    const value = character === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
};

function showModal() {
  movieModal.classList.add("active");
  backDrop.classList.add("active");
}

function hideModal() {
  movieModal.classList.remove("active");
  backDrop.classList.remove("active");
}


openModalBtn.addEventListener("click", showModal);
closeModalBtn.addEventListener("click", hideModal);
backDrop.addEventListener("click", hideModal);
