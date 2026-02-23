import Form from "../compnenst/Form/Form";
import Hero from "../compnenst/Hero/Hero";
import Section from "../compnenst/Section/Section";

const Contact = () => {
  return (
    <>
      <Hero bgImage="/assets/img/4.jpg" title="Contact" />
      <Section>
        <Form />
      </Section>
    </>
  );
};

export default Contact;
