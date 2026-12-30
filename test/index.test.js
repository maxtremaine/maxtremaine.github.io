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
                    "Medium": "https://maxtremaine.medium.com/trading-lottery-tickets-2857bebb153"
                },
                "order": 1,
                "key": "tradingLotteryTickets"
            }
            const listItem = '<li><a href="https://maxtremaine.medium.com/trading-lottery-tickets-2857bebb153" target="_blank">Trading Lottery Tickets</a>: Mistaking probability for chance will lead you to a meaningless life. (Apr 25, 2021) | <a href="https://maxtremaine.medium.com/trading-lottery-tickets-2857bebb153" target="_blank">Medium</a></li>'
            chai.assert.equal(renderArticleListItem(sampleArticle), listItem)
        })
        it('Should link the title to LinkedIn first', () => {
            const sampleArticle = {
                "title": "Sample",
                "links": {
                    "Site": "/article/sample.html",
                    "LinkedIn": "https://www.linkedin.com/pulse/sample"
                }
            }
            chai.assert.include(renderArticleListItem(sampleArticle), '<a href="https://www.linkedin.com/pulse/sample" target="_blank">Sample</a>')
        })
    })
    describe('renderArticleLinks', () => {
        it('Should name each link after its key', () => {
            const links = {
                "Site": "/article/sample.html",
                "LinkedIn": "https://www.linkedin.com/pulse/sample"
            }
            const expected = '<a href="/article/sample.html" target="_blank">Site</a>, <a href="https://www.linkedin.com/pulse/sample" target="_blank">LinkedIn</a>'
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
