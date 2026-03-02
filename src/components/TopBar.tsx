import { useTranslation } from "react-i18next";
import { useAppStore } from "@/stores/useAppStore";
import { Info, Sun, Moon, Languages } from "lucide-react";
import { useState } from "react";
import { AboutDialog } from "./AboutDialog";

export function TopBar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useAppStore();
  const [aboutOpen, setAboutOpen] = useState(false);

  const toggleLanguage = () => {
    const next = i18n.language === "zh-CN" ? "en-US" : "zh-CN";
    i18n.changeLanguage(next);
  };

  return (
    <>
      <header className="flex items-center justify-between px-5 py-3 bg-card border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </div>
          <h1 className="text-base font-semibold text-foreground tracking-tight">
            {t("appTitle")}
          </h1>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <Languages size={14} />
            {i18n.language === "zh-CN" ? "EN" : "中文"}
          </button>

          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button
            onClick={() => setAboutOpen(true)}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <Info size={16} />
          </button>
        </div>
      </header>

      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </>
  );
}
