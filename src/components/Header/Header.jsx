import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../Navigation/Navigation';
import LoginModal from '../LoginModal/LoginModal';
import RegisterModal from '../RegisterModal/RegisterModal';
import './Header.css';

function Header() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  function openLoginModal() {
    setIsLoginModalOpen(true);
  }

  function closeLoginModal() {
    setIsLoginModalOpen(false);
  }

  function openRegisterModal() {
    setIsRegisterModalOpen(true);
  }

  function closeRegisterModal() {
    setIsRegisterModalOpen(false);
  }

  return (
    <header className="header">
      <Link to="/" className="header__logo">
        WeatherApp
      </Link>

      <Navigation />

      <div className="header__auth">
        {/* <button
          type="button"
          className="header__button"
          onClick={openLoginModal}
        >
          Sign in
        </button> */}

        {/* <button
          type="button"
          className="header__button header__button_type_register"
          onClick={openRegisterModal}
        >
          Sign up
        </button> */}
      </div>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={closeLoginModal}
      />

      <RegisterModal
        isOpen={isRegisterModalOpen}
        onClose={closeRegisterModal}
      />
    </header>
  );
}

export default Header;