import { NavLink } from 'react-router'

function Header() {
  return (
    <header className="bg-gray-800 text-white py-4">
      <div className="container mx-auto text-center">
        <h1 className="text-3xl font-bold">DH Alex & Maty</h1>
        <nav>
          <NavLink
            to="/" end
            className={({ isActive }) =>
              `mx-3 ${isActive ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/clienti"
            className={({ isActive }) =>
              `mx-3 ${isActive ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`
            }
          >
            Clienti
          </NavLink>
          <NavLink
            to="/magazzino"
            className={({ isActive }) =>
              `mx-3 ${isActive ? 'text-white font-bold' : 'text-gray-300 hover:text-white'}`
            }
          >
            Magazzino
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
export default Header
