// Render HTML from data.

const renderContactListItem = (contact) =>
  `<li><a href="${contact.link}" target="_blank">${contact.title}</a></li>`;

// The title is the first link. The rest are named after their keys.
const renderArticleLinks = ({ title, links }) =>
  Object.entries(links)
    .map(([name, url], i) => `<a href="${url}" target="_blank">${i === 0 ? title : name}</a>`)
    .join(", ");

const renderArticleListItem = (article) =>
  `<li>${renderArticleLinks(article)}: ${article.description} (${article.date})</li>`;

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
