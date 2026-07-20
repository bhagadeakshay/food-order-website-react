import React from 'react'
import "./Footer.css"
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit illum voluptate cum voluptates id, officia quaerat numquam, possimus obcaecati inventore dolorum aspernatur eligendi impedit culpa totam nam sit, ullam reiciendis atque. Quae modi saepe laudantium aspernatur, quibusdam reiciendis incidunt perspiciatis non ipsum placeat. Dolorem unde delectus, praesentium maxime, repellat dolorum, sed est at neque illo amet quam tenetur ipsum quaerat rem voluptatibus id. Dolore nisi facilis eaque iste cupiditate quo mollitia veritatis dicta esse consequuntur sit iusto fuga repudiandae recusandae, porro, vero magni, ab delectus impedit facere ex ipsa assumenda placeat. Molestias aliquid vitae et sapiente maxime soluta velit molestiae.</p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>

        </div>
        <div className="footer-content-center">
          <h2>FoodCourt</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+91 1234567890</li>
            <li>contact@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="copyright">
        Copyright &copy; 2026 FoodCourt. All rights reserved.
      </p>
    </div>
  )
}

export default Footer
