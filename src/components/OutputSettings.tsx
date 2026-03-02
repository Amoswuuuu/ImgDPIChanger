import { useTranslation } from "react-i18next";
import { useAppStore } from "@/stores/useAppStore";
import { open } from "@tauri-apps/plugin-dialog";
import { FolderOpen } from "lucide-react";

export function OutputSettings() {
  const { t } = useTranslation();
  const { options, setOption } = useAppStore();

  const handleBrowse = async () => {
    const selected = await open({ directory: true, multiple: false });
    if (selected) {
      setOption("output_folder_path", selected as string);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-4 space-y-4">
      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        {t("outputSettings")}
      </h3>

      {/* Output mode */}
      <div className="space-y-2">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="radio"
            name="outputMode"
            checked={options.overwrite_original}
            onChange={() => {
              setOption("overwrite_original", true);
              setOption("output_to_folder", false);
            }}
            className="w-3.5 h-3.5 text-primary accent-primary"
          />
          <span className="text-sm text-foreground">{t("overwriteOriginal")}</span>
        </label>

        {options.overwrite_original && (
          <label className="flex items-center gap-2.5 cursor-pointer ml-6">
            <input
              type="checkbox"
              checked={options.create_backup}
              onChange={(e) => setOption("create_backup", e.target.checked)}
              className="w-4 h-4 rounded border-border text-primary accent-primary"
            />
            <span className="text-sm text-muted-foreground">{t("createBackup")}</span>
          </label>
        )}

        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="radio"
            name="outputMode"
            checked={!options.overwrite_original}
            onChange={() => {
              setOption("overwrite_original", false);
              setOption("output_to_folder", true);
            }}
            className="w-3.5 h-3.5 text-primary accent-primary"
          />
          <span className="text-sm text-foreground">{t("customOutput")}</span>
        </label>

        {!options.overwrite_original && options.output_to_folder && (
          <div className="flex gap-2 ml-6">
            <input
              type="text"
              value={options.output_folder_path}
              readOnly
              placeholder={t("selectOutputFolder")}
              className="flex-1 px-3 py-1.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none truncate"
            />
            <button
              onClick={handleBrowse}
              className="px-2.5 py-1.5 rounded-lg border border-input bg-background text-muted-foreground hover:bg-muted transition-colors"
            >
              <FolderOpen size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Renaming */}
      {!options.overwrite_original && (
        <>
          <div className="border-t border-border pt-3">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
              {t("renameSettings")}
            </h4>
            <label className="flex items-center gap-2.5 cursor-pointer mb-3">
              <input
                type="checkbox"
                checked={options.enable_renaming}
                onChange={(e) => setOption("enable_renaming", e.target.checked)}
                className="w-4 h-4 rounded border-border text-primary accent-primary"
              />
              <span className="text-sm text-foreground">{t("enableRenaming")}</span>
            </label>

            {options.enable_renaming && (
              <div className="space-y-2">
                <div>
                  <label className="text-xs text-muted-foreground">{t("suffix")}</label>
                  <input
                    type="text"
                    value={options.suffix}
                    onChange={(e) => setOption("suffix", e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">{t("prefix")}</label>
                  <input
                    type="text"
                    value={options.prefix}
                    onChange={(e) => setOption("prefix", e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">{t("renamePattern")}</label>
                  <input
                    type="text"
                    value={options.rename_pattern}
                    onChange={(e) => setOption("rename_pattern", e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20"
                  />
                  <p className="text-xs text-muted-foreground/60 mt-1">{t("renamePatternHint")}</p>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Logging */}
      <div className="border-t border-border pt-3">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={options.enable_logging}
            onChange={(e) => setOption("enable_logging", e.target.checked)}
            className="w-4 h-4 rounded border-border text-primary accent-primary"
          />
          <div>
            <span className="text-sm text-foreground">{t("enableLogging")}</span>
            <p className="text-xs text-muted-foreground/60">{t("loggingHint")}</p>
          </div>
        </label>
      </div>
    </div>
  );
}
