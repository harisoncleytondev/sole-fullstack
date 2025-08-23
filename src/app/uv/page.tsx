'use client';
import { useEffect, useRef, useState, KeyboardEvent, useContext } from 'react';
import { FaMapMarkerAlt, FaRegSun, FaRegMoon } from 'react-icons/fa';
import { MdOutlineThermostat } from 'react-icons/md';
import { FiMessageCircle, FiSun, FiSend } from 'react-icons/fi';
import UserContext from '../contexts/user/UserContext';

interface Message {
  content: string;
  isBot: boolean;
  date: Date;
}

interface Risk {
  uv?: number | null;
  status: string;
  recommend?: string;
  fps: string;
}

export default function Uv() {
  const { getTextByKey, language } = useContext(UserContext);

  const [celsius, setCelsius] = useState<string>(getTextByKey('loading'));
  const [sensation, setSensation] = useState<string>(getTextByKey('loading'));
  const [description, setDescription] = useState<string>(
    getTextByKey('loading')
  );
  const [location, setLocation] = useState<string>(getTextByKey('loading'));
  const [risk, setRisk] = useState<Risk>({
    status: getTextByKey('loading'),
    fps: getTextByKey('loading'),
  });
  const [lat, setLat] = useState<number | null>(null);
  const [long, setLong] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isBotTyping, setIsBotTyping] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [idea, setIdea] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);

  const ideas = {
    ptbr: [
      'Use protetor solar sempre.',
      'Proteja-se do sol.',
      'Sua pele agradece.',
      'Evite queimaduras.',
      'Sol forte? Se cuide.',
      'Cuidado com a pele.',
      'Previna envelhecimento precoce.',
      'Saúde vem primeiro.',
    ],
    en: [
      'Always use sunscreen.',
      'Protect yourself from the sun.',
      'Your skin will thank you.',
      'Avoid sunburns.',
      'Strong sun? Take care.',
      'Take care of your skin.',
      'Prevent premature aging.',
      'Health comes first.',
    ],
  };

  useEffect(() => {
    const lang = language || 'ptbr';
    const list = ideas[lang];
    const randomIdea = list[Math.floor(Math.random() * list.length)];
    setIdea(randomIdea);
  }, [language]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isBotTyping) return;

    const userMessage: Message = {
      content: inputMessage.trim(),
      isBot: false,
      date: new Date(),
    };

    if (inputRef.current) inputRef.current.value = '';
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsBotTyping(true);
    const info = {
      temperature: celsius,
      feels_like: sensation,
      description: description,
      location: location,
      risk_status: risk.status,
      fps: risk.fps,
      coordinates: {
        lat: lat,
        long: long,
      },
    };

    try {
      const response = await fetch('/api/ask-bot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: userMessage.content,
          info: info,
          history: messages,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const botMessage = {
          content: data.content,
          isBot: true,
          date: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      }
    } catch (error) {
      console.error('Erro ao chamar a API:', error);
      const errorMessage: Message = {
        content: 'Ops! Algo deu errado. Tente novamente mais tarde.',
        isBot: true,
        date: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsBotTyping(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  useEffect(() => {
    setMessages([]);
    const messagesContent = {
      ptbr: 'Olá! sou um assistente do tempo! Posso te ajudar com informações sobre o clima, previsões e dicas para como você deve se cuidar no sol.',
      en: 'Hello! I am a weather assistant! I can help you with information about the weather, forecasts, and tips on how to take care of yourself in the sun.',
    };

    const firstMessage: Message = {
      content: messagesContent[language || 'ptbr'] || messagesContent.ptbr,
      isBot: true,
      date: new Date(),
    };

    setMessages([firstMessage]);
  }, [language]);

  useEffect(() => {
    async function fetchLocation() {
      setLoading(true);
      try {
        const res = await fetch('https://ipwhois.app/json/');
        if (!res.ok) throw new Error('Erro na API de IP');
        const data = await res.json();

        setLat(Number(data.latitude));
        setLong(Number(data.longitude));
      } catch (err) {
        console.error('Erro ao obter localização por IP:', err);
        alert(getTextByKey('error'));
      }
    }

    fetchLocation();
  }, []);

  useEffect(() => {
    if (lat == null || long == null) return;

    async function getUvStatus(lat: number, lon: number): Promise<Risk> {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=uv_index`
        );
        const data = await res.json();

        const uv = data?.current?.uv_index ?? null;

        if (uv === null) {
          return {
            uv: null,
            status: getTextByKey('undefined'),
            fps: getTextByKey('loading'),
          };
        }

        let status = '';
        let recommend = '';
        let fps = '';

        if (uv <= 2) {
          status = getTextByKey('status15');
          recommend = getTextByKey('fps15');
          fps = '15';
        } else if (uv <= 5) {
          status = getTextByKey('status30');
          recommend = getTextByKey('fps30');
          fps = '30';
        } else if (uv <= 7) {
          status = getTextByKey('status50');
          recommend = getTextByKey('fps50');
          fps = '50+';
        } else if (uv <= 10) {
          status = getTextByKey('statusDanger');
          recommend = getTextByKey('fpsDanger');
          fps = '50+';
        } else {
          status = getTextByKey('statusExtreme');
          recommend = getTextByKey('fpsExtreme');
          fps = '50+';
        }
        setLoading(false);
        return { uv, status, recommend, fps };
      } catch (error) {
        console.error('Erro ao buscar índice UV:', error);
        return { uv: null, status: 'Erro', fps: getTextByKey('loading') };
      }
    }

    async function getClimate(lat: number, lon: number) {
      try {
        const res = await fetch(
          `https://wttr.in/${lat},${lon}?format=j1&lang=pt`
        );
        const data = await res.json();

        return {
          description:
            language === 'ptbr'
              ? data.weather[0].hourly[0].lang_pt[0].value
              : data.weather[0].hourly[0].weatherDesc[0].value,
          feelsLike: data.current_condition[0].FeelsLikeC,
          temperature: data.current_condition[0].temp_C,
        };
      } catch (err) {
        console.log(err);
        return null;
      }
    }

    async function getCityState(lat: number, lon: number) {
      const latStr = String(lat).trim();
      const lonStr = String(lon).trim();

      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latStr}&lon=${lonStr}`
      );
      const data = await res.json();
      const address = data.address || {};
      const city = address.city || address.town || address.village || '';
      const state = address.state || '';

      return city && state
        ? `${city} | ${state}`
        : city || state || getTextByKey('nolocate');
    }

    async function fetchData() {
      if (lat == null || long == null) return;

      try {
        const cityState = await getCityState(lat, long);
        setLocation(cityState);

        const clima = await getClimate(lat, long);
        if (clima) {
          setCelsius(`${clima.temperature} °C`);
          setSensation(`${clima.feelsLike} °C`);
          setDescription(clima.description);
        }

        const uvStatus = await getUvStatus(lat, long);
        setRisk(uvStatus);
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
      }
    }

    fetchData();
  }, [lat, long, language]);

  return (
    <div className="bg-bg w-full min-h-screen flex flex-col gap-4 justify-center items-center p-4">
      {loading ? (
        <>
          <h2 className="text-text font-inter font-extrabold text-4xl text-center">
            {getTextByKey('uvTitle')}
          </h2>
          <div className="flex bg-bg shadow-2xl p-6 rounded-2xl flex-col items-center justify-center gap-2 text-center h-full">
            <div className="loader"></div>
            <span className="text-extra font-inter font-bold">
              {getTextByKey('loading')}
            </span>
            <span className="text-text font-inter font-bold italic">
              {idea}
            </span>
          </div>
        </>
      ) : (
        <>
          <div className="bg-bg w-full max-w-3xl p-6 shadow-2xl rounded-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="flex gap-2 items-center">
                <FaMapMarkerAlt className="text-extra" />
                <p className="text-text font-inter font-semibold">{location}</p>
              </span>

              <FaRegSun size={42} className="text-text" />
            </div>

            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
              <section className="p-1.5 flex-1 min-w-[150px]">
                <h2 className="text-extra text-3xl font-inter font-bold">
                  {celsius}
                </h2>
                <span className="text-text">{description}</span>
              </section>

              <section className="flex flex-col items-end flex-1 min-w-[150px]">
                <span className="flex items-center justify-center text-text break-words text-right">
                  <MdOutlineThermostat className="mr-1" />{' '}
                  {getTextByKey('sensation')}
                </span>
                <span className="text-text font-inter font-bold">
                  {sensation}
                </span>
              </section>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-4 p-2">
              <div className="flex flex-col justify-center items-center py-4 px-6 bg-extra flex-1 min-w-[150px] rounded-2xl">
                <h6 className="font-inter font-bold text-center mb-1">
                  {getTextByKey('uvIndex')}
                </h6>
                <span
                  className={`${
                    risk.uv == null
                      ? 'bg-gray-400'
                      : risk.uv <= 2
                      ? 'bg-green-700'
                      : risk.uv <= 7
                      ? 'bg-yellow-700'
                      : risk.uv <= 10
                      ? 'bg-red-600'
                      : 'bg-red-800'
                  } px-2 py-1 rounded text-bg text-sm font-inter font-semibold`}
                >
                  {risk.status}
                </span>
              </div>

              <div className="flex flex-col justify-center items-center py-4 px-6 bg-extra flex-1 min-w-[150px] rounded-2xl">
                <h6 className="font-inter font-bold break-words text-center mb-1">
                  {getTextByKey('recommend')}
                </h6>
                <span
                  className={`${
                    risk.uv == null
                      ? 'bg-gray-400'
                      : risk.uv <= 2
                      ? 'bg-green-700'
                      : risk.uv <= 7
                      ? 'bg-yellow-700'
                      : risk.uv <= 10
                      ? 'bg-red-600'
                      : 'bg-red-800'
                  } px-2 py-1 rounded text-bg text-sm font-inter font-semibold`}
                >
                  FPS {risk.fps}
                </span>
              </div>
            </div>

            <p className="p-2 text-text font-semibold font-inter max-w-full break-words">
              {risk.recommend}
            </p>
          </div>

          <div className="bg-bg w-full max-w-3xl pb-4 shadow-2xl rounded-2xl mt-6">
            <div className="bg-extra rounded-t-2xl w-full p-4 flex justify-between items-center">
              <h2 className="flex gap-2 items-center font-inter font-semibold text-white">
                <FiMessageCircle /> {getTextByKey('ia')}
              </h2>
              <FiSun className="text-white" />
            </div>

            <section className="min-w-full">
              <section className="p-3 my-2 w-full max-h-40 overflow-auto">
                {isBotTyping ? (
                  <p className="text-center text-text italic">
                    {getTextByKey('thinking')}
                  </p>
                ) : messages.length === 0 ? (
                  <p className="text-center text-text/70 italic">
                    {getTextByKey('nomsg')}
                  </p>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.date.toISOString()}
                      className={`flex mb-2 max-w-full md:max-w-[100%] ${
                        msg.isBot ? 'justify-start' : 'justify-end'
                      }`}
                    >
                      <div
                        className={`p-3 rounded-2xl text-bg shadow-md break-words whitespace-pre-wrap ${
                          msg.isBot
                            ? 'bg-text rounded-bl-none'
                            : 'bg-text rounded-br-none'
                        }`}
                      >
                        <div className="font-semibold mb-1">
                          {msg.isBot ? 'Bot' : getTextByKey('you')}
                        </div>
                        <div>{msg.content}</div>
                        <div className="text-xs text-gray-500 mt-1 text-right">
                          {msg.date.toLocaleTimeString()}
                        </div>
                      </div>
                      <div ref={lastMessageRef} />
                    </div>
                  ))
                )}
              </section>

              <div className="w-full min-h-[40px] bg-bg shadow-2xl flex items-center px-4 pt-2 rounded-b-2xl">
                <input
                  type="text"
                  ref={inputRef}
                  className="flex-grow min-h-full outline-none px-2 text-text placeholder:text-text"
                  placeholder={getTextByKey('askHere')}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isBotTyping}
                />
                <button onClick={handleSendMessage}>
                  <FiSend className="ml-2 text-text cursor-pointer" size={24} />
                </button>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
