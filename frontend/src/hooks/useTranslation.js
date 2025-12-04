import { useLanguage } from '../contexts/LanguageContext';

export const useTranslation = () => {
  const { t, language, changeLanguage, languages } = useLanguage();
  
  return {
    t,
    language,
    changeLanguage,
    languages,
    // 快捷方法
    isChinese: language === languages.ZH_CN,
    isEnglish: language === languages.EN_US,
  };
};