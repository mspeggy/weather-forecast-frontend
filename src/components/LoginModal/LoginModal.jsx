import ModalWithForm from '../ModalWithForm/ModalWithForm';
import './LoginModal.css';

function LoginModal({ isOpen, onClose }) {
  return (
    <ModalWithForm
      title="Sign in"
      isOpen={isOpen}
      onClose={onClose}
    >
      <form className="login-form">
        <label className="login-form__label">
          Email
          <input
            type="email"
            className="login-form__input"
            placeholder="Enter email"
            required
          />
        </label>

        <label className="login-form__label">
          Password
          <input
            type="password"
            className="login-form__input"
            placeholder="Enter password"
            required
          />
        </label>

        <button type="submit" className="login-form__submit">
          Sign in
        </button>
      </form>
    </ModalWithForm>
  );
}

export default LoginModal;