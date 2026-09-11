import "./Profile.css";
import ClothesSection from "../ClothesSection/ClothesSection";
import SideBar from "../SideBar/SideBar";

export default function Profile({
  clothingItems,
  handleCardClick,
  handleAddClick,
  handleEditProfileClick,
  onCardLike,
  handleLogout,
}) {
  return (
    <section className="profile">
      <SideBar onEditProfile={handleEditProfileClick} onLogout={handleLogout} />

      <div className="profile__content">
        <ClothesSection
          handleCardClick={handleCardClick}
          clothingItems={clothingItems}
          handleAddClick={handleAddClick}
          onCardLike={onCardLike}
        />
      </div>
    </section>
  );
}
