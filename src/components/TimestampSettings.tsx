import { useTranslation } from "react-i18next";
import { useAppStore } from "@/stores/useAppStore";

export function TimestampSettings() {
  const { t } = useTranslation();
  const { options, setOption } = useAppStore();

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
        {t("timestampSettings")}
      </h3>

      <label className="flex items-center gap-2.5 cursor-pointer mb-4">
        <input
          type="checkbox"
          checked={options.enable_time_change}
          onChange={(e) => setOption("enable_time_change", e.target.checked)}
          className="w-4 h-4 rounded border-border text-primary accent-primary"
        />
        <span className="text-sm text-foreground">{t("enableTimestamp")}</span>
      </label>

      {options.enable_time_change && (
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">{t("creationTime")}</label>
            <input
              type="datetime-local"
              value={options.creation_time || ""}
              onChange={(e) => setOption("creation_time", e.target.value || null)}
              className="w-full px-3 py-1.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">{t("modificationTime")}</label>
            <input
              type="datetime-local"
              value={options.modification_time || ""}
              onChange={(e) => setOption("modification_time", e.target.value || null)}
              className="w-full px-3 py-1.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">{t("accessTime")}</label>
            <input
              type="datetime-local"
              value={options.access_time || ""}
              onChange={(e) => setOption("access_time", e.target.value || null)}
              className="w-full px-3 py-1.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
            />
          </div>
        </div>
      )}
    </div>
  );
}
