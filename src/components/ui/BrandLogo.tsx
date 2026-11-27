import { cn } from "@/lib/utils";

/**
 * GETPIN DİJİTAL LOGO ALANI
 * Logonuzu eklemek istediğinizde `public/logo.png` veya `public/logo.svg` içine koyup
 * aşağıdaki <img> satırını aktif edebilirsiniz.
 */
export function BrandLogo({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/*
        Logonuzu eklemek için aşağıyı açın:
        <img src="/logo.png" alt="GETPIN Dijital" className="h-8 w-auto object-contain" />
      */}
      <span
        aria-hidden="true"
        title="Logo alanı"
        className={cn(
          "w-7 h-7 rounded-lg border flex items-center justify-center transition-colors",
          dark
            ? "border-white/20 bg-white/5"
            : "border-ink/15 bg-ink/[0.03]"
        )}
      >
        <span className="w-2 h-2 rounded-full bg-cobalt-bright" />
      </span>
      <span
        className={cn(
          "font-display text-lg sm:text-xl font-extrabold tracking-[-0.03em]",
          dark ? "text-white" : "text-ink"
        )}
      >
        GETPIN{" "}
        <span
          className={cn(
            "font-semibold",
            dark ? "text-white/70" : "text-cobalt-bright"
          )}
        >
          Dijital
        </span>
      </span>
    </div>
  );
}
