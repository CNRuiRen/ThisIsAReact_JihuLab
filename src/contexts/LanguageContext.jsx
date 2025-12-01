import React, { createContext, useState, useContext, useEffect } from 'react';
import { LANGUAGES, DEFAULT_LANGUAGE, LANGUAGE_KEY } from '../locales/constants';
import { zhCN } from '../locales/zh-CN';
import { enUS } from '../locales/en-US';

// 创建语言上下文


// 语言包映射
const languagePacks = {
  [LANGUAGES.ZH_CN]: zhCN,
  [LANGUAGES.EN_US]: enUS,
};

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
  const [t, setT] = useState(languagePacks[DEFAULT_LANGUAGE]);

  // 从 localStorage 初始化语言设置
  useEffect(() => {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
    if (savedLanguage && languagePacks[savedLanguage]) {
      setLanguage(savedLanguage);
      setT(languagePacks[savedLanguage]);
    }
  }, []);

  // 切换语言
  const changeLanguage = (newLanguage) => {
    if (languagePacks[newLanguage]) {
      setLanguage(newLanguage);
      setT(languagePacks[newLanguage]);
      localStorage.setItem(LANGUAGE_KEY, newLanguage);
    }
  };

  // 翻译函数，支持嵌套路径和参数替换
  const translate = (key, params = {}) => {
    const keys = key.split('.');
    let value = t;
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        console.warn(`Translation key not found: ${key}`);
        return key; // 返回键名作为后备
      }
    }

    // 处理参数替换
    if (typeof value === 'string' && params) {
      return Object.keys(params).reduce((str, paramKey) => {
        return str.replace(`{${paramKey}}`, params[paramKey]);
      }, value);
    }

    return value;
  };

  const value = {
    language,
    t: translate,
    changeLanguage,
    languages: LANGUAGES,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};