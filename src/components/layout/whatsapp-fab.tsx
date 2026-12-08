"use client";

import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { useLocale } from "@/components/locale-provider";

export function WhatsappFab() {
  const { t, orderHref } = useLocale();

  return (
    <a
      href={orderHref}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3 py-3 font-heading text-lg tracking-wide text-white uppercase shadow-lg shadow-primary/20 sm:bottom-6 sm:right-6 sm:px-4"
      aria-label={t("orderNow")}
    >
      <WhatsAppIcon className="size-5" />
      <span className="hidden sm:inline">{t("orderNow")}</span>
    </a>
  );
}
