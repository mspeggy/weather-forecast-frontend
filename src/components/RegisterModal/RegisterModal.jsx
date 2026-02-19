import ModalWithForm from '../ModalWithForm/ModalWithForm';
import './RegisterModal.css';

function RegisterModal({ isOpen, onClose }) {
  return (
    <ModalWithForm
      title="Sign up"
      isOpen={isOpen}
      onClose={onClose}
    >
      <form className="register-form">
        <label className="register-form__label">
          Email
          <input
            type="email"
            className="register-form__input"
            placeholder="Enter email"
            required
          />
        </label>

        <label className="register-form__label">
          Password
          <input
            type="password"
            className="register-form__input"
            placeholder="Create password"
            required
          />
        </label>

        <label className="register-form__label">
          Username
          <input
            type="text"
            className="register-form__input"
            placeholder="Choose username"
            required
          />
        </label>

        <button type="submit" className="register-form__submit">
          Sign up
        </button>
      </form>
    </ModalWithForm>
  );
}

export default RegisterModal;