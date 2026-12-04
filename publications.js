function normalizeSearchText(text) {
  return text.toLowerCase().trim().replace(/\s+/g, " ");
}

function enablePublicationFilters() {
  const form = document.getElementById("publication-filters");
  const query = document.getElementById("publication-query");
  const yearSelect = document.getElementById("publication-year");
  const status = document.getElementById("publication-result");

  if (!form || !query || !yearSelect || !status) return;

  const groups = Array.from(document.querySelectorAll("[data-publication-group]"), (group) => ({
    element: group,
    entries: Array.from(group.querySelectorAll("article[data-publication-year]"), (article) => ({
      element: article,
      year: article.dataset.publicationYear,
      searchText: normalizeSearchText(`${article.textContent} ${article.dataset.publicationYear}`),
    })),
  }));
  const entries = groups.flatMap((group) => group.entries);

  if (!entries.length) return;

  const years = [...new Set(entries.map((entry) => entry.year).filter(Boolean))]
    .sort((first, second) => Number(second) - Number(first));

  for (const year of years) {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    yearSelect.append(option);
  }

  function applyFilters() {
    const terms = normalizeSearchText(query.value).split(" ").filter(Boolean);
    const selectedYear = yearSelect.value;
    let totalVisible = 0;

    for (const group of groups) {
      let groupVisible = 0;

      for (const entry of group.entries) {
        const matchesYear = !selectedYear || entry.year === selectedYear;
        const matchesQuery = terms.every((term) => entry.searchText.includes(term));
        entry.element.hidden = !(matchesYear && matchesQuery);
        if (!entry.element.hidden) groupVisible += 1;
      }

      group.element.hidden = groupVisible === 0;
      totalVisible += groupVisible;
    }

    if (totalVisible === 0) {
      status.textContent = "No publications match these filters.";
    } else {
      const label = totalVisible === 1 ? "publication" : "publications";
      status.textContent = `${totalVisible} ${label}`;
    }
  }

  query.addEventListener("input", applyFilters);
  yearSelect.addEventListener("change", applyFilters);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });

  form.hidden = false;
  status.hidden = false;
  applyFilters();
}

enablePublicationFilters();
