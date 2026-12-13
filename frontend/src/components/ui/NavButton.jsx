import React from 'react'
import { cn, isPS5 } from '../../utils/helpers'

const NavButton = ({ route, active, onClick, icon: _Icon, label, mobileLabel, className, sidebar, sidebarExpanded, showSeparator, isDonate }) => {
  return (
    <div className="flex items-center flex-1 md:flex-none min-w-max">
      {showSeparator && <div className="w-px h-6 bg-[#3f488f]/40 md:hidden" />}
      <button
        data-nav-route={route}
        onClick={onClick}
        className={cn(
          "flex items-center border group relative outline-none",
          sidebar
            ? cn("w-full px-3.5 py-2.5 mb-1.5 rounded-lg border-transparent", sidebarExpanded ? "justify-start space-x-3" : "justify-center")
            : (isPS5 ? "flex-row space-x-3 px-5 py-2.5 rounded-lg" : "flex-col md:flex-row md:space-x-3 px-3 md:px-5 py-2 md:py-2.5 rounded-lg border-none flex-1 md:flex-none"),
          active
            ? (sidebar
              ? (isDonate ? "bg-red-600 text-white" : "bg-ps-blue text-white")
              : (isDonate ? "text-red-500" : "text-ps-blue font-bold"))
            : (isDonate ? "text-red-500/70 hover:text-red-400" : "bg-transparent text-zinc-300 hover:bg-[#0d253a] hover:text-white"),
          className
        )}
      >
        <_Icon className={cn(
          "w-5 h-5 shrink-0",
          active ? (sidebar ? "text-current" : (isDonate ? "text-red-500" : "text-ps-blue")) : (isDonate ? "text-red-500" : "")
        )} />
        <span className={cn(
          "tracking-tight whitespace-nowrap overflow-hidden",
          sidebar
            ? (sidebarExpanded ? "opacity-100 w-auto font-semibold text-sm" : "opacity-0 w-0")
            : (isPS5 ? "text-sm font-semibold" : "text-[10px] md:text-sm")
        )}>
          <span className={cn((isPS5 || sidebar) ? "inline" : "hidden md:inline")}>{label}</span>
          {!isPS5 && !sidebar && <span className={cn("inline md:hidden", active ? (isDonate ? "text-red-500" : "text-ps-blue") : "font-medium text-zinc-400")}>{mobileLabel}</span>}
        </span>
      </button>
    </div>
  )
}

export default NavButton
