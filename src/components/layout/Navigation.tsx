import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="menu">
      <ul>
        <li>
          <NavLink to="/" end>
            Ana Sayfa
          </NavLink>
        </li>
        <li>
          <NavLink to="/events">Etkinlikler</NavLink>
        </li>
        {user ? (
          <>
            <li>
              <NavLink to="/admin">Yönetim</NavLink>
            </li>
            <li className="menu-kullanici">
              <span className="menu-kullanici-ad">{user.name}</span>
              <button type="button" className="menu-cikis" onClick={handleLogout}>
                Çıkış
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/login">Giriş</NavLink>
            </li>
            <li>
              <NavLink to="/register">Kayıt</NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
