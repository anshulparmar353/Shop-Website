import { STORE_INFO } from "@/lib/constants/store";

export function AnnouncementBar() {
  return (
    <div
      id="top"
      className="border-b border-border bg-secondary text-foreground"
    >
      <div className="mx-auto flex h-8 max-w-7xl items-center justify-center px-4 text-center sm:h-9 sm:px-6 lg:px-8">
        <p className="truncate text-[11px] font-medium tracking-[0.04em] text-muted-foreground sm:text-xs">
          {STORE_INFO.announcement}
        </p>
      </div>
    </div>
  );
}
