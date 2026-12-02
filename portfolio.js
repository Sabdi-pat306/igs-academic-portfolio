/*
  EDIT THIS FILE TO ADD YOUR OWN GOOGLE DRIVE LINKS.
  Replace each empty url: "" with the share link for that specific file or folder.
  Set the Drive file/folder permission so your supervisor can view it.
  Do not paste passwords, private credentials or sensitive personal information here.
*/
const portfolioItems = [
 {
  number: "01",
  title: "Trilingual Curriculum Vitae",
  description: "My professional profile in English, Kiswahili and Somali.",
  resources: [
    {
      label: "View Curriculum Vitae",
      url: "components/component-01.html"
    }
  ]
},
  {
  number: "02",
  title: "Autobiographical Essay",
  description: "My personal journey, experiences, education and growth.",
  resources: [
    {
      label: "Read My Autobiography",
      url: "components/component-02.html"
    }
  ]
},
  {
  number: "03",
  title: "Autobiographical Essay Presentation",
  description: "My original PowerPoint presentation, Finding My Footing.",
  resources: [
    {
      label: "View Presentation",
      url: "components/component-03.html"
    }
  ]
},
  {
  number: "04",
  title: "IT Innovation Video",
  description: "My IT innovation project presentation.",
  resources: [
    { label: "View IT Innovation", url: "components/component-04.html" }
  ]
},
  {
  number: "05",
  title: "IT Innovation PowerPoint Presentation",
  description: "My presentation on the DeKUT Lost & Found system and its AI-powered features.",
  resources: [
    { label: "View Innovation Presentation", url: "components/component-05.html" }
  ]
},
  {
  number: "06",
  title: "African Culture and Gender Awareness",
  description: "African Traditional Marriage: Cultural Heritage, Family Unity, and Gender Awareness.",
  resources: [
    { label: "View African Culture Presentation", url: "components/component-06.html" }
  ]
},
  {
  number: "07",
  title: "African Indigenous Knowledge and Cultural Heritage",
  description: "The role of Information Technology in preserving African cultural heritage in the digital age.",
  resources: [
    { label: "View African Culture and IT Presentation", url: "components/component-07.html" }
  ]
},
  {
  number: "08",
  title: "Challenges in Modern Society: Cybercrime and Online Fraud",
  description: "Cybercrime, its effects on society and IT-based solutions.",
  resources: [
    { label: "View Cybercrime Presentation", url: "components/component-08.html" }
  ]
},
  {
  number: "09",
  title: "Photographic Essay: The Struggle and Hope Against Drought in Africa",
  description: "A visual story about drought, water scarcity, hunger, education and community resilience in Africa.",
  resources: [
    { label: "View Photographic Essay", url: "components/component-09.html" }
  ]
},
  {
  number: "10",
  title: "Evidence of Professional Online Accounts",
  description: "Evidence of my participation in LinkedIn, WhatsApp, GitHub, Instagram and Discord.",
  resources: [
    { label: "View Online Accounts Evidence", url: "components/component-10.html" }
  ]
},
];

const grid = document.getElementById("portfolioGrid");
let activeResources = 0;

portfolioItems.forEach(item => {
  const card = document.createElement("article");
  card.className = "portfolio-card";
  const links = item.resources.map(resource => {
    const safeUrl = (resource.url || "").trim();
    if (safeUrl) {
      activeResources++;
      return `<a class="resource-link" href="${escapeAttribute(safeUrl)}"  rel="noopener noreferrer">${escapeHTML(resource.label)} ↗</a>`;
    }
    return `<span class="resource-link disabled" title="Add your link in portfolio.js">${escapeHTML(resource.label)} · link pending</span>`;
  }).join("");
  card.innerHTML = `
    <div class="number">${item.number}</div>
    <div class="card-body">
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="resource-links">${links}</div>
    </div>`;
  grid.appendChild(card);
});
document.getElementById("resourceCount").textContent =
  activeResources ? `${activeResources} resource link${activeResources === 1 ? "" : "s"} added` : "Add your Google Drive links in portfolio.js";

document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function escapeAttribute(value) { return escapeHTML(value); }
