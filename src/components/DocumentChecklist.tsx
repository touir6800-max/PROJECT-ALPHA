import { useState, useMemo } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Printer,
  RotateCcw,
  FileText,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import type { LocalizedContent } from '../data/content';

interface DocumentChecklistProps {
  content: LocalizedContent;
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
  onProceedToAppointment: (serviceId: string) => void;
}

export function DocumentChecklist({
  content,
  selectedServiceId,
  onSelectService,
  onProceedToAppointment,
}: DocumentChecklistProps) {
  const [viewMode, setViewMode] = useState<'checklist' | 'accordion'>('checklist');
  const [checkedMap, setCheckedMap] = useState<Record<string, Record<number, boolean>>>({});
  const [openAccordionIds, setOpenAccordionIds] = useState<string[]>([
    content.services.items[0].id,
  ]);
  const [copied, setCopied] = useState(false);

  const activeService = useMemo(
    () =>
      content.services.items.find((item) => item.id === selectedServiceId) ??
      content.services.items[0],
    [content.services.items, selectedServiceId]
  );

  const activeChecks = checkedMap[activeService.id] ?? {};
  const totalDocs = activeService.documents.length;
  const completedDocs = activeService.documents.reduce(
    (count, _doc, idx) => (activeChecks[idx] ? count + 1 : count),
    0
  );
  const progressPercent = totalDocs > 0 ? Math.round((completedDocs / totalDocs) * 100) : 0;

  const toggleDocument = (index: number) => {
    setCheckedMap((prev) => ({
      ...prev,
      [activeService.id]: {
        ...(prev[activeService.id] ?? {}),
        [index]: !prev[activeService.id]?.[index],
      },
    }));
  };

  const resetCurrentChecklist = () => {
    setCheckedMap((prev) => ({
      ...prev,
      [activeService.id]: {},
    }));
  };

  const handleCopyChecklist = async () => {
    const ready: string[] = [];
    const missing: string[] = [];

    activeService.documents.forEach((doc, idx) => {
      if (activeChecks[idx]) {
        ready.push(`[x] ${doc}`);
      } else {
        missing.push(`[ ] ${doc}`);
      }
    });

    const lines = [
      `${content.documents.copyHeader} — ${activeService.title}`,
      `${content.documents.progressLabel}: ${completedDocs}/${totalDocs}`,
      '',
      ...missing.map((line) => `${line}`),
      ...ready.map((line) => `${line}`),
      '',
      content.documents.indicativeNotice,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => setOpenAccordionIds(content.services.items.map((i) => i.id));
  const collapseAll = () => setOpenAccordionIds([]);

  const regulationNote = content.documents.serviceRegulations[activeService.id] ?? '';

  return (
    <section id="documents" className="py-20 md:py-24 bg-[#fcfbf8] border-y border-[#e5dfd2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#dfd9cc]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#6f5524] mb-3">
              {content.documents.kicker}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#102033] leading-tight">
              {content.documents.heading}
            </h2>
            <p className="mt-4 text-base text-[#3c4755] leading-relaxed">
              {content.documents.intro}
            </p>
          </div>

          {/* Interactive View Switcher */}
          <div
            role="tablist"
            aria-label={content.documents.heading}
            className="inline-flex p-1 bg-[#efebe2] border border-[#dfd9cc] self-start lg:self-end shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'checklist'}
              onClick={() => setViewMode('checklist')}
              className={`px-4 py-2 text-xs md:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'checklist'
                  ? 'bg-[#102033] text-[#fcfbf8]'
                  : 'text-[#3c4755] hover:text-[#102033]'
              }`}
            >
              {content.documents.viewChecklistTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'accordion'}
              onClick={() => setViewMode('accordion')}
              className={`px-4 py-2 text-xs md:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'accordion'
                  ? 'bg-[#102033] text-[#fcfbf8]'
                  : 'text-[#3c4755] hover:text-[#102033]'
              }`}
            >
              {content.documents.viewAccordionTab}
            </button>
          </div>
        </div>

        {/* Indicative Notice */}
        <div className="mt-8 flex items-start gap-3 p-4 md:p-5 bg-[#f4f0e7] border border-[#dcd4c3] text-sm text-[#2c3643] leading-relaxed">
          <Info className="w-4 h-4 text-[#6f5524] shrink-0 mt-1" aria-hidden="true" />
          <p>{content.documents.indicativeNotice}</p>
        </div>

        {viewMode === 'checklist' ? (
          <div className="mt-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Control Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#dfd9cc] p-6">
                <label
                  htmlFor="checklist-service-select"
                  className="block text-sm font-semibold text-[#102033] mb-3"
                >
                  {content.documents.selectLabel}
                </label>
                <div className="relative">
                  <select
                    id="checklist-service-select"
                    value={activeService.id}
                    onChange={(e) => onSelectService(e.target.value)}
                    className="w-full h-12 px-4 pe-10 text-sm font-medium text-[#102033] bg-[#fcfbf8] border border-[#cbc3b3] focus:border-[#87682e] focus:outline-none appearance-none cursor-pointer"
                  >
                    {content.services.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.index}. {item.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#5d6877] absolute end-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Progress Indicator */}
                <div className="mt-6 pt-6 border-t border-[#ece7dc]">
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <span className="text-xs font-semibold text-[#5d6877]">
                      {content.documents.progressLabel}
                    </span>
                    <span className="text-sm font-bold text-[#102033] tabular-nums">
                      {completedDocs} / {totalDocs} ({progressPercent}%)
                    </span>
                  </div>
                  <div
                    className="w-full h-1.5 bg-[#eae4d7] overflow-hidden"
                    role="progressbar"
                    aria-valuenow={progressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={content.documents.progressLabel}
                  >
                    <div
                      className="h-full bg-[#87682e] transition-[width] duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  {completedDocs === totalDocs && totalDocs > 0 && (
                    <p className="mt-3 text-xs font-medium text-[#18304c]">
                      {content.documents.completeNotice}
                    </p>
                  )}
                </div>

                {/* Utility Actions */}
                <div className="mt-6 pt-6 border-t border-[#ece7dc] flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyChecklist}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#102033] bg-[#f4f0e7] hover:bg-[#e9e3d5] border border-[#dcd4c3] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#6f5524]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#6f5524]" />
                    )}
                    <span>
                      {copied ? content.documents.copiedChecklist : content.documents.copyChecklist}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#102033] bg-[#f4f0e7] hover:bg-[#e9e3d5] border border-[#dcd4c3] transition-colors cursor-pointer print:hidden"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#6f5524]" />
                    <span>{content.documents.printChecklist}</span>
                  </button>

                  {completedDocs > 0 && (
                    <button
                      type="button"
                      onClick={resetCurrentChecklist}
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#5d6877] hover:text-[#102033] border border-transparent hover:border-[#dcd4c3] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{content.documents.resetChecklist}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Algerian Regulatory Reference Block */}
              {regulationNote && (
                <div className="bg-[#f4f0e7] border border-[#dfd9cc] p-5">
                  <p className="text-xs font-semibold text-[#6f5524] mb-2">
                    {content.documents.legalRefLabel}
                  </p>
                  <p className="text-sm text-[#3c4755] leading-relaxed">{regulationNote}</p>
                </div>
              )}

              {/* Direct Handoff to Appointment */}
              <button
                type="button"
                onClick={() => onProceedToAppointment(activeService.id)}
                className="w-full flex items-center justify-between gap-3 px-5 py-3.5 text-sm font-medium text-[#fcfbf8] bg-[#102033] hover:bg-[#18304c] transition-colors cursor-pointer print:hidden"
              >
                <span>{content.documents.proceedToAppointment}</span>
                <ArrowUpRight className="w-4 h-4 text-[#d9be85] shrink-0" />
              </button>
            </div>

            {/* Dynamic Checklist Column */}
            <div className="lg:col-span-8 bg-white border border-[#dfd9cc]">
              <div className="px-6 py-5 border-b border-[#ece7dc] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-5 h-5 text-[#87682e] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-[#102033] truncate">
                    {activeService.index}. {activeService.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-[#5d6877] whitespace-nowrap tabular-nums">
                  {totalDocs}
                </span>
              </div>

              <ul className="divide-y divide-[#efebe2]">
                {activeService.documents.map((doc, idx) => {
                  const isChecked = Boolean(activeChecks[idx]);
                  const checkboxId = `doc-${activeService.id}-${idx}`;
                  return (
                    <li key={checkboxId}>
                      <label
                        htmlFor={checkboxId}
                        className={`flex items-start gap-4 px-6 py-4 cursor-pointer transition-colors min-h-[56px] ${
                          isChecked ? 'bg-[#f8f5ee]' : 'hover:bg-[#fcfbf8]'
                        }`}
                      >
                        <input
                          id={checkboxId}
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleDocument(idx)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center border transition-colors ${
                            isChecked
                              ? 'bg-[#102033] border-[#102033] text-[#d9be85]'
                              : 'bg-white border-[#bfb7a6]'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>
                        <span
                          className={`text-sm md:text-[15px] leading-relaxed transition-colors ${
                            isChecked ? 'text-[#5d6877] line-through' : 'text-[#18212b]'
                          }`}
                        >
                          {doc}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ) : (
          /* All Services Expandable FAQ / Accordion View */
          <div className="mt-8">
            <div className="flex items-center justify-end gap-4 mb-4">
              <button
                type="button"
                onClick={expandAll}
                className="text-xs font-medium text-[#6f5524] hover:text-[#102033] underline underline-offset-4 cursor-pointer"
              >
                {content.documents.expandAll}
              </button>
              <span className="text-[#cbc3b3]" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={collapseAll}
                className="text-xs font-medium text-[#5d6877] hover:text-[#102033] underline underline-offset-4 cursor-pointer"
              >
                {content.documents.collapseAll}
              </button>
            </div>

            <div className="border border-[#dfd9cc] bg-white divide-y divide-[#e7e2d7]">
              {content.services.items.map((item) => {
                const isOpen = openAccordionIds.includes(item.id);
                const panelId = `accordion-panel-${item.id}`;
                const triggerId = `accordion-trigger-${item.id}`;

                return (
                  <div key={item.id}>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleAccordion(item.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-start hover:bg-[#fcfbf8] transition-colors cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold text-[#6f5524] tabular-nums">
                          {item.index}.
                        </span>
                        <span className="font-display text-xl font-bold text-[#102033]">
                          {item.title}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#6f5524] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="px-6 pb-6 pt-1 bg-[#faf8f3] border-t border-[#f0ece2]"
                      >
                        <ul className="mt-3 space-y-2.5">
                          {item.documents.map((doc, idx) => (
                            <li
                              key={`${item.id}-doc-${idx}`}
                              className="flex items-start gap-3 text-sm text-[#2c3643] leading-relaxed"
                            >
                              <span
                                className="mt-2 w-1.5 h-1.5 bg-[#87682e] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                        {content.documents.serviceRegulations[item.id] && (
                          <p className="mt-4 pt-3 border-t border-[#e7e2d7] text-xs text-[#5d6877] leading-relaxed">
                            <strong className="font-semibold text-[#3c4755]">
                              {content.documents.legalRefLabel}:
                            </strong>{' '}
                            {content.documents.serviceRegulations[item.id]}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* General Practical Notes */}
        <div className="mt-10 pt-8 border-t border-[#dfd9cc] grid md:grid-cols-3 gap-6">
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#102033] mb-3">
              {content.documents.otherNotesHeading}
            </h3>
          </div>
          {content.documents.otherNotes.map((note, idx) => (
            <div key={idx} className="text-sm text-[#3c4755] leading-relaxed">
              <span className="text-xs font-semibold text-[#6f5524] tabular-nums me-2">
                0{idx + 1}.
              </span>
              {note}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
