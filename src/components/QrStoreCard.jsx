import { useRef, useState } from 'react'
import { Check, Copy, Download, ExternalLink, QrCode } from 'lucide-react'
import { QRCodeCanvas } from 'qrcode.react'
import { useLanguage } from '../context/languageStore'
import { STORE_INFO } from '../data/pharmacyData'

function QrStoreCard({ compact = false }) {
  const [copied, setCopied] = useState(false)
  const { t } = useLanguage()
  const qrWrapperRef = useRef(null)

  const liveUrl =
    typeof window !== 'undefined' ? window.location.origin : STORE_INFO.publicUrl

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(liveUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const handleDownloadQr = () => {
    const canvas = qrWrapperRef.current?.querySelector('canvas')
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = url
    link.download = 'city-care-medical-store-qr.png'
    link.click()
  }

  return (
    <div
      className={`premium-card rounded-3xl border border-emerald-100 bg-white ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      } flex flex-col sm:flex-row items-center gap-6`}
    >
      <div
        ref={qrWrapperRef}
        className="shrink-0 rounded-2xl border-2 border-emerald-200 bg-white p-3 shadow-xs text-center"
      >
        <QRCodeCanvas
          value={liveUrl}
          size={compact ? 116 : 148}
          bgColor="#FFFFFF"
          fgColor="#0B4F29"
          level="M"
        />
        <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-[#0F6934]">
          {t.qr.scanNote}
        </p>
      </div>

      <div className="flex-1 space-y-3 text-center sm:text-left min-w-0">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF9F1] border border-emerald-200 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#0D5B2E]">
          <QrCode className="h-3.5 w-3.5 text-[#16A34A]" />
          {t.qr.badge}
        </span>

        <div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            {t.qr.title}
          </h3>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            {t.qr.desc}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 rounded-xl border border-emerald-100 bg-[#F7FCF9] px-3 py-2 text-xs">
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono font-semibold text-[#0B532A] hover:underline truncate max-w-[230px] sm:max-w-xs"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            {liveUrl}
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D] bg-[#EDF9F1] px-4 py-1.5 text-xs font-semibold text-[#0B4F29] hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                {t.qr.copiedBtn}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {t.qr.copyBtn}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadQr}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B532A] to-[#168C48] px-4 py-1.5 text-xs font-semibold text-white shadow-xs hover:brightness-110 transition-all cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {t.qr.downloadBtn}
          </button>
        </div>
      </div>
    </div>
  )
}

export default QrStoreCard
