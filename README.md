# AI & Mechanisms (AIM) website draft

A static draft for the AI & Mechanisms research group. Open `index.html` in a browser to preview it locally. The pages use relative links, and all artwork and fonts are bundled. There is no build or installation step.

The public roster and affiliations were checked against [ELLIS Institute Tübingen](https://institute-tue.ellis.eu/aim). The selected 2026 bibliography was checked on 4 December 2026 against [Rediet Abebe’s Google Scholar profile](https://scholar.google.com/citations?hl=en&user=sDHHglIAAAAJ&sortby=pubdate) and the original records linked on the publication page.

## Maintain the draft

- **Homepage and navigation** — Update the name, university affiliation, introduction, and selected work in `index.html`. If you change the lab name or navigation, update the shared header and footer markup in each HTML page.
- **Research and people** — Edit the themes and collaborations in `research.html`, and add confirmed members, roles, alumni, and profile links to `people.html`.
- **Publications** — Add DOI, preprint, code, or data links as available. Give each article a unique ID and a `data-publication-year` matching the publication year. Sections that participate in filtering use `data-publication-group`. The built-in filters read the rendered entries, so no search index or configuration needs updating. Point the homepage's selected work at the new IDs.
- **Code, teaching, news, and opportunities** — Update `code.html`, `teaching.html`, `news.html`, and `join.html` with the group's actual releases, courses, announcements, and application links.
- **Contact and notices** — Fill in the official email and address in `contact.html`. Replace the draft text in `site-information.html` with the university-approved imprint and privacy information before publishing.

## Publish on GitHub Pages

1. Copy the contents of this folder, including `.nojekyll` and `assets/`, into the root of the website repository. Keep the website files in a separate repository from any private research materials.
2. Push to `main`. In **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**.
3. Use **Visit site** from the Pages settings when deployment finishes.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Credits

- Sekishō Shōan, *Three Laughers of Tiger Ravine*, mid-16th century. The Metropolitan Museum of Art, 2021.55. [Public-domain artwork](https://www.metmuseum.org/art/collection/search/843268). The image is trimmed to the edges of the scroll.
- Cormorant Garamond is distributed under the [SIL Open Font License](assets/OFL.txt).
- [Ryosokuin Zen Buddhist Temple](https://ryosokuin.com/en/) informed the art direction.
- [Macke Lab](https://www.mackelab.org/) informed the site navigation.
- The institutional logos are the original files served by [ELLIS Institute Tübingen](https://tue.ellis.eu/) and the [University of Tübingen](https://uni-tuebingen.de/en/).
