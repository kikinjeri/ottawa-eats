export default function FeaturedDishes() {
  return (
    <section id="featured-dishes" className="featured">
      <h2 className="section-title">Featured Dishes</h2>

      <div className="featured-grid">
        <div className="featured-card">
          <h3>Butter Chicken</h3>
          <p>Rich, creamy, and beloved across Ottawa’s Indian restaurants.</p>
        </div>

        <div className="featured-card">
          <h3>Shawarma</h3>
          <p>A local staple — find the best spots across the city.</p>
        </div>

        <div className="featured-card">
          <h3>Pho</h3>
          <p>Warm, aromatic, and perfect for Ottawa winters.</p>
        </div>
      </div>
    </section>
  );
}
