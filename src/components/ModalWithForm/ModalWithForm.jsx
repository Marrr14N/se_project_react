import "./ModalWithForm.css";
import closeIcon from "../../assets/close.svg";
import { useModalClose } from "../../hooks/useModalClose";

const ModalWithForm = ({
  title,
  name,
  buttonText = "Save",
  onClose,
  children,
  isOpen,
  onSubmit,
  secondaryText,
  onSecondaryClick,
  isValid = true,
  isLoading = false,
}) => {
  useModalClose(isOpen, onClose);
  return (
    <div className={`modal modal_type_${name} ${isOpen ? "modal_opened" : ""}`}>
      <div className={`modal__content modal__content_type_${name}`}>
        <button onClick={onClose} type="button" className="modal__close">
          <img src={closeIcon} alt="Close" className="modal__close-icon" />
        </button>

        <h3 className="modal__title">{title}</h3>

        <form className="modal__form" name={name} onSubmit={onSubmit}>
          {children}

          <div className="modal__actions">
            <button
              type="submit"
              className="modal__submit"
              disabled={!isValid || isLoading}
            >
              {buttonText}
            </button>

            {secondaryText && (
              <div className="modal__secondary">
                <span className="modal__secondary-text">or</span>

                <button
                  type="button"
                  className="modal__secondary-button"
                  onClick={onSecondaryClick}
                >
                  {secondaryText}
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalWithForm;
