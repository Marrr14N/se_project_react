import { useContext } from "react";
import { NavLink } from "react-router-dom";
import "./MobileMenu.css";
import closeIcon from "../../assets/close.svg";
import avatar from "../../assets/avatar.png";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import { useModalClose } from "../../hooks/useModalClose";

function MobileMenu({
  onClose,
  handleAddClick,
  handleEditProfileClick,
  handleLoginClick,
  handleRegisterClick,
}) {
  useModalClose(true, onClose);

  const currentUser = useContext(CurrentUserContext);
  const isLoggedIn = Boolean(currentUser?._id);

  const username = currentUser?.name || "";
  const userAvatar = currentUser?.avatar || avatar;

  return (
    <div className="modal modal_type_mobile-menu modal_opened">
      <div className="mobile-menu">
        <button onClick={onClose} type="button" className="mobile-menu__close">
          <img
            src={closeIcon}
            alt="Close"
            className="mobile-menu__close-icon"
          />
        </button>

        {isLoggedIn ? (
          <>
            <NavLink
              to="/profile"
              className="mobile-menu__profile"
              onClick={onClose}
            >
              <p className="mobile-menu__username">{username}</p>

              <img
                src={userAvatar}
                alt={username}
                className="mobile-menu__avatar"
              />
            </NavLink>

            <button
              onClick={handleEditProfileClick}
              type="button"
              className="mobile-menu__edit-btn"
            >
              Change profile data
            </button>

            <button
              onClick={handleAddClick}
              type="button"
              className="mobile-menu__add-btn"
            >
              + Add clothes
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleRegisterClick}
              type="button"
              className="mobile-menu__auth-btn"
            >
              Sign Up
            </button>

            <button
              onClick={handleLoginClick}
              type="button"
              className="mobile-menu__auth-btn"
            >
              Log In
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default MobileMenu;
