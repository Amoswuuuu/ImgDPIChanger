import { useTranslation } from "react-i18next";
import { useAppStore } from "@/stores/useAppStore";
import { cn } from "@/lib/utils";

const DPI_PRESETS = [72, 96, 150, 300, 600];

export function DpiSettings() {
  const { t } = useTranslation();
  const { options, setOption } = useAppStore();

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
        {t("dpiSettings")}
      </h3>

      <label className="flex items-center gap-2.5 cursor-pointer mb-4">
        <input
          type="checkbox"
          checked={options.enable_dpi_change}
          onChange={(e) => setOption("enable_dpi_change", e.target.checked)}
          className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20 accent-primary"
        />
        <span className="text-sm text-foreground">{t("enableDpi")}</span>
      </label>

      {options.enable_dpi_change && (
        <div>
          <label className="text-xs text-muted-foreground mb-2 block">
            {t("targetDpi")}
          </label>
          <div className="flex gap-1.5 mb-2">
            {DPI_PRESETS.map((dpi) => (
              <button
                key={dpi}
                onClick={() => setOption("target_dpi", dpi)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-medium transition-colors",
                  options.target_dpi === dpi
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {dpi}
              </button>
            ))}
          </div>
          <input
            type="number"
            value={options.target_dpi}
            onChange={(e) => setOption("target_dpi", Number(e.target.value) || 72)}
            min={1}
            max={9999}
            className="w-full px-3 py-1.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 tabular-nums"
          />
        </div>
      )}
    </div>
  );
}
