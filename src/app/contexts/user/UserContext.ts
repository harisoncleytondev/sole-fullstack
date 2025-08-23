import { createContext } from "react";
import translations from '../../locales/translations';

type Languages = keyof typeof translations;
type TranslationKeys = keyof (typeof translations)[Languages];

interface UserContextType {
  language: Languages | undefined;
  setLanguage: React.Dispatch<React.SetStateAction<Languages | undefined>>;
  getTextByKey: (key: TranslationKeys) => string;
}

const defaultUserContextValue: UserContextType = {
  language: 'ptbr', 
  setLanguage: () => {},
  getTextByKey: () => "",
};

const UserContext = createContext<UserContextType>(defaultUserContextValue);

export default UserContext;