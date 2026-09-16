import "./Header.css";
import { useContext } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.svg";
import menuIcon from "../../assets/menu.png";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function Header({
  handleAddClick,
  handleMenuClick,
  handleLoginClick,
  handleRegisterClick,
  handleLogout,
  weatherData,
}) {
  const currentUser = useContext(CurrentUserContext);
  const isLoggedIn = Boolean(currentUser?._id);

  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });

  const username = currentUser?.name || "";
  const userAvatar = currentUser?.avatar || "";

  return (
    <header className="header">
      <NavLink to="/">
        <img src={logo} alt="WTWR logo" className="header__logo" />
      </NavLink>

      <p className="header__date-and-location">
        {currentDate}, {weatherData.city}
      </p>

      <ToggleSwitch />

      {isLoggedIn ? (
        <>
          <button
            onClick={handleAddClick}
            type="button"
            className="header__add-clothes-btn"
          >
            + Add clothes
          </button>

          <NavLink className="header__nav-link" to="/profile">
            <div className="header__user-container">
              <div className="header__user-name">{username}</div>

              {userAvatar ? (
                <img
                  className="header__avatar"
                  src={userAvatar}
                  alt="user avatar"
                />
              ) : (
                <span className="header__avatar">
                  {username?.toUpperCase().charAt(0) || ""}
                </span>
              )}
            </div>
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="header__add-clothes-btn"
          >
            Sign Out
          </button>
        </>
      ) : (
        <div className="header__auth">
          <button
            type="button"
            onClick={handleRegisterClick}
            className="header__add-clothes-btn"
          >
            Sign Up
          </button>

          <button
            type="button"
            onClick={handleLoginClick}
            className="header__add-clothes-btn"
          >
            Log In
          </button>
        </div>
      )}

      <button
        onClick={handleMenuClick}
        type="button"
        className="header__menu-btn"
      >
        <img src={menuIcon} alt="Open menu" className="header__menu-icon" />
      </button>
    </header>
  );
}

export default Header;
