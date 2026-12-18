import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";

import Header from "../Header/Header";
import Main from "../Main/Main";
import ItemModal from "../ItemModal/ItemModal";
import Profile from "../Profile/Profile";
import AddItemModal from "../AddItemModal/AddItemModal";
import MobileMenu from "../MobileMenu/MobileMenu";
import Footer from "../Footer/Footer";
import DeleteConfirmationModal from "../DeleteConfirmationModal/DeleteConfirmationModal";
import RegisterModal from "../RegisterModal/RegisterModal";
import LoginModal from "../LoginModal/LoginModal";
import EditProfileModal from "../EditProfileModal/EditProfileModal";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";

import CurrentUserContext from "../../contexts/CurrentUserContext";
import CurrentTemperatureUnitContext from "../../contexts/currentTemperatureUnit";

import { getWeather, filterWeatherData } from "../../utils/weatherApi";
import { coordinates, apiKey } from "../../utils/constants";

import {
  getItems,
  addItem,
  removeItem,
  updateUser,
  addCardLike,
  removeCardLike,
} from "../../utils/api";

import * as auth from "../../utils/auth";

function App() {
  const navigate = useNavigate();

  const [weatherData, setWeatherData] = useState({
    type: "",
    temp: {
      F: 999,
      C: 999,
    },
    city: "",
    condition: "",
    isDay: true,
  });

  const [clothingItems, setClothingItems] = useState([]);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({});
  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState("F");

  const [currentUser, setCurrentUser] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleSwitchChange = () => {
    setCurrentTemperatureUnit((currentUnit) =>
      currentUnit === "F" ? "C" : "F",
    );
  };

  const handleCardClick = (card) => {
    setSelectedCard(card);
    setActiveModal("preview");
  };

  const closeActiveModal = () => {
    setActiveModal("");
  };

  const handleSubmit = (makeRequest, { propagateError = false } = {}) => {
    setIsLoading(true);

    return Promise.resolve()
      .then(makeRequest)
      .then((result) => {
        closeActiveModal();
        return result;
      })
      .catch((err) => {
        console.error(err);

        if (propagateError) {
          return Promise.reject(err);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleAddClick = () => {
    setActiveModal("add-garment");
  };

  const handleMenuClick = () => {
    setActiveModal("mobile-menu");
  };

  const handleRegisterClick = () => {
    setActiveModal("register");
  };

  const handleLoginClick = () => {
    setActiveModal("login");
  };

  const handleEditProfileClick = () => {
    setActiveModal("edit-profile");
  };

  const handleRegistration = (values, handleReset) => {
    const { name, avatar, email, password } = values;

    return handleSubmit(() => {
      return auth
        .register({
          name,
          avatar,
          email,
          password,
        })
        .then(() => {
          return auth.authorize({
            email,
            password,
          });
        })
        .then((res) => {
          if (!res.token) {
            return Promise.reject(new Error("No token received"));
          }

          localStorage.setItem("jwt", res.token);

          return auth.checkToken(res.token);
        })
        .then((user) => {
          setCurrentUser(user);
          setIsLoggedIn(true);
          handleReset();
          navigate("/");
        });
    });
  };

  const handleLogin = ({ email, password }) => {
    return handleSubmit(
      () => {
        return auth
          .authorize({
            email,
            password,
          })
          .then((res) => {
            if (!res.token) {
              return Promise.reject(new Error("No token received"));
            }

            localStorage.setItem("jwt", res.token);

            return auth.checkToken(res.token);
          })
          .then((user) => {
            setCurrentUser(user);
            setIsLoggedIn(true);
            navigate("/");

            return user;
          });
      },
      { propagateError: true },
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    setCurrentUser({});
    setIsLoggedIn(false);
    navigate("/");
  };

  const onAddItem = (inputValues, handleReset) => {
    const token = localStorage.getItem("jwt");

    const newCardData = {
      name: inputValues.name,
      imageUrl: inputValues.imageUrl,
      weather: inputValues.weatherType,
    };

    return handleSubmit(() => {
      return addItem(newCardData, token).then((data) => {
        setClothingItems((items) => [data, ...items]);
        handleReset();
      });
    });
  };

  const handleUpdateProfile = ({ name, avatar }) => {
    const token = localStorage.getItem("jwt");

    return handleSubmit(() => {
      return updateUser({ name, avatar }, token).then((updatedUser) => {
        setCurrentUser(updatedUser);
      });
    });
  };

  const handleDeleteItem = () => {
    setActiveModal("delete-confirmation");
  };

  const handleConfirmDelete = () => {
    const token = localStorage.getItem("jwt");

    return handleSubmit(() => {
      return removeItem(selectedCard._id, token).then(() => {
        setClothingItems((items) =>
          items.filter((item) => item._id !== selectedCard._id),
        );
      });
    });
  };

  const handleCardLike = ({ id, isLiked }) => {
    const token = localStorage.getItem("jwt");

    const request = isLiked
      ? removeCardLike(id, token)
      : addCardLike(id, token);

    request
      .then((updatedCard) => {
        setClothingItems((items) =>
          items.map((item) => (item._id === id ? updatedCard : item)),
        );
      })
      .catch((err) => {
        console.error(err);
      });
  };

  useEffect(() => {
    getWeather(coordinates, apiKey)
      .then((data) => {
        const filteredData = filterWeatherData(data);
        setWeatherData(filteredData);
      })
      .catch((err) => {
        console.error(err);
      });

    getItems()
      .then((data) => {
        setClothingItems([...data].reverse());
      })
      .catch((err) => {
        console.error(err);
      });

    const token = localStorage.getItem("jwt");

    if (token) {
      auth
        .checkToken(token)
        .then((user) => {
          setCurrentUser(user);
          setIsLoggedIn(true);
        })
        .catch((err) => {
          console.error(err);

          localStorage.removeItem("jwt");
          setCurrentUser({});
          setIsLoggedIn(false);
        });
    }
  }, []);

  return (
    <CurrentTemperatureUnitContext.Provider
      value={{
        currentTemperatureUnit,
        handleToggleSwitchChange,
      }}
    >
      <CurrentUserContext.Provider value={currentUser}>
        <div className="page">
          <div className="page__content">
            <Header
              handleAddClick={handleAddClick}
              handleMenuClick={handleMenuClick}
              handleRegisterClick={handleRegisterClick}
              handleLoginClick={handleLoginClick}
              weatherData={weatherData}
            />

            <Routes>
              <Route
                path="/"
                element={
                  <Main
                    weatherData={weatherData}
                    clothingItems={clothingItems}
                    handleCardClick={handleCardClick}
                    onCardLike={handleCardLike}
                  />
                }
              />

              <Route
                path="/profile"
                element={
                  <ProtectedRoute isLoggedIn={isLoggedIn}>
                    <Profile
                      handleCardClick={handleCardClick}
                      clothingItems={clothingItems}
                      handleAddClick={handleAddClick}
                      handleEditProfileClick={handleEditProfileClick}
                      onCardLike={handleCardLike}
                      handleLogout={handleLogout}
                    />
                  </ProtectedRoute>
                }
              />
            </Routes>

            <Footer />
          </div>

          {activeModal === "add-garment" && (
            <AddItemModal
              isOpen={activeModal === "add-garment"}
              onCloseModal={closeActiveModal}
              onAddItem={onAddItem}
              isLoading={isLoading}
            />
          )}

          {activeModal === "preview" && (
            <ItemModal
              activeModal={activeModal}
              card={selectedCard}
              onClose={closeActiveModal}
              onDeleteItem={handleDeleteItem}
            />
          )}

          {activeModal === "delete-confirmation" && (
            <DeleteConfirmationModal
              isOpen={activeModal === "delete-confirmation"}
              onClose={closeActiveModal}
              onConfirm={handleConfirmDelete}
              isLoading={isLoading}
            />
          )}

          {activeModal === "mobile-menu" && (
            <MobileMenu
              onClose={closeActiveModal}
              handleAddClick={handleAddClick}
              handleEditProfileClick={handleEditProfileClick}
              handleLoginClick={handleLoginClick}
              handleRegisterClick={handleRegisterClick}
            />
          )}

          {activeModal === "register" && (
            <RegisterModal
              isOpen={activeModal === "register"}
              onClose={closeActiveModal}
              onRegister={handleRegistration}
              onLoginClick={handleLoginClick}
              isLoading={isLoading}
            />
          )}

          {activeModal === "login" && (
            <LoginModal
              isOpen={activeModal === "login"}
              onClose={closeActiveModal}
              onLogin={handleLogin}
              onRegisterClick={handleRegisterClick}
              isLoading={isLoading}
            />
          )}

          {activeModal === "edit-profile" && (
            <EditProfileModal
              isOpen={activeModal === "edit-profile"}
              onClose={closeActiveModal}
              onUpdateProfile={handleUpdateProfile}
              isLoading={isLoading}
            />
          )}
        </div>
      </CurrentUserContext.Provider>
    </CurrentTemperatureUnitContext.Provider>
  );
}

export default App;
