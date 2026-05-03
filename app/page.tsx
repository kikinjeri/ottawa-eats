import Hero from "./(sections)/Hero";
import About from "./(sections)/About";
import FeaturedDishes from "./(sections)/FeaturedDishes";
import Explore from "./(sections)/Explore";
import Directories from "./(sections)/Directories";
import Contact from "./(sections)/Contact";

export default function Page() {
  return (
    <>
      <section className="fullpage">
        <Hero />
      </section>

      <section className="fullpage">
        <About />
      </section>

      <section className="fullpage">
        <FeaturedDishes />
      </section>

      <section className="fullpage">
        <Explore />
      </section>

      <section className="fullpage">
        <Directories />
      </section>

      <section className="fullpage">
        <Contact />
      </section>
    </>
  );
}
