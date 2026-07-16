# BlogPoint

A premium, bilingual (English / Hindi) blogging platform built with **Jekyll** and **GitHub Pages** — a clean, Apple-inspired publishing experience with a fully custom theme (no Minima, no Bootstrap, no jQuery).

## Features
- Custom responsive theme with rounded cards, soft shadows, smooth animations
- Light / Dark mode with saved preference
- English + Hindi with a language switcher and Devanagari-ready typography
- Auto blog listing from `_posts`, featured article, latest stories
- Reading time, categories, tags, search
- Previous / Next post navigation, related posts
- Quote cards collection
- Author profile, social sharing
- SEO (jekyll-seo-tag), sitemap, RSS feed

## Project structure
```
_config.yml          Site configuration & bilingual strings
Gemfile              Ruby dependencies
_layouts/            default, home, page, post
_includes/           head, header, footer, cards, etc.
_posts/              Blog articles (Markdown)
_quotes/             Quote collection (Markdown)
_pages/              Static pages (home, blogs, quotes, about, contact, 404)
assets/css/          main.css, theme.css, responsive.css
assets/js/           theme.js, lang.js, search.js
assets/images/       avatars, og, favicons
```

## Local development
```bash
bundle install
bundle exec jekyll serve
```
Then open http://localhost:4000

## Deploy
Push to GitHub and enable GitHub Pages (root / main branch). The site builds automatically.
