const repositoryList = document.querySelector("#repository-list");
const statusMessage = document.querySelector("#status");

function createRepositoryItem(repository) {
  const item = document.createElement("li");
  item.className = "repository";

  const heading = document.createElement("div");
  heading.className = "repository-heading";

  const title = document.createElement("div");
  const link = document.createElement("a");
  link.href = repository.html_url;
  link.textContent = repository.name;

  const fullName = document.createElement("span");
  fullName.className = "repository-name";
  fullName.textContent = repository.full_name;

  title.append(link, fullName);

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = repository.description || "No description provided.";

  const meta = document.createElement("div");
  meta.className = "repository-meta";

  const stars = document.createElement("span");
  stars.textContent = `${Number(repository.stargazers_count).toLocaleString()} stars`;
  meta.append(stars);

  if (repository.language) {
    const language = document.createElement("span");
    language.textContent = repository.language;
    meta.append(language);
  }

  heading.append(title);
  item.append(heading, description, meta);
  return item;
}

async function renderRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a JSON array.");
    }

    repositoryList.replaceChildren(...repositories.map(createRepositoryItem));
    statusMessage.textContent = repositories.length
      ? ""
      : "No starred repositories to show.";
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    statusMessage.classList.add("status--error");
    statusMessage.textContent =
      "Could not load repositories. Make sure the page is served over HTTP and events.json is available.";
  }
}

renderRepositories();
