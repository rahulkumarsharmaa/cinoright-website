import React, { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { getConfig, getMediaUrl } from "./api";
import type { ConfigData } from "./api";

export interface ConfigContextType {
  config: ConfigData | null;
  loading: boolean;
  error: Error | null;
  getMediaUrl: (path?: string) => string;
}

const ConfigContext = createContext<ConfigContextType | null>(null);

export interface ConfigProviderProps {
  children: ReactNode;
}

/**
 * Context provider that fetches global website configuration from backend.
 * Provides configuration parameters (logo, title, contact details) and keeps SEO details
 * like page title and favicon up to date dynamically.
 */
export const ConfigProvider = ({ children }: ConfigProviderProps) => {
  const [config, setConfig] = useState<ConfigData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        setLoading(true);
        const data = await getConfig();
        if (data) {
          setConfig(data);

          // Update Document Title dynamically
          if (data.title) {
            document.title = data.title;
          }

          // Update Favicon dynamically
          if (data.faviconUrl) {
            const absoluteFaviconUrl = getMediaUrl(data.faviconUrl);
            let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement | null;
            if (!link) {
              link = document.createElement("link");
              link.rel = "icon";
              document.getElementsByTagName("head")[0].appendChild(link);
            }
            link.href = absoluteFaviconUrl;
          }
        }
      } catch (err: any) {
        console.error("Failed to load website configuration:", err);
        setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, []);

  return React.createElement(
    ConfigContext.Provider,
    { value: { config, loading, error, getMediaUrl } },
    children
  );
};

/**
 * Reusable custom hook for components to access dynamic portal configurations.
 */
export const useConfig = (): ConfigContextType => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error("useConfig must be used within a ConfigProvider");
  }
  return context;
};

export default ConfigContext;
