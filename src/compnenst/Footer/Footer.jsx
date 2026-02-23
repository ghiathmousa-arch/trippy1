import Section from "../Section/Section";
import "./Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="top">
        <div className="footer-title">
          <h1>Trippy</h1>
          <p>Choose your favourite destination.</p>
        </div>
        <div className="icon-footer">
            <a href="">
              <img src="/assets/img/fecbook.png" alt="" />
            </a>
            <a href="">
              <img src="/assets/img/insta.png" alt="" />
            </a>
            <a href="">
              <img src="/assets/img/youtueb.png" alt="" />
            </a>
            <a href="">
              <img src="/assets/img/twoiter.png" alt="" />
            </a>
          </div>
      </div>
      <div className="bottom">
        <div>
          <h4>Project</h4>
          <a href="">Changelog</a>
          <a href="">Status</a>
          <a href="">License</a>
          <a href="">All Versions</a>
        </div>
        <div>
          <h4>Community</h4>
          <a href="">GitHub</a>
          <a href="">Issues</a>
          <a href="">Project</a>
          <a href="">Twitter</a>
        </div>
        <div>
          <h4>Help</h4>
          <a href="">Support</a>
          <a href="">Troubleshooting</a>
          <a href="">Contact us</a>
        </div>
        <div>
          <h4>Others</h4>
          <a href="">Terms of Service</a>
          <a href="">Privacy Policy</a>
          <a href="">License</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
