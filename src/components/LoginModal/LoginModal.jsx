import { useState } from "react";
import { useForm } from "../../hooks/useForm";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const LoginModal = ({
  isOpen,
  onClose,
  onLogin,
  onRegisterClick,
  isLoading,
}) => {
  const defaultValues = {
    email: "",
    password: "",
  };

  const { values, handleChange, handleReset } = useForm(defaultValues);
  const isValid = values.email.trim() !== "" && values.password.trim() !== "";
  const [error, setError] = useState("");

  const handleSubmit = (evt) => {
    evt.preventDefault();
    setError("");

    onLogin(values)
      .then(() => {
        handleReset();
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Email or password incorrect");
      });
  };

  return (
    <ModalWithForm
      title="Log in"
      name="login"
      buttonText={isLoading ? "Logging in..." : "Log in"}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      secondaryText="Sign Up"
      onSecondaryClick={onRegisterClick}
      isValid={isValid}
      isLoading={isLoading}
    >
      <label className="modal__label">
        Email
        <input
          className="modal__input"
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          required
        />
      </label>

      <label className="modal__label">
        Password
        <input
          className="modal__input"
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          required
        />
      </label>

      {error && <p className="modal__error">{error}</p>}
    </ModalWithForm>
  );
};

export default LoginModal;
