'use client';
import { motion } from 'framer-motion';
import bannerImg from '@/src/app/assets/banner.jpg';
import banner2Img from '@/src/app/assets/banner2.jpg';
import logoImg from '@/src/app/assets/logo.png';
import { FaCloudSun, FaRobot } from 'react-icons/fa';
import { Accordion } from './components/accordion';
import { MdShield } from 'react-icons/md';
import Link from 'next/link';
import { useContext } from 'react';
import UserContext from './contexts/user/UserContext';

export default function Home() {
  const { getTextByKey } = useContext(UserContext);

  return (
    <>
      <motion.div
        className="flex flex-col lg:flex-row justify-between items-center p-5 md:p-10 px-5 md:px-15 gap-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col w-full lg:w-[30rem] gap-6 md:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-inter font-bold text-text mb-2">
              {getTextByKey('title')} <br />
              <span className="text-extra">{getTextByKey('titleEnd')}</span>
            </h1>
            <p className="w-full text-sm md:text-base text-text">{getTextByKey('titleDescription')}</p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center sm:justify-start gap-4 items-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-text shadow-2xl rounded-2xl p-3 flex flex-col gap-1 justify-center items-center text-bg font-bold font-inter hover:scale-105 hover:cursor-pointer hover:bg-extra transition-all ease-in duration-150 w-32">
              <FaRobot size={22} />
              <span>{getTextByKey('chatIa')}</span>
            </div>

            <div className="bg-text shadow-2xl rounded-2xl p-3 flex flex-col gap-1 justify-center items-center text-bg font-bold font-inter hover:scale-105 hover:cursor-pointer hover:bg-extra transition-all ease-in duration-150 w-32">
              <MdShield size={22} />
              <span>{getTextByKey('shieldUv')}</span>
            </div>

            <div className="bg-text shadow-2xl rounded-2xl p-3 flex flex-col gap-1 justify-center items-center text-bg font-bold font-inter hover:scale-105 hover:cursor-pointer hover:bg-extra transition-all ease-in duration-150 w-32">
              <FaCloudSun size={22} />
              <span>{getTextByKey('climate')}</span>
            </div>
          </motion.div>
        </div>

        <motion.img
          className="w-full h-auto max-h-96 object-cover rounded-2xl shadow-2xl lg:mt-15 lg:w-[45%]"
          src={bannerImg.src}
          alt="Passar protetor solar"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        />
      </motion.div>

      <motion.div
        className="flex flex-col sm:flex-row gap-4 px-5 md:px-14 items-center justify-center sm:justify-start mt-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Link href="/uv">
          <button className="bg-extra p-2.5 px-10 sm:px-20 cursor-pointer rounded-2xl text-bg text-[16px] font-inter font-bold hover:opacity-80 transition-all ease-in duration-100">
            {getTextByKey('buttonStart')}
          </button>
        </Link>
        <a
          href="#session-sole"
          className="border border-text text-text p-2.5 px-10 cursor-pointer rounded-2xl text-[14px] font-inter font-bold hover:opacity-80 transition-all ease-in duration-100"
        >
          {getTextByKey('buttonMore')}
        </a>
      </motion.div>

      <motion.div
        className="p-5 md:p-10 px-5 md:px-15 mt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8">
          <motion.img
            className="w-full h-auto max-h-96 object-cover rounded-2xl shadow-2xl lg:w-[45%]"
            src={banner2Img.src}
            alt="Pessoa com câncer de pele"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
          <motion.div
            className="flex flex-col items-center lg:items-end text-center lg:text-right"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl text-text font-inter font-bold mb-4">{getTextByKey('titleTwo')}</h2>
            <p className="max-w-full lg:max-w-[30rem] text-justify text-sm md:text-base text-text">{getTextByKey('titleTwoDescription')}</p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        id="session-sole"
        className="w-full min-h-[60vh] py-16 px-6 md:px-16 lg:px-24 flex items-center justify-center"
        style={{
          background: 'linear-gradient(90deg, #4b7b7d 0%, #698cbf 100%)',
        }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-8">
          <motion.div
            className="flex-1 max-w-lg mt-10 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl text-extra font-inter font-bold leading-tight mb-4">Sole</h2>
            <p className="text-bg text-lg leading-relaxed">{getTextByKey('titleThreeDescription')}</p>
          </motion.div>

          <motion.div
            className="flex-shrink-0 flex items-center justify-center order-first lg:order-none"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              className="w-full max-w-[250px] sm:max-w-[300px] h-auto lg:h-[350px] object-contain rounded-full transition-transform duration-300 ease-in-out cursor-pointer hover:scale-105 hover:shadow-2xl hover:bg-extra"
              src={logoImg.src}
              alt="Sole"
            />
          </motion.div>

          <motion.div
            className="flex-1 max-w-lg mt-10 text-center lg:text-left"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl md:text-3xl text-extra font-bold font-inter mb-6">Dúvidas frequentes</h3>
            <div className="flex flex-col gap-4">
              <Accordion title={getTextByKey('accordionOneTitle')}>{getTextByKey('accordionOne')}</Accordion>
              <Accordion title={getTextByKey('accordionTwoTitle')}>{getTextByKey('accordionTwo')}</Accordion>
              <Accordion title={getTextByKey('accordionThreeTitle')}>{getTextByKey('accordionThree')}</Accordion>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.footer
        className="min-w-full p-4 text-center text-bg font-inter font-semibold"
        style={{
          background: 'linear-gradient(90deg, #4b7b7d 0%, #698cbf 100%)',
        }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        &copy; {new Date().getFullYear()}{' '}
        <span className="text-extra">Sole</span>. {getTextByKey('footer')}.
      </motion.footer>
    </>
  );
}
