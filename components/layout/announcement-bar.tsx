import { STORE_INFO } from "@/lib/constants/store";

export function AnnouncementBar() {
  return (
    <div
      id="top"
      className="border-b border-border bg-secondary text-foreground"
    >
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <p className="truncate text-xs font-medium tracking-wide text-muted-foreground sm:text-[13px]">
          {STORE_INFO.announcement}
        </p>
      </div>
    </div>
  );
}
