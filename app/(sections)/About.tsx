export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-wrapper">
        {/* Placeholder for your photo */}
        <div className="about-photo">
          {/* Replace this with <Image /> later */}
          <div className="photo-placeholder">Your Photo</div>
        </div>

        <div className="about-text">
          <h2 className="section-title">About Me</h2>

          <p>
            I’m <strong>Mwihaki George</strong>, an Ottawa‑based web developer
            passionate about helping small businesses stand out online. My work
            focuses on accessible, semantic, SEO‑optimised design — because when
            websites are built the right way, customers find you faster and
            search engines understand you better.
          </p>

          <p>
            I’ve built tools like <strong>Business Web Optimiser</strong>,
            <strong> Ottawa‑Eats</strong>, and a growing suite of
            <strong> Ottawa business APIs</strong> designed to support local
            entrepreneurs, improve discoverability, and strengthen our
            community’s digital presence.
          </p>

          <p>
            My goal is simple: use thoughtful, accessible technology to amplify
            Ottawa’s small businesses and help customers connect with the
            services they need.
          </p>
        </div>
      </div>
    </section>
  );
}
