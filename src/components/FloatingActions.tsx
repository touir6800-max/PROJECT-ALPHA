import { useState } from 'react';
import { Phone, MessageCircle, CalendarDays, X } from 'lucide-react';
import { OFFICE_CONFIG, type LocalizedContent } from '../data/content';

interface FloatingActionsProps {
  content: LocalizedContent;
}

export function FloatingActions({ content }: FloatingActionsProps) {
  const [open, setOpen] = useState(false);

  const hasPhone = Boolean(OFFICE_CONFIG.phoneHref.trim());
  const hasWhatsapp = Boolean(OFFICE_CONFIG.whatsappNumberRaw.trim());

  const phoneTarget = hasPhone ? `tel:${OFFICE_CONFIG.phoneHref}` : '#contact';
  const whatsappTarget = hasWhatsapp
    ? `https://wa.me/${OFFICE_CONFIG.whatsappNumberRaw}`
    : '#appointment';

  return (
    <div className="fixed bottom-5 end-5 z-30 flex flex-col items-end gap-2 print:hidden">
      {open && (
        <div className="bg-[#fcfbf8] border border-[#d6cfc0] shadow-[0_8px_28px_rgba(16,32,51,0.14)] min-w-[200px] overflow-hidden">
          <a
            href={phoneTarget}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#102033] hover:bg-[#f2eee5] border-b border-[#ebe6da] transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#87682e] shrink-0" />
            <span>{content.floating.callLabel}</span>
          </a>
          <a
            href={whatsappTarget}
            target={hasWhatsapp ? '_blank' : undefined}
            rel={hasWhatsapp ? 'noopener noreferrer' : undefined}
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#102033] hover:bg-[#f2eee5] border-b border-[#ebe6da] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#87682e] shrink-0" />
            <span>{content.floating.whatsappLabel}</span>
          </a>
          <a
            href="#appointment"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#102033] hover:bg-[#f2eee5] transition-colors whitespace-nowrap"
          >
            <CalendarDays className="w-4 h-4 text-[#87682e] shrink-0" />
            <span>{content.floating.appointmentLabel}</span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? content.floating.closeLabel : content.floating.toggleLabel}
        className="inline-flex items-center gap-2.5 h-12 px-4 bg-[#102033] text-[#fcfbf8] border border-[#244368] shadow-[0_6px_20px_rgba(16,32,51,0.22)] hover:bg-[#18304c] transition-colors cursor-pointer"
      >
        {open ? (
          <X className="w-4 h-4 text-[#d9be85] shrink-0" />
        ) : (
          <MessageCircle className="w-4 h-4 text-[#d9be85] shrink-0" />
        )}
        <span className="text-xs font-medium whitespace-nowrap hidden sm:inline">
          {open ? content.floating.closeLabel : content.floating.toggleLabel}
        </span>
      </button>
    </div>
  );
}
