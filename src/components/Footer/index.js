import {FaInstagram, FaGoogle, FaYoutube, FaTwitter} from 'react-icons/fa'

import './index.css'

const Footer = props => {
  const {setbottom} = props
  return (
    <div className={`${setbottom}`}>
      <div className="footer-con">
        <div className="fa-con">
          <FaInstagram className="font-icon" />
          <FaGoogle className="font-icon" />
          <FaTwitter className="font-icon" />
          <FaYoutube className="font-icon" />
        </div>
        <p className="footer-end">Contact us</p>
      </div>
    </div>
  )
}

export default Footer
