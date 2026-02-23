import Hero from "../compnenst/Hero/Hero";
import Section from "../compnenst/Section/Section";
import Title from "../compnenst/Title/Title";

const Service = () => {
  const cards = [
    {
      titlecard: "Trip in Indonesia",
      discaptioncard:
        "Indonesia, officially the Republic of Indonesia, is a country in Southeast Asia and Oceania between the Indian and Pacific oceans. It consists of over 17,000 islands, including Sumatra, Java, Sulawesi, and parts of Borneo and New Guinea",
      image: "/assets/img/1.jpg",
    },
    {
      titlecard: "Trip in Malaysia",
      discaptioncard:
        "Malaysia, is a country in Southeast Asia. The federal constitutional monarchy consists of thirteen states and three federal territories, separated by the South China Sea into two regions, Peninsular Malaysia and Borneo's East Malaysia",
      image: "/assets/img/2.jpg",
    },
    {
      titlecard: "Trip in France",
      discaptioncard:
        "France, officially the French Republic is a transcontinental country predominantly located in Western Europe and spanning overseas regions and territories in the Americas and the Atlantic, Pacific and Indian Oceans.",
      image: "/assets/img/5.jpg",
    },
  ];
  return (
    <>
      <Hero bgImage="/assets/img/services-hero.jpg" title="Services" />
      <Section>
        <Title
          title="Recent Trips"
          subTitle="You can discover unique destination using Google Maps."
        />
        <div className="card-rapper">
          {cards.map((card, index) => (
            <div className="card" key={index}>
              <div className="imgcard">
                <img src={card.image} alt="img" />
              </div>
              <div className="textcard">
                <h4>{card.titlecard}</h4>
                <p>{card.discaptioncard}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
};

export default Service;


