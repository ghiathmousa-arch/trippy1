import PrimaryButton from "../PrimaryButton/PrimaryButton";
import "./Hero.css";

const Hero = ({ title, disraption, btn, bgImage }) => {
  return (
    <div className="hero" style={{ backgroundImage: `url(${bgImage})` }}>
      <h1>{title}</h1>
      {disraption && <p>{disraption}</p>}
      {btn && <PrimaryButton>{btn}</PrimaryButton>}
    </div>
  );
};

export default Hero;
