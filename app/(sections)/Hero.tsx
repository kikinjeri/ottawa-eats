export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <h1 id="hero-title" className="hero-title">
          Ottawa‑Eats — Discover, Dine, and Cook Local.
        </h1>

        <p className="hero-subheading">
          Search dishes, restaurants, ingredients, and neighborhoods across
          Ottawa — all in one place.
        </p>

        <div className="hero-search">
          <label htmlFor="search-input" className="visually-hidden">
            Search for dishes, restaurants, or ingredients
          </label>

          <input
            id="search-input"
            type="search"
            placeholder="Search for a dish, restaurant, or ingredient…"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded="false"
            aria-controls="search-results"
          />

          <ul
            id="search-results"
            className="search-results"
            role="listbox"
          ></ul>
        </div>

        <a href="#featured-dishes" className="hero-cta">
          Explore Featured Dishes →
        </a>
      </div>
    </section>
  );
}
