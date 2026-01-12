import CartWidget from './CartWidget'
import './NavBar.css'
import Logo from '../assets/logo.png'

function NavBar() {
  return (
    <nav className="navbar">
      <a>
        <img src={Logo} className="logo" alt="Fudis Logo" />
      </a>
      <div className="nav-right">
        <ul className="nav-links">
          <li><a>Inicio</a></li>
          <li><a>Productos</a></li>
          <li><a>Contacto</a></li>
        </ul>

        <CartWidget />
      </div>
    </nav>
  )
}

export default NavBar
