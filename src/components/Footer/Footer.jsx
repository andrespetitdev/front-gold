import "./Footer.css"
import { StarsRating } from "../Start/Start"
export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="social-icons">
          <a href="#">
            <img
              src="https://cdn-icons-png.flaticon.com/512/145/145802.png"
              alt="Facebook"
            />
          </a>
          <a href="#">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
              alt="Instagram"
            />
          </a>
          <a href="#">
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
              alt="Twitter"
            />
          </a>
          <a href="#">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2111/2111370.png"
              alt="Discord"
            />
          </a>
        </div>
      </div>

      <hr />

      <div className="footer-content">
        <div className="footer-section logo-section">
          <h2 className="brand">CHICKS GOLD</h2>
          <p className="email">support@chicksgold.com</p>
        </div>

        <div className="footer-section">
          <h3>Chicks Gold</h3>
          <ul>
            <li>Games</li>
            <li>About Us</li>
            <li>Blog</li>
            <li>Sitemap</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li>Contact Us</li>
            <li>FAQ</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Legal</h3>
          <ul>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Copyright Policy</li>
          </ul>
        </div>

        <div className="footer-section trustpilot">
          <StarsRating />
          <span>Trustpilot Reviews</span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2017 - 2020 ChicksGold.com. All Rights Reserved</p>
      </div>
    </footer>
  )
}
