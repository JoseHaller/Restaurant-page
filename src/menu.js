

const menuItems = [
    {name: "Plate1", descrption: "Ingredients and preparation...", price: "$12.50"},
    {name: "Plate2", descrption: "...", price: "$17"},
    {name: "Plate3", descrption: "...", price: "$13"},
    {name: "Plate4", descrption: "...", price: "$11"},
    {name: "Plate5", descrption: "...", price: "$10"},
]

function createMenuCard(item) {
    const card = document.createElement("div");
    card.classList.add("menu-card");
    const title = document.createElement("h3");
    title.textContent = item.name;
    const descrption = document.createElement("p");
    descrption.textContent = item.descrption;
    const price = document.createElement("span");
    price.classList.add("price");
    price.textContent = item.price;
    card.append(title, descrption, price);
    return card
    
}

function loadMenu() {
    const content = document.querySelector("#content");
    const grid = document.createElement("div");
    grid.classList.add("menu-grid");

    menuItems.forEach((item) => {
        let card = createMenuCard(item);
        grid.appendChild(card);
    })

    content.appendChild(grid);
}

export {loadMenu};