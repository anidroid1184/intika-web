# Intika Web

Prototype of an online sex shop, pink and inclusive, for people aged 18 and over. The store is organized by what each person needs, not by gender.

**See it online:** https://anidroid1184.github.io/intika-web/ (in Spanish)

| Home | Store |
| --- | --- |
| ![Home](capturas/portada.png) | ![Store](capturas/tienda.png) |
| **Shop by need** | **Lubricant guide** |
| ![Needs](capturas/necesidades.png) | ![Guide](capturas/guia.png) |
| **Discreet shipping** | **Product page** |
| ![Shipping](capturas/envio.png) | ![Product page](capturas/ficha.png) |

## What it includes

- An age notice on entry and a quick exit button that covers the store.
- 21 sample products with search, categories, sorting and a page with materials, noise level and safe use.
- Filters by need: first time, gender affirmation, reduced hand mobility, sensitive skin, long distance, postpartum and menopause.
- A three-question quiz to help choose.
- A guide that says which lubricant goes with each material.
- Discreet shipping, with the name each person chooses on the label.
- A bag and a test order. It does not charge or ship anything.

## How to run it

There is nothing to install or build. Clone the repository and serve the folder:

```sh
git clone https://github.com/anidroid1184/intika-web.git
cd intika-web
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `datos.js`: products, needs, quiz and lubricant rules. This is the file to edit to change the catalog.
- `arte.js`: illustrations of the packaging.
- `app.js`: how the store works.
- `estilo.css`: colors and design.

## Publish your own copy

Fork the repository and, in **Settings > Pages**, choose the `main` branch and the root folder. Every change to `main` updates the site.

## Contributing and security

Every change goes through a pull request with automatic checks: commit messages, versions, secrets, vulnerable packages and code analysis. [CONTRIBUTING.md](CONTRIBUTING.md) explains the rules and [SECURITY.md](SECURITY.md) how to report a vulnerability.

## Roadmap

- Keep working on the design and test it with people from different communities.
- A real catalog, photos and prices, with the usage instructions reviewed by a sexual health professional.
- Payments, inventory and shipping with a server.
- Age verification and data handling that follow the law of the country where it sells.
