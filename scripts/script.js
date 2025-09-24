/* If you're feeling fancy you can add interactivity 
    to your site with Javascript */

const btn = document.querySelector("button"); // Get the button from the page
if (btn) { // Detect clicks on the button
  btn.onclick = function () {
    // The 'dipped' class in style.css changes the appearance on click
    btn.classList.toggle("dipped");
  };
}

const home_btn = document.querySelector("home_tab");
if (home_btn) {
  home_btn.onclick = function() {
    window.location.href = "index.html";
  }
}

const live_btn = document.querySelector("live_tab");
if (live_btn) {
  live_btn.onclick = function() {
    window.location.href = "live_view.html";
  }
}

// const shopping_btn = document.querySelector("shopping_tab")
// const favorite_btn = document.querySelector("favorite_tab")
// const district_btn = document.querySelector("")