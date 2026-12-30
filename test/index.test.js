describe('index', () => {
    describe('renderContactListItem', () => {
        it('Should put together a contact list item', () => {
            const sampleContact = {
                "title": "Twitter",
                "link": "https://twitter.com/maxtremaine"
            }
            const listItem = '<li><a href="https://twitter.com/maxtremaine" target="_blank">Twitter</a></li>'
            chai.assert.equal(renderContactListItem(sampleContact), listItem)
        })
    })
    describe('renderArticleListItem', () => {
        it('Should put together an article list item', () => {
            const sampleArticle = {
                "title": "Trading Lottery Tickets",
                "date": "Apr 25, 2021",
                "description": "Mistaking probability for chance will lead you to a meaningless life.",
                "links": {
                    "medium": "https://maxtremaine.medium.com/trading-lottery-tickets-2857bebb153"
                },
                "order": 1,
                "key": "tradingLotteryTickets"
            }
            const listItem = '<li>Trading Lottery Tickets: Mistaking probability for chance will lead you to a meaningless life. (Apr 25, 2021) <a href="https://maxtremaine.medium.com/trading-lottery-tickets-2857bebb153" target="_blank">Medium</a></li>'
            chai.assert.equal(renderArticleListItem(sampleArticle), listItem)
        })
    })
    describe('renderArticleLinks', () => {
        it('Should link to everything available, and skip what is undefined', () => {
            const links = {
                "linkedin": "https://www.linkedin.com/pulse/sample",
                "medium": undefined,
                "site": "/article/sample.html"
            }
            const expected = '<a href="/article/sample.html" target="_blank">Read here</a>, <a href="https://www.linkedin.com/pulse/sample" target="_blank">LinkedIn</a>'
            chai.assert.equal(renderArticleLinks(links), expected)
        })
    })
    describe('renderQuoteListItem', () => {
        it('Should put together a favourite quote list item', () => {
            const sampleQuote = {
              "quote": "One's worth is their price.",
              "author": "Thomas Hobbes",
              "public": true,
              "length": 27,
              "key": "onesWorth"
            }
            const listItem = "<li>\"One's worth is their price.\" -Thomas Hobbes</li>"
            chai.assert.equal(renderQuoteListItem(sampleQuote), listItem)
        })
    })
})
