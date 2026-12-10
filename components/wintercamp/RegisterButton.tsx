import React from 'react';
import { Arrow } from './icons';

interface RegisterButtonProps {
  onClick: () => void;
  className: string;
  arrowClassName?: string;
}

const RegisterButton: React.FC<RegisterButtonProps> = ({ onClick, className, arrowClassName = 'w-[19px] h-[14px]' }) => (
  <a
    href="#register"
    onClick={(e) => {
      e.preventDefault();
      onClick();
    }}
    className={`inline-flex items-center rounded-full font-semibold transition ${className}`}
  >
    Register Now
    <Arrow className={arrowClassName} />
  </a>
);

export default RegisterButton;
