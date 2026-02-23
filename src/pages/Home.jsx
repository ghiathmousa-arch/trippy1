import Container from "../compnenst/Container/Container";
import Hero from "../compnenst/Hero/Hero";
import Section from "../compnenst/Section/Section";
import Title from "../compnenst/Title/Title";

const Home = () => {
  const containers = [
    {
      title: "Mt. Daguldul, Batangas",
      decraption:
        "One of the most iconic views in luzon, Mt. Taal boosts a Volcano inside a lake inside an island. If you fancy a closer look, the hike up to the crater is a mere 45 minutes, and is easy enough for beginners. Guides will assist you most of the way, and you'll see the peculiar environment found on an active volcano, including volcanic rocks and steam vents. The hike can be dusty and hot, so plan for an early morning trip, and then unwind with some bulalo before heading back home!",
      firstImage: "/assets/img/1.jpg",
      scoundImage: "/assets/img/2.jpg",
    },
    {
      title: "Taal Volcano, Batangas",
      decraption:
        "A nice trek in southern Batangas is the coastal mountain of San Juan, Mt. Daguldul. The name ‘Daguldul’ or ‘Daguldol’ has been used since olden days. It has an onomatopoeic feeling – that of suspense and grandness. Maybe it describes the grandeur of the range and the abrupt rolling of its slopes.Actually a small mountain range, Mt. Daguldul has several ‘gems’ to offer. First, there is the unique seascape that greets the hiker on the intial beach trail. Then, there is trail, moderate in difficulty, passing by woodlands and light forests. In some parts, the greenery is total.",
      firstImage: "/assets/img/3.jpg",
      scoundImage: "/assets/img/4.jpg",
      revers: true,
    },
  ];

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
      <Hero
        bgImage="/assets/img/hero1.jpg"
        title="Your Journey Your Story"
        disraption="Choose Your Favourite Destination."
        btn="Travel Now"
      />
      <Section>
        <Title
          title="Popular Destinations"
          subTitle="Tours dive you the opportunity to see a lot, within a time frame."
        />
        {containers.map((container, index) => {
          return (
            <Container key={index} revers={container.revers}>
              <div className="text">
                <h2>{container.title}</h2>
                <p>{container.decraption}</p>
              </div>
              <div className="images">
                <img src={container.firstImage} alt="" />
                <img src={container.scoundImage} alt="" />
              </div>
            </Container>
          );
        })}
      </Section>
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

export default Home;
