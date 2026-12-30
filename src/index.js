// Render HTML from data.

const renderContactListItem = (contact) =>
  `<li><a href="${contact.link}" target="_blank">${contact.title}</a></li>`;

const renderArticleLinks = (links) =>
  Object.entries(links)
    .map(([name, url]) => `<a href="${url}" target="_blank">${name}</a>`)
    .join(", ");

// The title opens the LinkedIn copy, or the first link when there isn't one.
const renderArticleListItem = (article) =>
  `<li><a href="${article.links.LinkedIn ?? Object.values(article.links)[0]}" target="_blank">${article.title}</a>: ${article.description} (${article.date}) | ${renderArticleLinks(article.links)}</li>`;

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
