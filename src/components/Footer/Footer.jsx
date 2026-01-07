import React from 'react'
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'


const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={facebook_icon} alt="" />
        <img src={instagram_icon} alt="" />
        <img src={twitter_icon} alt="" />
        <img src={youtube_icon} alt="" />

      </div>

      <ul>  
        <li> Audio Description</li>
        <li> Investor Relations</li>
        <li> Help Center</li>
        <li> Jobs</li>
        <li> Legal Notices</li> 
        <li> Cookie Preferences</li>
        <li> Privacy</li>
        <li> Contact Us</li>
        <li> Terms of Use</li>
        <li> Corporate Information</li>
        <li> Speed Test</li>
        <li> Media Center</li>
      </ul>
      <p className="copyright-text"> Netflix 2026 By JasonBell</p>
    </div>
  )
}

export default Footer
