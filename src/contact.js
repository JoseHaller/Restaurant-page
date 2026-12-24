function loadContact() {
    const cont = document.querySelector("#content");
    const contactCard = document.createElement("div");
    const tit = document.createElement("h2");
    const pPhone = document.createElement("p");
    const pDirec = document.createElement("p");
    const pSchedules = document.createElement("p");
    contactCard.classList.add("contact-card");
    tit.textContent = "Contacto y Ubicación";
    pPhone.textContent = "Teléfono / WhatsApp: +54 351 555-0192";
    pDirec.textContent = "Dirección: Av. Colón 1250, Córdoba";
    pSchedules.textContent = "Horarios: Martes a Domingo de 12:00 a 00:00 hs.";

    contactCard.append(tit, pPhone, pDirec, pSchedules);
    cont.appendChild(contactCard);

}

export {loadContact};