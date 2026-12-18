import { useState, useRef, useEffect, type DragEvent, type ChangeEvent } from 'react';
import {
  Upload,
  FileText,
  X,
  ShieldCheck,
  MessageCircle,
  Mail,
  Copy,
  Check,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { OFFICE_CONFIG, type LocalizedContent } from '../data/content';

interface AppointmentFormProps {
  content: LocalizedContent;
  preselectedServiceId?: string;
}

interface AttachedFile {
  id: string;
  file: File;
  sizeLabel: string;
}

type SubmissionChannel = 'whatsapp' | 'email';

const ALLOWED_EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_FILES = 5;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function AppointmentForm({ content, preselectedServiceId }: AppointmentFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(preselectedServiceId || '');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedChannel, setPreparedChannel] = useState<SubmissionChannel | null>(null);
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  const serviceLabel = (() => {
    if (serviceId === 'other') return content.appointment.fields.otherService;
    return (
      content.services.items.find((s) => s.id === serviceId)?.title ||
      content.appointment.messageTemplate.notSpecified
    );
  })();

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploadError(null);

    const incoming = Array.from(fileList);
    if (attachedFiles.length + incoming.length > MAX_FILES) {
      setUploadError(content.appointment.upload.errorMaxFiles);
      return;
    }

    const accepted: AttachedFile[] = [];
    for (const file of incoming) {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      if (!ALLOWED_EXTENSIONS.includes(ext)) {
        setUploadError(content.appointment.upload.errorType);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setUploadError(content.appointment.upload.errorSize);
        continue;
      }
      accepted.push({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        sizeLabel: formatBytes(file.size),
      });
    }

    if (accepted.length > 0) {
      setAttachedFiles((prev) => [...prev, ...accepted].slice(0, MAX_FILES));
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const removeFile = (id: string) => {
    setAttachedFiles((prev) => prev.filter((item) => item.id !== id));
    setUploadError(null);
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = content.appointment.validation.nameRequired;
    if (!phone.trim()) nextErrors.phone = content.appointment.validation.phoneRequired;
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = content.appointment.validation.emailInvalid;
    }
    if (!serviceId) nextErrors.service = content.appointment.validation.serviceRequired;
    if (attachedFiles.length > 0 && !privacyConsent) {
      nextErrors.consent = content.appointment.upload.consentRequired;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formattedMessage = (() => {
    const tpl = content.appointment.messageTemplate;
    const lines = [
      tpl.header,
      '────────────────────',
      `${tpl.name}: ${name.trim()}`,
      `${tpl.phone}: ${phone.trim()}`,
      `${tpl.email}: ${email.trim() || tpl.notSpecified}`,
      `${tpl.service}: ${serviceLabel}`,
      `${tpl.date}: ${date || tpl.notSpecified}`,
    ];
    if (message.trim()) {
      lines.push(`${tpl.message}: ${message.trim()}`);
    }
    if (attachedFiles.length > 0) {
      lines.push('');
      lines.push(
        `${content.appointment.upload.messageFilesHeader} (${attachedFiles.length} ${content.appointment.upload.fileCountUnit}):`
      );
      attachedFiles.forEach((item, idx) => {
        lines.push(`${idx + 1}. ${item.file.name} (${item.sizeLabel})`);
      });
    }
    return lines.join('\n');
  })();

  const handlePrepare = (channel: SubmissionChannel) => {
    if (!validate()) return;
    setPreparedChannel(channel);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const hasWhatsapp = Boolean(OFFICE_CONFIG.whatsappNumberRaw.trim());
  const hasEmail = Boolean(OFFICE_CONFIG.emailAddress.trim());

  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${OFFICE_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(
        formattedMessage
      )}`
    : undefined;

  const emailSubject = `${content.appointment.messageTemplate.subjectPrefix} — ${serviceLabel}`;
  const emailUrl = hasEmail
    ? `mailto:${OFFICE_CONFIG.emailAddress}?subject=${encodeURIComponent(
        emailSubject
      )}&body=${encodeURIComponent(formattedMessage)}`
    : undefined;

  return (
    <section id="appointment" className="py-20 md:py-24 bg-[#f8f6f1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Context & Legal Disclaimers */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#6f5524] mb-3">
                {content.appointment.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#102033] leading-tight">
                {content.appointment.heading}
              </h2>
              <p className="mt-4 text-base text-[#3c4755] leading-relaxed">
                {content.appointment.intro}
              </p>
            </div>

            {/* Notarial Relationship Disclaimer */}
            <div className="bg-white border border-[#dfd9cc] p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#102033]">
                <AlertCircle className="w-4 h-4 text-[#87682e] shrink-0" aria-hidden="true" />
                <h3 className="text-sm font-semibold">{content.appointment.disclaimerTitle}</h3>
              </div>
              <p className="text-sm text-[#3c4755] leading-relaxed">
                {content.appointment.disclaimerBody}
              </p>
            </div>

            {/* Algerian Data Privacy & Confidentiality Box */}
            <div className="bg-[#102033] text-[#fcfbf8] p-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#d9be85] shrink-0" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#d9be85]">
                  {content.appointment.upload.privacyTitle}
                </h3>
              </div>
              <p className="text-sm text-[#dce2ea] leading-relaxed">
                {content.appointment.upload.privacyBody}
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7 bg-white border border-[#dfd9cc] p-6 sm:p-8 md:p-10">
            {preparedChannel ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3 p-4 bg-[#f4f0e7] border border-[#dcd4c3]">
                  <Check className="w-5 h-5 text-[#6f5524] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#102033]">
                      {preparedChannel === 'whatsapp'
                        ? content.appointment.readyWhatsappNotice
                        : content.appointment.readyEmailNotice}
                    </p>
                    {((preparedChannel === 'whatsapp' && !hasWhatsapp) ||
                      (preparedChannel === 'email' && !hasEmail)) && (
                      <p className="text-xs text-[#5d6877] leading-relaxed">
                        {content.appointment.placeholderConfigNotice}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#5d6877] mb-2">
                    {content.appointment.previewHeading}
                  </h3>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-[#18212b] leading-relaxed bg-[#fcfbf8] border border-[#dfd9cc] p-5 max-h-80 overflow-y-auto">
                    {formattedMessage}
                  </pre>
                </div>

                {attachedFiles.length > 0 && (
                  <p className="text-xs text-[#6f5524] leading-relaxed bg-[#f8f5ee] border border-[#e3dac6] p-3.5">
                    {content.appointment.upload.attachReminder}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {preparedChannel === 'whatsapp' && whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#fcfbf8] bg-[#102033] hover:bg-[#18304c] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#d9be85]" />
                      <span>{content.appointment.openWhatsappLink}</span>
                    </a>
                  )}

                  {preparedChannel === 'email' && emailUrl && (
                    <a
                      href={emailUrl}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#fcfbf8] bg-[#102033] hover:bg-[#18304c] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#d9be85]" />
                      <span>{content.appointment.openEmailLink}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#102033] bg-[#f4f0e7] hover:bg-[#e9e3d5] border border-[#d6cfc0] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#6f5524]" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#6f5524]" />
                    )}
                    <span>
                      {copied
                        ? content.appointment.copiedMessage
                        : content.appointment.copyMessage}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreparedChannel(null)}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#5d6877] hover:text-[#102033] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{content.appointment.resetForm}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  handlePrepare('whatsapp');
                }}
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="appt-name"
                      className="block text-sm font-medium text-[#102033] mb-2"
                    >
                      {content.appointment.fields.name} <span className="text-[#87682e]">*</span>
                    </label>
                    <input
                      id="appt-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                      }}
                      placeholder={content.appointment.fields.namePlaceholder}
                      className={`w-full h-11 px-3.5 text-sm bg-[#fcfbf8] border focus:outline-none focus:border-[#87682e] transition-colors ${
                        errors.name ? 'border-[#9e3b2e]' : 'border-[#d3ccbc]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#9e3b2e]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="appt-phone"
                      className="block text-sm font-medium text-[#102033] mb-2"
                    >
                      {content.appointment.fields.phone} <span className="text-[#87682e]">*</span>
                    </label>
                    <input
                      id="appt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                      }}
                      placeholder={content.appointment.fields.phonePlaceholder}
                      className={`w-full h-11 px-3.5 text-sm bg-[#fcfbf8] border focus:outline-none focus:border-[#87682e] transition-colors tabular-nums ${
                        errors.phone ? 'border-[#9e3b2e]' : 'border-[#d3ccbc]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#9e3b2e]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="appt-email"
                      className="block text-sm font-medium text-[#102033] mb-2"
                    >
                      {content.appointment.fields.email}
                    </label>
                    <input
                      id="appt-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder={content.appointment.fields.emailPlaceholder}
                      className={`w-full h-11 px-3.5 text-sm bg-[#fcfbf8] border focus:outline-none focus:border-[#87682e] transition-colors ${
                        errors.email ? 'border-[#9e3b2e]' : 'border-[#d3ccbc]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9e3b2e]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="appt-date"
                      className="block text-sm font-medium text-[#102033] mb-2"
                    >
                      {content.appointment.fields.date}
                    </label>
                    <input
                      id="appt-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#fcfbf8] border border-[#d3ccbc] focus:outline-none focus:border-[#87682e] transition-colors tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="appt-service"
                    className="block text-sm font-medium text-[#102033] mb-2"
                  >
                    {content.appointment.fields.service} <span className="text-[#87682e]">*</span>
                  </label>
                  <select
                    id="appt-service"
                    value={serviceId}
                    onChange={(e) => {
                      setServiceId(e.target.value);
                      if (errors.service) setErrors((p) => ({ ...p, service: '' }));
                    }}
                    className={`w-full h-11 px-3.5 text-sm bg-[#fcfbf8] border focus:outline-none focus:border-[#87682e] transition-colors cursor-pointer ${
                      errors.service ? 'border-[#9e3b2e]' : 'border-[#d3ccbc]'
                    }`}
                  >
                    <option value="">{content.appointment.fields.servicePlaceholder}</option>
                    {content.services.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                    <option value="other">{content.appointment.fields.otherService}</option>
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs text-[#9e3b2e]">{errors.service}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-message"
                    className="block text-sm font-medium text-[#102033] mb-2"
                  >
                    {content.appointment.fields.message}
                  </label>
                  <textarea
                    id="appt-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={content.appointment.fields.messagePlaceholder}
                    className="w-full p-3.5 text-sm bg-[#fcfbf8] border border-[#d3ccbc] focus:outline-none focus:border-[#87682e] transition-colors resize-y"
                  />
                </div>

                {/* Secure Preliminary Document Pre-Submission */}
                <div className="pt-6 border-t border-[#ece7dc] space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[#102033]">
                      {content.appointment.upload.heading}
                    </h3>
                    <p className="mt-1 text-xs text-[#5d6877] leading-relaxed">
                      {content.appointment.upload.subheading}
                    </p>
                  </div>

                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border border-dashed p-6 text-center transition-colors ${
                      isDragging
                        ? 'border-[#87682e] bg-[#f4f0e7]'
                        : 'border-[#c6bead] bg-[#fcfbf8] hover:border-[#87682e]'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                      onChange={handleFileInputChange}
                      className="sr-only"
                      id="preliminary-files-input"
                    />
                    <Upload className="w-6 h-6 text-[#87682e] mx-auto mb-2.5" aria-hidden="true" />
                    <p className="text-sm text-[#18212b] mb-3">
                      {content.appointment.upload.dropPrompt}
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-[#102033] bg-white border border-[#c6bead] hover:border-[#87682e] transition-colors cursor-pointer"
                    >
                      {content.appointment.upload.browseButton}
                    </button>
                    <p className="mt-3 text-xs text-[#5d6877]">
                      {content.appointment.upload.formatsNote}
                    </p>
                  </div>

                  {uploadError && (
                    <p className="text-xs text-[#9e3b2e] flex items-center gap-1.5" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{uploadError}</span>
                    </p>
                  )}

                  {attachedFiles.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#3c4755] tabular-nums">
                        {content.appointment.upload.attachedHeading} ({attachedFiles.length}/{MAX_FILES})
                      </p>
                      <ul className="divide-y divide-[#efebe2] border border-[#dfd9cc] bg-[#fcfbf8]">
                        {attachedFiles.map((item) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <FileText className="w-4 h-4 text-[#87682e] shrink-0" />
                              <span className="text-sm text-[#18212b] truncate">
                                {item.file.name}
                              </span>
                              <span className="text-xs text-[#5d6877] whitespace-nowrap tabular-nums">
                                ({item.sizeLabel})
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(item.id)}
                              aria-label={`${content.appointment.upload.removeFile}: ${item.file.name}`}
                              className="p-1 text-[#5d6877] hover:text-[#9e3b2e] transition-colors cursor-pointer shrink-0"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="text-xs text-[#5d6877] leading-relaxed">
                    {content.appointment.upload.localNotice}
                  </p>

                  {/* Explicit Confidentiality Confirmation */}
                  <label className="flex items-start gap-3 pt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyConsent}
                      onChange={(e) => {
                        setPrivacyConsent(e.target.checked);
                        if (errors.consent) setErrors((p) => ({ ...p, consent: '' }));
                      }}
                      className="mt-1 w-4 h-4 accent-[#102033] shrink-0 cursor-pointer"
                    />
                    <span className="text-xs text-[#2c3643] leading-relaxed">
                      {content.appointment.upload.consentLabel}
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-xs text-[#9e3b2e]" role="alert">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {/* Submission Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => handlePrepare('whatsapp')}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 h-12 px-5 text-sm font-medium text-[#fcfbf8] bg-[#102033] hover:bg-[#18304c] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#d9be85] shrink-0" />
                    <span>{content.appointment.submitWhatsapp}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePrepare('email')}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 h-12 px-5 text-sm font-medium text-[#102033] bg-[#f4f0e7] hover:bg-[#e9e3d5] border border-[#c6bead] transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#6f5524] shrink-0" />
                    <span>{content.appointment.submitEmail}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
