import "./ClothesSection.css";
import ItemCard from "../ItemCard/ItemCard";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";

export default function ClothesSection({
  clothingItems,
  handleCardClick,
  handleAddClick,
  onCardLike,
}) {
  const currentUser = useContext(CurrentUserContext);

  const userItems = clothingItems.filter((item) => {
    const ownerId =
      typeof item.owner === "object" ? item.owner?._id : item.owner;

    return ownerId === currentUser?._id;
  });

  return (
    <div className="clothes-section">
      <div className="clothes-section__row">
        <h2 className="clothes-section__text">Your items</h2>

        <button
          className="clothes-section__btn"
          onClick={handleAddClick}
          type="button"
        >
          + Add new
        </button>
      </div>

      <ul className="clothes-section__items">
        {userItems.map((item) => (
          <ItemCard
            key={item._id}
            item={item}
            onCardClick={handleCardClick}
            onCardLike={onCardLike}
          />
        ))}
      </ul>
    </div>
  );
}
