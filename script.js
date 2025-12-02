
const statusEl = document.querySelector(".apistatus");

fetch("https://api.lanyard.rest/v1/users/189030490177536009")
  .then((response) => {
    return response.json();
  })
  .then((json) => {
  
    const data = json.data;

    const customActivity = data.activities.find(
      (a) => a.type === 4 && a.id === "custom"
    );

    if (customActivity && customActivity.state) {
      statusEl.textContent = `🟩 ${customActivity.state}`;
    } else {
      statusEl.textContent = "🟥 Déconnecter ";
    }
  })
  .catch((err) => {
    console.error("Erreur Lanyard :", err);
  });



const menuContainer = document.querySelector(".menu-container");
const menuItemsContainer = document.querySelector(".menu-items-container");

menuContainer.addEventListener("click", () => {
  menuContainer.classList.toggle("active");

  if (menuContainer.classList.contains("active")) {
    menuItemsContainer.classList.add("active");
  } else {
    menuItemsContainer.classList.remove("active");
  }
});