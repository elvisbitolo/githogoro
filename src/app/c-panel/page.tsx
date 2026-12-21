"use client"

import { useCallback, useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import {
  Activity, AlertTriangle, ArrowRight, ArrowUpRight, BellRing, BriefcaseBusiness,
  Building2, CalendarDays, CheckCircle2, Clock3, FileText, MapPin, MessageSquare,
  Package, RefreshCw, ShieldAlert, ShieldCheck, TrendingUp, Users,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface Stats {
  users: number
  jobs: number
  messages: number
  businesses: number
  alerts: number
  events: number
  bundles: number
  places: number
  videos: number
  recentUsers: number
  recentMessages: number
}

const shortcuts = [
  { label: "Manage members", detail: "Roles, access and accounts", href: "/c-panel/users", icon: Users },
  { label: "Review reports", detail: "Resolve community reports", href: "/c-panel/reports", icon: ShieldAlert },
  { label: "Moderate the feed", detail: "Keep conversations healthy", href: "/c-panel/feed-moderation", icon: MessageSquare },
  { label: "Approve places", detail: "Review local place submissions", href: "/c-panel/places", icon: MapPin },
  { label: "Business directory", detail: "Review business listings", href: "/c-panel/businesses", icon: Building2 },
  { label: "Content library", detail: "Manage community content", href: "/c-panel/content", icon: FileText },
]

const number = (value?: number) => new Intl.NumberFormat("en").format(value ?? 0)

export default function AdminPanelPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [alertOpen, setAlertOpen] = useState(false)
  const [alertTitle, setAlertTitle] = useState("")
  const [alertBody, setAlertBody] = useState("")
  const [alertSending, setAlertSending] = useState(false)
  const [announceOpen, setAnnounceOpen] = useState(false)
  const [announceTitle, setAnnounceTitle] = useState("")
  const [announceMessage, setAnnounceMessage] = useState("")
  const [announceSending, setAnnounceSending] = useState(false)
  const [feedback, setFeedback] = useState("")

  const loadDashboard = useCallback(async () => {
    setLoading(true)
    setLoadError("")
    try {
      const response = await fetch("/api/admin/stats", { cache: "no-store" })
      if (!response.ok) throw new Error("Dashboard data could not be loaded.")
      setStats(await response.json())
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    createClient().auth.getUser().then(({ data }) => {
      if (active && data.user) setUserEmail(data.user.email || data.user.phone || "")
    }).catch(() => undefined)
    loadDashboard()
    return () => { active = false }
  }, [loadDashboard])

  const handleBroadcast = async () => {
    if (!alertTitle.trim() || !alertBody.trim()) return
    setAlertSending(true)
    setFeedback("")
    try {
      const response = await fetch("/api/alerts", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: alertTitle.trim(), type: "emergency", alertBody: alertBody.trim() }),
      })
      if (!response.ok) throw new Error("The emergency alert could not be sent.")
      setAlertOpen(false); setAlertTitle(""); setAlertBody("")
      setFeedback("Emergency alert sent successfully.")
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Unable to send alert.")
    } finally { setAlertSending(false) }
  }

  const handleAnnouncement = async () => {
    if (!announceTitle.trim() || !announceMessage.trim()) return
    setAnnounceSending(true)
    setFeedback("")
    try {
      const response = await fetch("/api/admin/announcements", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: announceTitle.trim(), message: announceMessage.trim(), type: "general" }),
      })
      if (!response.ok) throw new Error("The announcement could not be published.")
      setAnnounceOpen(false); setAnnounceTitle(""); setAnnounceMessage("")
      setFeedback("Community announcement published.")
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Unable to publish announcement.")
    } finally { setAnnounceSending(false) }
  }

  const metrics = [
    { label: "Community members", value: stats?.users, note: `+${number(stats?.recentUsers)} this week`, icon: Users, tone: "emerald", href: "/c-panel/users" },
    { label: "Conversations", value: stats?.messages, note: `+${number(stats?.recentMessages)} this week`, icon: MessageSquare, tone: "blue", href: "/c-panel/moderation" },
    { label: "Local businesses", value: stats?.businesses, note: "Directory listings", icon: Building2, tone: "violet", href: "/c-panel/businesses" },
    { label: "Community jobs", value: stats?.jobs, note: "Opportunities shared", icon: BriefcaseBusiness, tone: "amber", href: "/c-panel/analytics" },
    { label: "Events", value: stats?.events, note: "Community activities", icon: CalendarDays, tone: "cyan", href: "/c-panel/analytics" },
    { label: "Places", value: stats?.places, note: "Local discoveries", icon: MapPin, tone: "rose", href: "/c-panel/places" },
    { label: "Marketplace bundles", value: stats?.bundles, note: "Shared offers", icon: Package, tone: "orange", href: "/c-panel/analytics" },
    { label: "Alerts", value: stats?.alerts, note: "Community notices", icon: BellRing, tone: "red", href: "/c-panel/analytics" },
  ]
  const toneStyles: Record<string, string> = {
    emerald: "bg-emerald-50 text-emerald-700", blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700", amber: "bg-amber-50 text-amber-700",
    cyan: "bg-cyan-50 text-cyan-700", rose: "bg-rose-50 text-rose-700",
    orange: "bg-orange-50 text-orange-700", red: "bg-red-50 text-red-700",
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 lg:px-9">
      <section className="relative mb-7 overflow-hidden rounded-[26px] bg-[#173c2d] px-6 py-7 text-white shadow-[0_18px_50px_-30px_rgba(23,60,45,.65)] sm:px-8 sm:py-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-2 -top-12 h-52 w-52 rounded-full border border-white/10" />
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.17em] text-emerald-100"><ShieldCheck className="h-3.5 w-3.5" /> Administrator workspace</div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Good to see you.</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-emerald-100/75">Your community at a glance. Monitor activity, support members and keep Githogoro moving forward.</p>
            {userEmail && <p className="mt-4 text-xs font-medium text-white/55">{userEmail}</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => setAnnounceOpen(true)} className="h-10 rounded-xl bg-white px-4 text-xs font-bold text-[#173c2d] hover:bg-emerald-50"><BellRing className="mr-2 h-4 w-4" /> Announcement</Button>
            <Button onClick={() => setAlertOpen(true)} variant="outline" className="h-10 rounded-xl border-white/25 bg-white/5 px-4 text-xs font-bold text-white hover:bg-white/10 hover:text-white"><AlertTriangle className="mr-2 h-4 w-4" /> Emergency alert</Button>
          </div>
        </div>
      </section>

      {feedback && <div role="status" className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"><CheckCircle2 className="h-4 w-4" />{feedback}<button onClick={() => setFeedback("")} className="ml-auto text-xs underline">Dismiss</button></div>}

      <div className="mb-3 flex items-end justify-between gap-3">
        <div><p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#2D6A4F]">Community pulse</p><h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">Platform overview</h2></div>
        <button onClick={loadDashboard} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm hover:bg-slate-50 disabled:opacity-50"><RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh</button>
      </div>
      {loadError && <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"><span>{loadError}</span><button onClick={loadDashboard} className="font-bold underline">Try again</button></div>}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, note, icon: Icon, tone, href }) => (
          <Link key={label} href={href} className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_12px_-8px_rgba(15,23,42,.18)] transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-5">
            <div className="mb-4 flex items-center justify-between"><span className={`grid h-9 w-9 place-items-center rounded-xl ${toneStyles[tone]}`}><Icon className="h-[17px] w-[17px]" /></span><ArrowUpRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-[#2D6A4F]" /></div>
            <p className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px]">{loading ? <span className="inline-block h-7 w-16 animate-pulse rounded-md bg-slate-100" /> : number(value)}</p>
            <p className="mt-1 text-xs font-bold text-slate-700">{label}</p><p className="mt-1 text-[10px] text-slate-400">{note}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-5 xl:grid-cols-[1.35fr_.85fr]">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_12px_-8px_rgba(15,23,42,.18)] sm:p-6">
          <div className="mb-5 flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#2D6A4F]">Get things done</p><h2 className="mt-1 text-base font-extrabold text-slate-900">Quick actions</h2></div><span className="rounded-lg bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-500">Admin tools</span></div>
          <div className="grid gap-2 sm:grid-cols-2">
            {shortcuts.map(({ label, detail, href, icon: Icon }) => <Link key={href} href={href} className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3.5 transition-colors hover:border-emerald-100 hover:bg-emerald-50/50"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600 transition-colors group-hover:bg-[#1B4332] group-hover:text-white"><Icon className="h-4 w-4" /></span><span className="min-w-0 flex-1"><span className="block text-xs font-bold text-slate-800">{label}</span><span className="mt-0.5 block truncate text-[10px] text-slate-400">{detail}</span></span><ArrowRight className="h-3.5 w-3.5 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2D6A4F]" /></Link>)}
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Link href="/c-panel/analytics" className="flex items-center justify-between rounded-xl bg-[#f1f6f2] px-4 py-3 text-xs font-bold text-[#1B4332] hover:bg-[#e7f0e9]"><span className="flex items-center gap-2"><TrendingUp className="h-4 w-4" /> View analytics</span><ArrowUpRight className="h-3.5 w-3.5" /></Link>
            <Link href="/c-panel/audit-log" className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs font-bold text-slate-600 hover:bg-slate-100"><span className="flex items-center gap-2"><Clock3 className="h-4 w-4" /> Review audit trail</span><ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_3px_12px_-8px_rgba(15,23,42,.18)] sm:p-6">
          <div className="mb-5"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#2D6A4F]">Infrastructure</p><h2 className="mt-1 text-base font-extrabold text-slate-900">System status</h2><p className="mt-1 text-xs text-slate-400">Live checks from the admin workspace</p></div>
          <div className="space-y-4">
            <div className="flex items-center justify-between"><span className="flex items-center gap-2.5 text-xs font-semibold text-slate-600"><span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-700"><Activity className="h-4 w-4" /></span>Dashboard API</span><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${stats && !loadError ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{loading ? "Checking" : stats && !loadError ? "Responding" : "Needs attention"}</span></div>
            <div className="flex items-center justify-between"><span className="flex items-center gap-2.5 text-xs font-semibold text-slate-600"><span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-700"><ShieldCheck className="h-4 w-4" /></span>Admin access</span><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">Verified</span></div>
            <div className="flex items-center justify-between"><span className="flex items-center gap-2.5 text-xs font-semibold text-slate-600"><span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-50 text-violet-700"><Package className="h-4 w-4" /></span>Data services</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500">Supabase</span></div>
          </div>
          <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5"><div className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /><p className="text-[11px] leading-5 text-slate-500">Administrative actions are restricted to verified staff accounts. Changes should be reviewed through the audit trail.</p></div></div>
        </section>
      </div>

      <div className="mt-7 flex flex-col justify-between gap-2 border-t border-slate-200/80 pt-5 text-[10px] text-slate-400 sm:flex-row sm:items-center"><span>Githogoro Community · Control centre</span><span className="flex items-center gap-1.5"><ShieldCheck className="h-3 w-3" /> Protected administrative area</span></div>

      <Dialog open={alertOpen} onOpenChange={setAlertOpen}>
        <DialogContent className="border-slate-200 bg-white text-slate-900 sm:rounded-2xl">
          <DialogHeader><DialogTitle className="flex items-center gap-2 text-red-700"><AlertTriangle className="h-5 w-5" /> Broadcast emergency alert</DialogTitle></DialogHeader>
          <p className="text-xs leading-5 text-slate-500">This sends an urgent notification to the community. Use only for genuine safety or service emergencies.</p>
          <div className="space-y-3">
            <div><label className="mb-1.5 block text-xs font-semibold text-slate-600">Alert title</label><Input value={alertTitle} onChange={e => setAlertTitle(e.target.value)} maxLength={120} placeholder="What is happening?" /></div>
            <div><label className="mb-1.5 block text-xs font-semibold text-slate-600">Message</label><textarea value={alertBody} onChange={e => setAlertBody(e.target.value)} maxLength={2000} rows={4} placeholder="Provide clear instructions and relevant details..." className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-red-300 focus:ring-2 focus:ring-red-100" /></div>
            <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setAlertOpen(false)}>Cancel</Button><Button variant="destructive" onClick={handleBroadcast} disabled={alertSending || !alertTitle.trim() || !alertBody.trim()}>{alertSending ? "Sending..." : "Send emergency alert"}</Button></div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={announceOpen} onOpenChange={setAnnounceOpen}>
        <DialogContent className="border-slate-200 bg-white text-slate-900 sm:rounded-2xl">
          <DialogHeader><DialogTitle className="flex items-center gap-2 text-[#1B4332]"><BellRing className="h-5 w-5" /> Community announcement</DialogTitle></DialogHeader>
          <p className="text-xs leading-5 text-slate-500">Share an update with members. Keep the title clear and the message useful.</p>
          <div className="space-y-3">
            <div><label className="mb-1.5 block text-xs font-semibold text-slate-600">Title</label><Input value={announceTitle} onChange={e => setAnnounceTitle(e.target.value)} maxLength={120} placeholder="Announcement title..." /></div>
            <div><label className="mb-1.5 block text-xs font-semibold text-slate-600">Message</label><textarea value={announceMessage} onChange={e => setAnnounceMessage(e.target.value)} maxLength={3000} rows={4} placeholder="Write your community update..." className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100" /></div>
            <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setAnnounceOpen(false)}>Cancel</Button><Button onClick={handleAnnouncement} disabled={announceSending || !announceTitle.trim() || !announceMessage.trim()} className="bg-[#1B4332] hover:bg-[#2D6A4F]">{announceSending ? "Publishing..." : "Publish announcement"}</Button></div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
