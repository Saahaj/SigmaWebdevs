//for the navigation bar
import { Link } from 'react-router-dom';
import '../index.css';

function Nav() {
  return (
    <nav className="nav">
      <h1>Teaxh</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>
    </nav>
  )
}

export default Nav;