'use client';
import Link from 'next/link';
import { useContext, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

import logoImg from '@/src/app/assets/logo.png';
import UserContext from '../../contexts/user/UserContext';

export const Navbar = () => {
  const { language, setLanguage, getTextByKey } = useContext(UserContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      className="flex flex-col md:flex-row justify-between items-center py-4 px-5 md:px-14 lg:px-24 gap-4 relative"
      style={{
        background: 'linear-gradient(90deg, #4b7b7d 0%, #698cbf 100%)',
      }}
    >
      <div className="flex items-center justify-between w-full md:w-auto">
        <Link href="/">
          <img
            src={logoImg.src}
            alt="Sole Logo"
            width={48}
            height={48}
            className="rounded-full shadow-lg transition-transform duration-300 ease-in-out cursor-pointer hover:scale-110"
          />
        </Link>
        <span className="text-extra font-inter font-extrabold text-2xl">
          Sole
        </span>

        <button
          className="md:hidden text-bg"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      <div
        className={`absolute md:static top-full left-0 w-full md:w-auto bg-gradient-to-r from-[#4b7b7d] to-[#698cbf] md:bg-none flex-col md:flex-row items-center gap-4 sm:gap-8 py-4 md:py-0 transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'flex' : 'hidden md:flex'
        }`}
      >
        <div className="flex flex-col md:flex-row gap-4 sm:gap-6 text-bg font-semibold font-inter">
          <Link
            href="/"
            className="hover:text-extra transition-colors md:bg-transparent md:p-0 md:min-w-0 md:text-bg bg-bg p-4 min-w-[80vw] text-text text-[18px] font-inter font-bold rounded-[9px]"
            onClick={() => setIsMenuOpen(false)}
          >
            {getTextByKey('homeNavbar')}
          </Link>
          <Link
            href="/uv"
            className="hover:text-extra transition-colors md:bg-transparent md:p-0 md:min-w-0 md:text-bg bg-bg p-4 min-w-[80vw] text-text text-[18px] font-inter font-bold rounded-[9px]"
            onClick={() => setIsMenuOpen(false)}
          >
            {getTextByKey('uvNavbar')}
          </Link>
        </div>

        <button
          onClick={() => {
            setLanguage((prevLang) => (prevLang === 'ptbr' ? 'en' : 'ptbr'));
            setIsMenuOpen(false);
          }}
          className="bg-extra p-2 px-4 rounded-2xl text-bg text-sm font-inter font-bold hover:opacity-80 transition-all md:scale-100 scale-125"
        >
          {language?.toUpperCase()}
        </button>
      </div>
    </nav>
  );
};
