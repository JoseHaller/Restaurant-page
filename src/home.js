function loadHome(){
    const content = document.querySelector("#content");
    const section = document.createElement("div");
    section.classList.add("home-section");
    const title = document.createElement("h1");
    const p1 = document.createElement("p");
    const secondaryP = document.createElement("p");

    title.textContent = "La Brasa & Leña";
    p1.textContent = "Cocina artesanal a las brasas con ingredientes frescos de estación y recetas tradicionales.";
    secondaryP.textContent = "Abierto de martes a domingo, de 12:00 a 00:00 hs.";


    section.append(title, p1, secondaryP);
    content.appendChild(section);
}

export {loadHome}
