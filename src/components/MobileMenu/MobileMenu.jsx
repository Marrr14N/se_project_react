import { useContext } from "react";
import "./MobileMenu.css";
import closeIcon from "../../assets/close.svg";
import avatar from "../../assets/avatar.png";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function MobileMenu({ onClose, handleAddClick }) {
  const currentUser = useContext(CurrentUserContext);
  const isLoggedIn = Boolean(currentUser?._id);

  const username = currentUser?.name || "";
  const userAvatar = currentUser?.avatar || avatar;

  const handleAddClothesClick = () => {
    onClose();
    handleAddClick();
  };

  return (
    <div className="modal modal_opened">
      <div className="mobile-menu">
        <button onClick={onClose} type="button" className="mobile-menu__close">
          <img
            src={closeIcon}
            alt="Close"
            className="mobile-menu__close-icon"
          />
        </button>

        {isLoggedIn && (
          <>
            <div className="mobile-menu__profile">
              <p className="mobile-menu__username">{username}</p>
              <img
                src={userAvatar}
                alt={username}
                className="mobile-menu__avatar"
              />
            </div>

            <button
              onClick={handleAddClothesClick}
              type="button"
              className="mobile-menu__add-btn"
            >
              + Add clothes
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default MobileMenu;
