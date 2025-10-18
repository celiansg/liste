function openModal(image, title, price, link) {
  const modal = document.getElementById("modal");
  const modalContent = document.getElementById("modalContent");

  modalContent.innerHTML = `
    <img src="${image}" alt="${title}">
    <h3>${title}</h3>
    <p>${price}</p>
    <a href="${link}" target="_blank">Voir le produit</a>
  `;

  modal.style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
  const modal = document.getElementById("modal");
  if (event.target == modal) modal.style.display = "none";
}
