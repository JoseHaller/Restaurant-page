import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadContact } from "./contact.js";

const content = document.querySelector("#content");
const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const contactBtn = document.querySelector("#contact-btn");
const navButtons = [homeBtn, menuBtn, contactBtn];

function switchTab(loadFn, activeBtn) {
  content.replaceChildren();
  navButtons.forEach((btn) => btn.classList.remove("active"));
  activeBtn.classList.add("active");
  loadFn();
}

switchTab(loadHome, homeBtn);

homeBtn.addEventListener("click", () => switchTab(loadHome, homeBtn));
menuBtn.addEventListener("click", () => switchTab(loadMenu, menuBtn));
contactBtn.addEventListener("click", () => switchTab(loadContact, contactBtn));
