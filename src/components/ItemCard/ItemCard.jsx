import "./ItemCard.css";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import heartIcon from "../../assets/heart.svg";
import heartFilledIcon from "../../assets/heart-filled.svg";

function ItemCard({ item, onCardClick, onCardLike }) {
  const currentUser = useContext(CurrentUserContext);

  const isLoggedIn = Boolean(currentUser?._id);

  const isLiked = item.likes?.some((id) => {
    const likeId = typeof id === "object" ? id._id : id;

    return likeId === currentUser._id;
  });

  const handleCardClick = () => {
    onCardClick(item);
  };

  const handleLike = (evt) => {
    evt.stopPropagation();

    if (onCardLike) {
      onCardLike({
        id: item._id,
        isLiked,
      });
    }
  };

  return (
    <li className="card">
      <div className="card__header">
        <h2 className="card__name">{item.name}</h2>

        {isLoggedIn && (
          <button
            type="button"
            className="card__like-button"
            onClick={handleLike}
            aria-label={isLiked ? "Unlike item" : "Like item"}
          >
            <img
              className="card__like-icon"
              src={isLiked ? heartFilledIcon : heartIcon}
              alt=""
            />
          </button>
        )}
      </div>

      <img
        onClick={handleCardClick}
        className="card__image"
        src={item.imageUrl}
        alt={item.name}
      />
    </li>
  );
}

export default ItemCard;
