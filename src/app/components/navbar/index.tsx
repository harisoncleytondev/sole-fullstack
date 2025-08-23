'use client';
import Link from 'next/link';
import { useContext } from 'react';

import logoImg from '@/src/app/assets/logo.png';
import UserContext from '../../contexts/user/UserContext';

export const Navbar = () => {
  const { language, setLanguage, getTextByKey } = useContext(UserContext);

  return (
    <nav
      className="flex flex-col md:flex-row justify-between items-center py-4 px-5 md:px-14 lg:px-24 gap-4"
      style={{
        background: 'linear-gradient(90deg, #4b7b7d 0%, #698cbf 100%)',
      }}
    >
      <div className="flex items-center gap-4">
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
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
        <div className="flex gap-4 sm:gap-6 text-bg font-semibold font-inter">
          <Link href="/" className="hover:text-extra transition-colors">
            {getTextByKey("homeNavbar")}
          </Link>
          <Link href="/uv" className="hover:text-extra transition-colors">
            {getTextByKey("uvNavbar")}
          </Link>
        </div>

        <button
          onClick={() => setLanguage(prevLang => prevLang === 'ptbr' ? 'en' : 'ptbr')}
          className="bg-extra p-2 px-4 rounded-2xl text-bg text-sm font-inter font-bold hover:opacity-80 transition-all"
        >
          {language?.toUpperCase()}
        </button>
      </div>
    </nav>
  );
};