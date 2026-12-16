const list = document.querySelector("#repository-list");
const status = document.querySelector("#status");
const count = document.querySelector("#repository-count");

function renderRepository(repository) {
  const item = document.createElement("li");
  item.className = "repository";

  const link = document.createElement("a");
  link.className = "repository-link";
  link.href = `https://github.com/${encodeURIComponent(repository.repository).replaceAll("%2F", "/")}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = repository.repository;

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = repository.description;

  const meta = document.createElement("div");
  meta.className = "repository-meta";
  const language = document.createElement("span");
  language.textContent = repository.language;
  meta.append(language);

  const date = document.createElement("time");
  date.className = "repository-date";
  date.dateTime = repository.starred_at;
  date.textContent = `Starred ${new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${repository.starred_at}T00:00:00Z`))}`;

  item.append(link, description, meta, date);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    list.replaceChildren(...repositories.map(renderRepository));
    count.textContent = `${repositories.length} ${repositories.length === 1 ? "repository" : "repositories"}`;
    status.hidden = repositories.length > 0;
    if (repositories.length === 0) {
      status.textContent = "No starred repositories yet.";
    }
  } catch (error) {
    status.textContent = "Could not load repositories. Serve this folder over HTTP and try again.";
    console.error("Unable to load events.json", error);
  }
}

loadRepositories();