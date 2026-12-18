import { useForm } from "../../hooks/useForm";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const RegisterModal = ({
  isOpen,
  onClose,
  onRegister,
  onLoginClick,
  isLoading,
}) => {
  const defaultValues = {
    name: "",
    avatar: "",
    email: "",
    password: "",
  };

  const { values, handleChange, handleReset } = useForm(defaultValues);

  const isValid =
    values.name.trim() !== "" &&
    values.avatar.trim() !== "" &&
    values.email.trim() !== "" &&
    values.password.trim() !== "";

  const handleSubmit = (evt) => {
    evt.preventDefault();
    onRegister(values, handleReset);
  };

  return (
    <ModalWithForm
      title="Sign up"
      name="register"
      buttonText={isLoading ? "Signing up..." : "Sign up"}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      secondaryText="Log In"
      onSecondaryClick={onLoginClick}
      isValid={isValid}
      isLoading={isLoading}
    >
      <label className="modal__label">
        Email*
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
        Password*
        <input
          className="modal__input"
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          required
        />
      </label>

      <label className="modal__label">
        Name*
        <input
          className="modal__input"
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
          required
        />
      </label>

      <label className="modal__label">
        Avatar*
        <input
          className="modal__input"
          type="url"
          name="avatar"
          value={values.avatar}
          onChange={handleChange}
          required
        />
      </label>
    </ModalWithForm>
  );
};

export default RegisterModal;
