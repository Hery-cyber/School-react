import { Link } from 'react-router-dom'

function Header() {
  return (
    <>
      <div className='top-bar'>
        <div className='container'>
          <div className='contact-info'>
            <span>📞 +91 8281359580</span>
            <span>✉️ mgmpublicschool.njaliakuzhy@yahoo.com</span>
          </div>
        </div>
      </div>

      <header className='header'>
        <div className='container nav-container'>
          <div className='logo'>
            <img src='/images/MGM_LOGO.png' alt='Logo' />
          </div>

          <ul className='nav-links'>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/facilities'>Facilities</Link></li>
            <li><Link to='/activities'>Activities</Link></li>
            <li><Link to='/gallery'>Gallery</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
          </ul>
        </div>
      </header>
    </>
  )
}

export default Header