document.getElementById("year").textContent = new Date().getFullYear();

async function loadRepos() {
  const container = document.getElementById("dynamic-repos");
  if (!container) return;

  try {
    const res = await fetch("https://https://github.com/users/Delirious-Wolfman2010/repos?sort=updated&per_page=6");
    if (!res.ok) throw new Error("Failed to fetch repos");
    const repos = await res.json();

    container.innerHTML = repos
      .filter(repo => !repo.fork)
      .map(repo => `
        <div class="card">
          <div class="card-header">
            <h3>${repo.name}</h3>
            <span class="tag">${repo.language || "Repo"}</span>
          </div>
          <p>${repo.description || "No description provided yet."}</p>
          <a href="${repo.html_url}" target="_blank">View Repository &rarr;</a>
        </div>
      `)
      .join("");
  } catch (err) {
    container.innerHTML = `<p style="color: var(--muted);">Unable to load live repositories right now.</p>`;
  }
}

loadRepos();
