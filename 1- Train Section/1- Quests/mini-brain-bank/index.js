// docs
const idea = document.getElementById("idea-input");
const description = document.getElementById("desc-input");
const button = document.getElementById("user-button");
const ul = document.getElementById("user-ul");
const clearAllBtn = document.getElementById("clear-all");

const STORAGE_KEY = "savedIdeas";

window.addEventListener("DOMContentLoaded", renderIdeas);

// Enter para adicionar
[idea, description].forEach((inp) => {
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter") button.click();
  });
});

button.addEventListener("click", () => {
  const ideaInput = idea.value.trim();
  const descInput = (description.value || "").trim();

  if (!ideaInput) return;

  const bankIdea = {
    content: ideaInput,
    description: descInput || "No description",
    id: Date.now(),
  };

  // cria visual
  createIdeaElement(bankIdea);

  // salva
  const savedIdeas = getIdeas();
  savedIdeas.unshift(bankIdea); // mais recente primeiro
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIdeas));

  // limpa inputs
  idea.value = "";
  description.value = "";
});

clearAllBtn.addEventListener("click", () => {
  localStorage.setItem(STORAGE_KEY, "[]");
  renderIdeas();
});

function renderIdeas() {
  const savedIdeas = getIdeas();
  ul.innerHTML = "";

  if (savedIdeas.length === 0) {
    ul.innerHTML = `<li class="empty">No ideas yet. Add your first idea above.</li>`;
    return;
  }

  savedIdeas.forEach((ideaObj) => createIdeaElement(ideaObj));
}

function createIdeaElement(ideaObj) {
  const li = document.createElement("li");
  li.setAttribute("data-id", ideaObj.id);

  li.innerHTML = `
    <div class="title">${escapeHtml(ideaObj.content)}</div>
    <button class="delete-button" aria-label="Delete idea">Delete</button>
    <div class="desc">${escapeHtml(ideaObj.description)}</div>
  `;

  const del = li.querySelector(".delete-button");
  del.addEventListener("click", () => {
    const updated = getIdeas().filter((i) => i.id !== ideaObj.id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    li.remove();
    if (updated.length === 0) renderIdeas();
  });

  ul.appendChild(li);
}

function getIdeas() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function escapeHtml(s) {
  return String(s).replace(
    /[&<>"']/g,
    (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
        m
      ])
  );
}
