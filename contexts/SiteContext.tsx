import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { SiteConfig, defaultConfig } from '../config/siteConfig';

interface SiteContextType {
  config: SiteConfig;
  setConfig: (config: SiteConfig) => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [config, setConfigState] = useState<SiteConfig>(defaultConfig);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedConfig = localStorage.getItem('siteConfig');
      if (storedConfig) {
        setConfigState(JSON.parse(storedConfig));
      }
    } catch (error) {
      console.error("Failed to load site config from localStorage", error);
      setConfigState(defaultConfig);
    }
    setIsLoaded(true);
  }, []);

  const setConfig = (newConfig: SiteConfig) => {
    try {
      setConfigState(newConfig);
      localStorage.setItem('siteConfig', JSON.stringify(newConfig));
    } catch (error) {
      console.error("Failed to save site config to localStorage", error);
    }
  };

  if (!isLoaded) {
    return null; // Or a loading spinner for the whole app
  }

  return (
    <SiteContext.Provider value={{ config, setConfig }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSiteConfig = () => {
  const context = useContext(SiteContext);
  if (context === undefined) {
    throw new Error('useSiteConfig must be used within a SiteProvider');
  }
  return context;
};
