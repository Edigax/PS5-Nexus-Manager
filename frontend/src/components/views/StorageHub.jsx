import React, { useEffect } from 'react'
import { Upload, Database, AlertTriangle, HardDrive, Usb } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { QRCodeSVG } from 'qrcode.react'
import { cn, isPS5, isIOS } from '../../utils/helpers'
import PayloadName from '../ui/PayloadName'

const StorageHub = ({
  payloads = [],
  onUpload,
  onImportFromUsb,
  config,
  ip,
  scrollTarget,
  onClearScrollTarget,
}) => {
  const { t } = useTranslation()

  useEffect(() => {
    if (scrollTarget) {
      const timer = setTimeout(() => {
        const element = document.getElementById(scrollTarget)
        if (element) element.scrollIntoView({ behavior: 'smooth' })
        if (onClearScrollTarget) onClearScrollTarget()
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [scrollTarget, onClearScrollTarget])

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight min-w-0">
          {t("storage_hub.usb_storage_title", "USB Storage")}
        </h2>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto min-w-0 max-w-full">
          {!isPS5 && (
            <label
              className="p-3 rounded-full transition-colors flex items-center justify-center bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer"
              title={t("storage_hub.upload_btn", "Upload ELF Payload")}
            >
              <Upload className="w-6 h-6" />
              <input type="file" className="hidden" onChange={onUpload} accept={isIOS ? undefined : ".elf,.bin"} />
            </label>
          )}
        </div>
      </div>

      {/* USB Storage Section */}
      <section id="usb-storage" className="space-y-6 -mx-3 sm:-mx-6 md:-mx-10 lg:-mx-11">
        <div className="flex items-center justify-between px-3 sm:px-4 md:px-6">
          <h3 className="label-caps !text-ps-blue flex items-center space-x-4 text-lg">
            <HardDrive className="w-6 h-6" />
            <span>{t("storage_hub.usb_storage_title", "USB Storage")}</span>
          </h3>
          <span className="bg-ps-blue/5 px-4 py-1 rounded-full text-ps-blue font-bold text-xs border border-ps-blue/20">
            {t("storage_hub.files_count", "{{count}} File", {
              count: payloads.filter((p) => p.includes('/mnt/usb')).length,
            })}
          </span>
        </div>

        <div className={cn("grid gap-4", isPS5 ? "grid-cols-2" : "grid-cols-1 lg:grid-cols-2")}>
          {payloads.filter((p) => p.includes('/mnt/usb')).length === 0 ? (
            <div className="col-span-full py-20 border-2 border-dashed border-white/5 rounded-ps-3xl flex flex-col items-center justify-center space-y-6 bg-white/[0.01]">
              <div className="relative">
                <HardDrive className="w-16 h-16 text-white/5" />
                {!config?.SCAN_USB_PAYLOADS && (
                  <div className="absolute -top-1 -right-1 bg-amber-500/20 rounded-full p-1 border border-amber-500/50">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                  </div>
                )}
              </div>
              <div className="text-center space-y-2">
                <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm italic">
                  {t("storage_hub.no_usb_payloads", "No USB Payloads Found")}
                </p>
                {!config?.SCAN_USB_PAYLOADS && (
                  <p className="text-xs text-zinc-600 max-w-xs mx-auto leading-relaxed">
                    {t("storage_hub.usb_scan_disabled_1", "Extended USB scanning is currently disabled.")} <br />
                    <span
                      dangerouslySetInnerHTML={{
                        __html: t(
                          "storage_hub.usb_scan_disabled_2",
                          "Enable <strong>\"Scan USB Payloads\"</strong> in settings to search for payloads on connected drives."
                        ),
                      }}
                    />
                  </p>
                )}
              </div>
            </div>
          ) : (
            payloads
              .filter((p) => p.includes('/mnt/usb'))
              .map((path) => {
                return (
                  <div
                    key={path}
                    className="group flex flex-row items-center justify-between p-4 md:p-6 glass-card rounded-ps-2xl border-white/10 hover:border-ps-blue/30 gap-4"
                  >
                    <div className="flex items-center space-x-4 md:space-x-6 min-w-0">
                      <div className="p-3 md:p-4 bg-white/5 rounded-2xl group-hover:bg-ps-blue/10 transition-colors shrink-0">
                        <Usb className="w-6 h-6 md:w-8 md:h-8 text-zinc-400 group-hover:text-ps-blue transition-colors" />
                      </div>
                      <div className="space-y-1 min-w-0 flex-1">
                        <PayloadName path={path} className="text-xl md:text-2xl text-white" stacked hideIcon={true} />
                        <p className="text-[10px] text-zinc-600 font-medium font-mono uppercase tracking-tighter opacity-60 truncate">
                          {path}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center shrink-0">
                      <button
                        onClick={() => onImportFromUsb(path)}
                        className="flex items-center space-x-2 md:space-x-3 px-4 md:px-6 py-3 md:py-4 bg-white/5 hover:bg-ps-blue text-white rounded-xl font-bold text-xs md:text-sm transition-all border border-white/10 hover:border-ps-blue group/btn"
                      >
                        <Database className="w-4 h-4 md:w-5 md:h-5 text-ps-blue group-hover/btn:text-white transition-colors" />
                        <span>{t("storage_hub.move_internal_btn", "Move to Internal")}</span>
                      </button>
                    </div>
                  </div>
                )
              })
          )}
        </div>
      </section>

      {/* Local Wi-Fi Remote Management Info */}
      {isPS5 && (
        <div
          className={cn(
            "glass-card p-6 md:p-10 rounded-ps-3xl flex items-center gap-8 md:gap-12 border-white/10 bg-black/40 mt-12 md:mt-16",
            isPS5 ? "flex-row" : "flex-col md:flex-row"
          )}
        >
          <div className="flex flex-col items-center space-y-4 md:space-y-6 shrink-0">
            <div className="bg-white p-4 md:p-6 rounded-3xl">
              <QRCodeSVG value={`http://${ip}:8085`} size={isPS5 ? 160 : 120} level="M" />
            </div>
            <code className="text-white font-mono text-base md:text-lg font-black opacity-90 italic tracking-tight uppercase">
              {ip}:8085
            </code>
          </div>
          <div className="flex-1 space-y-3 md:space-y-4 text-center md:text-left">
            <h4 className="label-caps !text-white !opacity-100 text-xl md:text-2xl tracking-widest flex items-center justify-center md:justify-start space-x-3 md:space-x-4">
              <div className="w-1.5 h-6 md:w-2 md:h-8 bg-ps-blue rounded-full" />
              <span>{t("storage_hub.remote_management_title", "Remote Management")}</span>
            </h4>
            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed italic font-medium max-w-3xl">
              {t(
                "storage_hub.remote_management_desc",
                "Access this dashboard from your computer or phone to manage and upload payloads directly from your local network."
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default StorageHub
