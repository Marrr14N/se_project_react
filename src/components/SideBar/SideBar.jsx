import { useContext } from "react";
import "./SideBar.css";
import CurrentUserContext from "../../contexts/CurrentUserContext";

export default function SideBar({ onEditProfile, onLogout }) {
  const currentUser = useContext(CurrentUserContext);

  const username = currentUser?.name || "";
  const userAvatar = currentUser?.avatar || "";

  return (
    <aside className="sidebar">
      <div className="sidebar__user-container">
        {userAvatar ? (
          <img className="sidebar__avatar" src={userAvatar} alt="user avatar" />
        ) : (
          <span className="sidebar__avatar">
            {username?.toUpperCase().charAt(0) || ""}
          </span>
        )}

        <div className="sidebar__user-name">{username}</div>
      </div>

      <div className="sidebar__buttons">
        <button
          type="button"
          className="sidebar__edit-button"
          onClick={onEditProfile}
        >
          Change profile data
        </button>

        <button
          type="button"
          className="sidebar__logout-button"
          onClick={onLogout}
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
