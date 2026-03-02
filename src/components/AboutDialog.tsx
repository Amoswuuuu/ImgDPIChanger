import { useTranslation } from "react-i18next";

interface AboutDialogProps {
  open: boolean;
  onClose: () => void;
}

export function AboutDialog({ open, onClose }: AboutDialogProps) {
  const { t } = useTranslation();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-card rounded-2xl shadow-2xl p-8 w-[360px] text-center animate-in fade-in zoom-in-95 duration-200">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        </div>

        <h2 className="text-lg font-semibold text-foreground mb-1">
          ImgDPIChanger
        </h2>
        <p className="text-sm text-muted-foreground mb-4">{t("version")}</p>
        <p className="text-sm text-muted-foreground mb-6">{t("description")}</p>

        <div className="space-y-1 mb-6">
          <p className="text-xs text-muted-foreground/70">{t("copyright")}</p>
          <p className="text-xs text-muted-foreground/70">{t("contact")}</p>
        </div>

        <button
          onClick={onClose}
          className="px-6 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          OK
        </button>
      </div>
    </div>
  );
}
