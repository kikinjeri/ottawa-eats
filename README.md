🍽️ Ottawa-Eats — Local Food Discovery
A modern, premium, accessibility‑first extension of Business Web Optimiser.

OttawaEats is a next‑generation local discovery platform that connects dishes, recipes, and ingredients to the real Ottawa food ecosystem. Users can search any dish or recipe, and OttawaEats instantly returns:

Local restaurants in Ottawa that serve the dish

Ingredients required to make it

Neighborhood grocery stores, ethnic markets, and big chains where those ingredients are available

Curated recipe links (copyright‑safe)

AI‑powered suggestions for substitutes, cultural variations, and store recommendations

OttawaEats helps people support local businesses, whether they want to dine out, order takeout, or cook at home.

🚀 Why OttawaEats Exists
Business Web Optimiser helps local trades and service businesses build fast, accessible, SEO‑ready mini‑sites.

OttawaEats extends that mission into the food ecosystem:

Highlighting local restaurants

Showcasing neighborhood and cultural grocery stores

Helping residents discover where to buy ingredients

Encouraging people to support local businesses, whether they want to dine out, order takeout, or cook at home

Supporting Ottawa’s multicultural communities

Making food discovery accessible, modern, and fun

It’s a platform built for real people, real neighborhoods, and real businesses.

✨ Core Features
🍜 Dish Search (ANY dish)
Users can search for any dish — from biryani to bibimbap to butter chicken — even if it’s not in the database.

OttawaEats returns:

curated dishes (if available)

AI‑generated “virtual dishes” (if not)

ingredients

stores

restaurants

recipes

🏪 Ingredient‑to‑Store Mapping
Ingredients are the heart of the platform.

OttawaEats maps each ingredient to:

cultural markets

neighborhood grocery stores

specialty shops

fallback big‑box stores

This helps users shop locally and discover new stores.

🍽️ Restaurant Discovery
Restaurants are linked to dishes through a clean relational model.

Users can instantly see:

where to order the dish

maps

websites

neighborhoods

cuisine tags

🧠 AI‑Powered Enhancements
AI is used for:

ingredient extraction

dish similarity

cultural mapping

store ranking

fallback dish generation

recipe parsing

auto‑tagging

auto‑slug generation

♿ Accessibility‑First
Built with WCAG‑minded design:

semantic HTML

keyboard‑friendly navigation

screen‑reader clarity

high‑contrast, responsive UI

🔍 SEO‑Optimised
Every page is structured for search engines:

clean slugs

metadata

OpenGraph

JSON‑LD (LocalBusiness, Recipe, Dish)

canonical URLs

🧩 Modular, Scalable Architecture
The codebase is intentionally minimal:

clean folder structure

modular components

typed Supabase queries

AI utilities

reusable UI primitives

future‑proof data model

Designed to impress senior developers, hiring managers, and technical founders.

🗄️ Tech Stack
Frontend
Next.js App Router

TypeScript

Tailwind (or your preferred styling)

Accessible UI components

Backend
Supabase (Postgres + RLS)

Edge‑ready APIs

AI‑powered server utilities

AI
OpenAI API

Ingredient extraction

Dish similarity

Store ranking

Recipe parsing

Architecture
Minimal, clean, scalable

No over‑engineering

Developer‑grade patterns

SEO + accessibility baked in

🧱 Database Model (Supabase)
Core tables
dishes

restaurants

ingredients

stores (grocery_stores)

recipes

Join tables
dish_restaurants

dish_ingredients

ingredient_stores

Supporting tables
cities

search_events

click_events

page_views

This structure supports:

dish → ingredients

ingredient → stores

dish → restaurants

dish → recipes

analytics → insights

🌍 Vision
OttawaEats is built to scale beyond Ottawa:

any city

any cuisine

any cultural grocery ecosystem

any restaurant network

With AI‑powered dish search and a clean, modular architecture, the platform can grow into a global food discovery engine.

The goal is simple:

Make food discovery as easy and delightful as Netflix and chill — but for cooking, culture, and community.

🧭 Roadmap
AI‑powered dish ingestion

Automated store ranking

Neighborhood‑based recommendations

Social posting automation

User accounts + saved dishes

Multi‑city support

Business dashboards for stores + restaurants

🤝 Contributing
OttawaEats is built with clarity, accessibility, and developer experience in mind.
Contributions, ideas, and feedback are welcome.