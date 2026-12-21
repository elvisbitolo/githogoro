"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import {
  Activity, BarChart3, Bell, BriefcaseBusiness, FileText, Flag,
  LayoutDashboard, MapPin, MessageSquare, ShieldCheck, Users, Store,
  ScrollText, Menu, X, ArrowUpRight, Home,
} from "lucide-react"

const navigation = [
  { label: "Overview", href: "/c-panel", icon: LayoutDashboard },
  { label: "People", href: "/c-panel/users", icon: Users },
  { label: "Moderation", href: "/c-panel/moderation", icon: ShieldCheck },
  { label: "Feed", href: "/c-panel/feed-moderation", icon: MessageSquare },
  { label: "Content", href: "/c-panel/content", icon: FileText },
  { label: "Reports", href: "/c-panel/reports", icon: Flag },
  { label: "Businesses", href: "/c-panel/businesses", icon: Store },
  { label: "Places", href: "/c-panel/places", icon: MapPin },
  { label: "Analytics", href: "/c-panel/analytics", icon: BarChart3 },
  { label: "Audit trail", href: "/c-panel/audit-log", icon: ScrollText },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [authorized, setAuthorized] = useState<boolean | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await fetch("/api/admin/verify", { cache: "no-store" })
        if (!res.ok) throw new Error("Verification failed")
        const data = await res.json()
        if (!active) return
        if (data.isAdmin || data.isModerator) setAuthorized(true)
        else router.replace("/")
      } catch {
        if (active) router.replace("/")
      }
    })()
    return () => { active = false }
  }, [router])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  if (authorized !== true) {
    return (
      <div className="min-h-dvh bg-[#f6f7f5] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-[#1B4332] text-white grid place-items-center shadow-lg shadow-emerald-950/15">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="h-1 w-24 overflow-hidden rounded-full bg-emerald-100">
            <div className="h-full w-1/2 rounded-full bg-[#2D6A4F] animate-pulse" />
          </div>
          <p className="text-xs font-medium tracking-wide text-slate-500">Verifying secure access</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-[#f6f7f5] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r border-slate-200/80 bg-white lg:flex">
        <div className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-6">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[#1B4332] text-white shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[15px] font-extrabold tracking-tight text-slate-900">Githogoro</p>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#2D6A4F]">Control centre</p>
          </div>
        </div>
        <div className="px-4 pt-6 pb-2">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Workspace</p>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {navigation.map(({ label, href, icon: Icon }) => {
            const active = href === "/c-panel" ? pathname === href : pathname.startsWith(href)
            return (
              <Link key={href} href={href} className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${active ? "bg-[#eaf2ed] text-[#1B4332]" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}>
                <Icon className={`h-[17px] w-[17px] ${active ? "text-[#2D6A4F]" : "text-slate-400 group-hover:text-slate-600"}`} />
                <span>{label}</span>
                {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#E76F51]" />}
              </Link>
            )
          })}
        </nav>
        <div className="border-t border-slate-100 p-4">
          <Link href="/" className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-100">
            <span className="flex items-center gap-2"><Home className="h-4 w-4" /> View community</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <div className="mt-3 flex items-center gap-2 px-1 text-[10px] text-slate-400"><Activity className="h-3 w-3 text-emerald-500" /> Secure admin workspace</div>
        </div>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 flex h-[64px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-600 lg:hidden" aria-label="Toggle navigation">
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <div className="lg:hidden">
              <p className="text-sm font-extrabold text-slate-900">Githogoro</p>
              <p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#2D6A4F]">Control centre</p>
            </div>
            <div className="hidden lg:block">
              <p className="text-xs font-semibold text-slate-400">Community administration</p>
              <p className="text-sm font-bold text-slate-800">{navigation.find(item => item.href === "/c-panel" ? pathname === item.href : pathname.startsWith(item.href))?.label || "Workspace"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Access verified</span>
            <Link href="/" className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50" aria-label="Open community"><ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </header>
        {mobileOpen && (
          <div className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden" onClick={() => setMobileOpen(false)}>
            <aside className="h-full w-[min(300px,85vw)] bg-white p-4 shadow-2xl" onClick={event => event.stopPropagation()}>
              <div className="mb-5 flex items-center justify-between px-2 pt-2">
                <div><p className="font-extrabold">Githogoro</p><p className="text-[10px] font-bold uppercase tracking-widest text-[#2D6A4F]">Control centre</p></div>
                <button onClick={() => setMobileOpen(false)} aria-label="Close navigation" className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100"><X className="h-4 w-4" /></button>
              </div>
              <nav className="space-y-1">
                {navigation.map(({ label, href, icon: Icon }) => {
                  const active = href === "/c-panel" ? pathname === href : pathname.startsWith(href)
                  return <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${active ? "bg-[#eaf2ed] text-[#1B4332]" : "text-slate-600 hover:bg-slate-50"}`}><Icon className="h-4 w-4" />{label}</Link>
                })}
              </nav>
            </aside>
          </div>
        )}
        <main>{children}</main>
      </div>
    </div>
  )
}
