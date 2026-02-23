import Hero from "../compnenst/Hero/Hero";
import Section from "../compnenst/Section/Section";
import "../compnenst/About/About.css";


const About = () => {
  return (
    <>
      <Hero bgImage="/assets/img/about-hero.jpg" title="About" />
      <Section>
        <h1>Our History</h1>
        <p>
          Trippy is owned and managed by Trippy .In Pvt. Ltd., a leading brand
          in web designing services and e-commerce solutions. rippy .In Pvt.
          Ltd. is counted for its expertise in web solutions and its top ranking
          business portals. Our invincible expertise and rich experience has
          raised our client's expectation. Commendable success rate of other
          portals managed by Trippy is a live paradigm of our work excellence.
        </p>
        <h1>Our Mission</h1>
        <p>
          Our mission is to touch the horizon where our capabilities may
          successfully meet with the requirements of our clients, that too with
          ultimate transparency and cost-effectiveness.
        </p>
        <h1>Our Vision</h1>
        <p>
          To sow the seeds of par-excellence services with customer centric
          approach and reap the trust of worldwide clients.
        </p>
      </Section>
    </>
  );
};

export default About;
