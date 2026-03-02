import { useTranslation } from "react-i18next";
import { useAppStore } from "@/stores/useAppStore";
import { cn } from "@/lib/utils";

export function FileList() {
  const { t } = useTranslation();
  const { images, selectedIndex, setSelectedIndex } = useAppStore();

  const statusColor = (status: string) => {
    switch (status) {
      case "Success":
        return "bg-success/10 text-success";
      case "Error":
        return "bg-destructive/10 text-destructive";
      case "Processing":
        return "bg-warning/10 text-warning";
      case "Skipped":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case "Ready": return t("statusReady");
      case "Processing": return t("statusProcessing");
      case "Success": return t("statusSuccess");
      case "Error": return t("statusError");
      case "Skipped": return t("statusSkipped");
      default: return status;
    }
  };

  if (images.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground/50 select-none">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-3 opacity-40">
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
        <p className="text-sm">{t("dragDropHint")}</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-card z-10">
          <tr className="border-b border-border text-left">
            <th className="py-2.5 px-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">{t("fileName")}</th>
            <th className="py-2.5 px-3 font-medium text-muted-foreground text-xs uppercase tracking-wider w-[100px]">{t("originalDpi")}</th>
            <th className="py-2.5 px-3 font-medium text-muted-foreground text-xs uppercase tracking-wider w-[80px]">{t("newDpi")}</th>
            <th className="py-2.5 px-3 font-medium text-muted-foreground text-xs uppercase tracking-wider w-[80px]">{t("size")}</th>
            <th className="py-2.5 px-3 font-medium text-muted-foreground text-xs uppercase tracking-wider w-[80px]">{t("status")}</th>
            <th className="py-2.5 px-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">{t("message")}</th>
          </tr>
        </thead>
        <tbody>
          {images.map((img, index) => (
            <tr
              key={img.file_path}
              onClick={() => setSelectedIndex(index)}
              className={cn(
                "border-b border-border/50 cursor-pointer transition-colors",
                selectedIndex === index
                  ? "bg-primary/5"
                  : "hover:bg-muted/50"
              )}
            >
              <td className="py-2 px-3 truncate max-w-[200px]" title={img.file_path}>
                {img.file_name}
              </td>
              <td className="py-2 px-3 text-muted-foreground tabular-nums">
                {img.original_dpi_x} dpi
              </td>
              <td className="py-2 px-3 text-muted-foreground tabular-nums">
                {img.new_dpi !== null ? `${img.new_dpi}` : "—"}
              </td>
              <td className="py-2 px-3 text-muted-foreground tabular-nums">
                {img.size}
              </td>
              <td className="py-2 px-3">
                <span className={cn(
                  "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
                  statusColor(img.status)
                )}>
                  {statusLabel(img.status)}
                </span>
              </td>
              <td className="py-2 px-3 text-muted-foreground truncate max-w-[150px]" title={img.message}>
                {img.message}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
