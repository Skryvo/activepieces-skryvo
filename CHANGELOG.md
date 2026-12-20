# Changelog

## 0.2.0

- Removed the email, product listing and ad copy actions: Skryvo no longer writes them.
- New events to start from: a lead marked, a channel that needs reconnecting, an approval waiting, an inbox message
  that needs a person, and a post taking off.

## 0.1.1

- Published from GitHub Actions through npm trusted publishing, with signed provenance; no npm token is stored.

## 0.1.0

- Sign in with a Skryvo API key, checked against Skryvo.
- Actions: Write a Post, Design a Picture, Schedule a Post, Plan an Article, Write an Article, Get an Article,
  Publish an Article, Write an Email, Write a Product Listing, and a custom API call.
- Trigger: New Event (post published or failed, article ready or failed, results ready), a signed webhook that
  subscribes when the flow is enabled and unsubscribes when it is disabled.
