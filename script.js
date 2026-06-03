const tabButtons = document.querySelectorAll(".tab-button");
const dishes = document.querySelectorAll(".dish-card");
const reserveForm = document.querySelector("#reserve-form");
const formMessage = document.querySelector(".form-message");

if (window.lucide) {
  window.lucide.createIcons();
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    tabButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    dishes.forEach((dish) => {
      const shouldShow = filter === "all" || dish.dataset.category === filter;
      dish.hidden = !shouldShow;
    });
  });
});

reserveForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(reserveForm);
  const name = data.get("name").toString().trim() || "您好";
  const party = data.get("party");
  const time = data.get("time");

  formMessage.textContent = `${name}，已收到 ${time} 的 ${party} 位预订请求。`;
  reserveForm.reset();
});
