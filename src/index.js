// Render HTML from data.

const renderContactListItem = (contact) =>
  `<li><a href="${contact.link}" target="_blank">${contact.title}</a></li>`;

const articleLinkTitles = {
  site: "Read here",
  linkedin: "LinkedIn",
  medium: "Medium",
  github: "GitHub",
};

const renderArticleLinks = (links) =>
  Object.keys(articleLinkTitles)
    .filter((key) => links[key])
    .map((key) => `<a href="${links[key]}" target="_blank">${articleLinkTitles[key]}</a>`)
    .join(", ");

const renderArticleListItem = (article) =>
  `<li>${article.title}: ${article.description} (${article.date}) ${renderArticleLinks(article.links)}</li>`;

const renderQuoteListItem = (favouriteQuote) =>
  `<li>"${favouriteQuote.quote}" -${favouriteQuote.author}</li>`;

// Handle data and rendering.

document.renderMTDC = (data) => {
  data = data.maxtremaine.data; // Website content.
  document.querySelector("#scriptWarning").style.display = "none";
  document.querySelector("#loadedContent").style.display = "block";
  document.querySelector("#contactList").innerHTML = Object.values(data.contact)
    .map(renderContactListItem)
    .join("");
  document.querySelector("#articleList").innerHTML = Object.values(
    data.articles,
  )
    .sort((a, b) => a.order - b.order)
    .map(renderArticleListItem)
    .join("");
  document.querySelector("#quoteList").innerHTML = Object.values(
    data.favouriteQuotes,
  )
    .filter((quote) => quote.public)
    .sort((a, b) => a.length - b.length)
    .map(renderQuoteListItem)
    .join("");
};

document.addEventListener("DOMContentLoaded", () => {
  fetch("src/data.json")
    .then((data) => data.json())
    .then(document.renderMTDC);
});
