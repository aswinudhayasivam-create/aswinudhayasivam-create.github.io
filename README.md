# Aswin Udhaya Sivam, portfolio

A plain HTML, CSS and JavaScript site. There is nothing to install and nothing to build.
It is served by GitHub Pages at **https://aswinudhayasivam-create.github.io/**.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page structure: name, work, record, study, contact |
| `data.js` | Every word and link on the page. Edit this first |
| `css/style.css` | The black and white glass design |
| `js/liquid.js` | The moving liquid chrome background |
| `js/main.js` | Draws the page from `data.js`, and the copy-email button |

## Change something

- **Projects:** edit the `work` list in `data.js`. Each one needs a `title`, a `text` (one plain sentence on what it does), a `tech` line and `links`. A link labelled `Live` is styled as the main button.
- **Prizes:** edit the `record` list. Keep the wording the organiser used.
- **Study:** edit `education` and `skills`.
- **Photo:** put `photo.jpg` beside `index.html` and set `photo: "photo.jpg"` in `data.js`. The page shows it beside the opening line.
- **Availability:** `available` is the line under the role line. Change the words, or empty it and the line disappears.
- **Contact:** change `email`, `github` and `linkedin`.
- **Resume:** the PDF sits beside `index.html` as `Aswin-Udhaya-Resume.pdf`, and `resume` in `data.js` points at it. Replace the file with the same name and the buttons follow.
- **Screenshots:** each project has a `shot` line naming an image in the root folder (`shot-salt-line.jpg` and so on), and a `built` line saying whether it was built with AI assistance. Delete either line and that part simply does not appear.

Anything written in `data.js` can be read by anyone who opens the site. Do not put a phone number, an address or anything private there.

## The type

Bodoni Moda for the names, Courier Prime for everything else, both loaded from Google Fonts in `index.html`. If you would rather serve them from this repository, put the `.woff2` files in a `fonts/` folder and add `@font-face` rules at the top of `css/style.css`.

## How it is published

This repository is named `aswinudhayasivam-create.github.io`, which is the address GitHub Pages gives to a user site. Everything in the root of `main` is served as it is. Pushing to `main` updates the live site within a minute or two; there is no build step and no action to run.

## Where the facts come from

Every project, prize and certificate on the page is from Aswin's own record: his repositories and their READMEs, the Devpost and Unstop submission and result emails, and his college details. Nothing is added to sound bigger than it is, and nothing is claimed that the organiser has not published.
