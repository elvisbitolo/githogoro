"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Compass,
  Globe2,
  HeartHandshake,
  MapPin,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Store,
  Users,
  Zap,
} from "lucide-react"
import { LanguageToggle } from "@/components/LanguageToggle"
import { DarkModeToggle } from "@/components/dark-mode-toggle"
import { useTranslations } from "@/lib/i18n/context"

interface Stats {
  residents: number
  jobs: number
  businesses: number
  activeUsers: number
}

const features = [
  {
    icon: MessageCircle,
    title: "Community conversations",
    description: "Connect with neighbours, share useful information and take part in conversations that matter locally.",
    href: "/news",
    link: "See community updates",
  },
  {
    icon: BriefcaseBusiness,
    title: "Local opportunities",
    description: "Discover job openings, share opportunities and help talent find its next step close to home.",
    href: "/jobs",
    link: "Explore jobs",
  },
  {
    icon: Store,
    title: "Businesses around you",
    description: "Find local services, discover neighbourhood businesses and support people building in Githogoro.",
    href: "/businesses",
    link: "Discover businesses",
  },
  {
    icon: Compass,
    title: "Buy, sell and exchange",
    description: "Explore the community marketplace and find useful goods and services from people nearby.",
    href: "/marketplace",
    link: "Visit marketplace",
  },
  {
    icon: CalendarDays,
    title: "Events and activities",
    description: "Keep up with upcoming activities and find more ways to participate in community life.",
    href: "/events",
    link: "View events",
  },
  {
    icon: ShieldCheck,
    title: "A more connected community",
    description: "A shared digital space designed to make local information and community participation easier.",
    href: "/signup",
    link: "Become a member",
  },
]

const steps = [
  {
    number: "01",
    icon: Users,
    title: "Create your account",
    description: "Sign up with your details to get started on Githogoro.",
  },
  {
    number: "02",
    icon: MessageSquare,
    title: "Find your place",
    description: "Explore community updates, local services, jobs and marketplace listings.",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "Stay connected",
    description: "Take part, share useful information and help the community grow.",
  },
]

const quickLinks = [
  { label: "Community updates", href: "/news" },
  { label: "Find jobs", href: "/jobs" },
  { label: "Local businesses", href: "/businesses" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Events", href: "/events" },
]

export default function LandingPage() {
  const { t } = useTranslations()
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    let active = true

    fetch("/api/stats")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load community statistics")
        return response.json()
      })
      .then((data: Stats) => {
        if (active) setStats(data)
      })
      .catch(() => {
        if (active) setStats(null)
      })

    return () => {
      active = false
    }
  }, [])

  const statItems = stats
    ? [
        { label: "Community members", value: stats.residents },
        { label: "Job opportunities", value: stats.jobs },
        { label: "Local businesses", value: stats.businesses },
        { label: "Active members", value: stats.activeUsers },
      ].filter((item) => Number.isFinite(item.value) && item.value > 0)
    : []

  return (
    <main className="min-h-dvh overflow-hidden bg-[#FAF9F6] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-[#FAF9F6]/90 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Githogoro home" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-800 text-white shadow-lg shadow-emerald-950/15">
              <MessageSquare className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-lg font-bold leading-tight tracking-tight">{t.site.name}</span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700 sm:block dark:text-emerald-400">
                Our community, connected
              </span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            <a href="#features" className="text-sm font-medium text-zinc-600 transition-colors hover:text-emerald-800 dark:text-zinc-300 dark:hover:text-emerald-400">Explore</a>
            <a href="#about" className="text-sm font-medium text-zinc-600 transition-colors hover:text-emerald-800 dark:text-zinc-300 dark:hover:text-emerald-400">About</a>
            <a href="#how-it-works" className="text-sm font-medium text-zinc-600 transition-colors hover:text-emerald-800 dark:text-zinc-300 dark:hover:text-emerald-400">How it works</a>
            <Link href="/news" className="text-sm font-medium text-zinc-600 transition-colors hover:text-emerald-800 dark:text-zinc-300 dark:hover:text-emerald-400">Updates</Link>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageToggle />
            <DarkModeToggle />
            <Link href="/login" className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 sm:inline-flex dark:text-zinc-200 dark:hover:bg-zinc-800">
              {t.nav.login}
            </Link>
            <Link href="/signup" className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-800 px-4 text-sm font-semibold text-white shadow-md shadow-emerald-950/15 transition-all hover:-translate-y-0.5 hover:bg-emerald-900 sm:px-5">
              <span className="hidden sm:inline">{t.nav.getStarted}</span>
              <span className="sm:hidden">Join</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative isolate min-h-[690px] overflow-hidden bg-[#123D2E] text-white sm:min-h-[740px]">
        <div className="absolute inset-0 -z-20">
          <Image
            src="/hero.webp"
            alt="A view across the Githogoro neighbourhood"
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover object-[58%_70%] sm:object-[center_82%]"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,31,23,0.96)_0%,rgba(7,43,31,0.88)_48%,rgba(7,43,31,0.46)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(4,25,19,0.88)_0%,transparent_48%,rgba(4,25,19,0.22)_100%)]" />
        <div className="mx-auto flex min-h-[610px] max-w-7xl items-center px-4 pb-20 pt-24 sm:min-h-[650px] sm:px-6 sm:pb-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-50 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_0_4px_rgba(251,191,36,0.15)]" />
              Githogoro · Our digital community
            </div>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              One village.
              <span className="block text-amber-400">One community.</span>
              One connection.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-emerald-50/90 sm:text-xl">
              Your digital home for Githogoro. Connect with neighbours, discover local jobs and businesses, explore community updates and stay close to what is happening around you.
            </p>
            <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row">
              <Link href="/signup" className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-amber-500 px-7 text-base font-bold text-[#17251D] shadow-xl shadow-black/20 transition-all hover:-translate-y-1 hover:bg-amber-400">
                Join the community <ArrowRight className="h-5 w-5" />
              </Link>
              <a href="#features" className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/10 px-7 text-base font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20">
                Explore Githogoro <ChevronRight className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-emerald-50/80">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-amber-400" /> Built around our community</span>
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-amber-400" /> Githogoro, Nairobi</span>
            </div>
          </div>
        </div>
        {statItems.length > 0 && (
          <div className="border-t border-white/15 bg-[#08291F]/65 backdrop-blur-lg">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 py-6 sm:grid-cols-4 sm:px-6 lg:px-8">
              {statItems.map((item) => (
                <div key={item.label} className="text-center sm:text-left">
                  <p className="text-2xl font-bold text-amber-400 sm:text-3xl">{item.value.toLocaleString()}</p>
                  <p className="mt-1 text-xs font-medium text-emerald-50/75 sm:text-sm">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="border-b border-emerald-100 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"><Globe2 className="h-5 w-5" /></span>
            <div>
              <p className="font-semibold">Rooted in Githogoro. Open to our people everywhere.</p>
              <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">A shared space for residents, neighbours and people connected to the village.</p>
            </div>
          </div>
          <Link href="/signup" className="shrink-0 text-sm font-bold text-emerald-800 hover:text-emerald-600 dark:text-emerald-300">
            Become a member <ArrowRight className="ml-1 inline h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="features" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-400">Explore the platform</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">A little closer to everything that matters.</h2>
            <p className="mt-5 text-base leading-7 text-zinc-600 sm:text-lg dark:text-zinc-400">Useful local information, opportunities and connections — brought together in one place for the Githogoro community.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <article key={feature.title} className="group relative flex min-h-[260px] flex-col rounded-3xl border border-zinc-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-800">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800 transition-colors group-hover:bg-emerald-800 group-hover:text-white dark:bg-emerald-900/40 dark:text-emerald-300 dark:group-hover:bg-emerald-700"><Icon className="h-5 w-5" /></span>
                    <span className="text-xs font-bold tracking-widest text-zinc-300 dark:text-zinc-700">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-zinc-900 dark:text-white">{feature.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{feature.description}</p>
                  <Link href={feature.href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 transition-all group-hover:gap-3 dark:text-emerald-300">
                    {feature.link} <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-[#F0F4EF] py-20 dark:bg-zinc-900/70 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-400">Our village. Our pride. Our future.</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-5xl dark:text-white">More than a place. <span className="text-emerald-800 dark:text-emerald-400">A community.</span></h2>
            <p className="mt-6 text-base leading-8 text-zinc-600 dark:text-zinc-300">Githogoro is a digital meeting point for the people, businesses and everyday life of Githogoro. It is designed to make it easier to find useful local information, discover opportunities and stay connected with the people around us.</p>
            <p className="mt-4 text-base leading-8 text-zinc-600 dark:text-zinc-300">Whether you live here today or carry a connection to Githogoro from somewhere else, you can be part of a community that shares knowledge, supports local enterprise and looks out for one another.</p>
            <Link href="/signup" className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-emerald-800 px-6 text-sm font-bold text-white shadow-lg shadow-emerald-950/10 transition-all hover:-translate-y-0.5 hover:bg-emerald-900">Be part of it <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-emerald-200/60 blur-2xl dark:bg-emerald-900/20" />
            <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-emerald-950/10 dark:border-zinc-800">
              <Image src="/hero.jpg" alt="Homes and neighbourhood life in Githogoro" width={1000} height={760} className="h-[360px] w-full object-cover sm:h-[470px]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09271D]/90 to-transparent p-7 pt-20 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Githogoro, Nairobi</p>
                <p className="mt-2 text-2xl font-bold">Our village. Our shared future.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-400">Getting started is simple</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Your community is three steps away.</h2>
            <p className="mt-5 text-zinc-600 dark:text-zinc-400">Create an account, explore what is happening and join the conversation.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.number} className="relative rounded-3xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-800 text-white"><Icon className="h-6 w-6" /></span>
                    <span className="text-4xl font-black tracking-tight text-emerald-100 dark:text-emerald-950">{step.number}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#123D2E] px-6 py-16 text-center text-white shadow-2xl shadow-emerald-950/15 sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[50px] border-white/5" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[60px] border-amber-400/10" />
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-50"><Zap className="h-4 w-4 text-amber-400" /> The community starts with you</span>
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl">Your people. Your place. Your community.</h2>
            <p className="mt-5 text-base leading-7 text-emerald-50/85 sm:text-lg">Join Githogoro and help build a more informed, supportive and connected neighbourhood.</p>
            <Link href="/signup" className="mt-8 inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-amber-500 px-8 text-base font-bold text-[#17251D] shadow-xl transition-all hover:-translate-y-1 hover:bg-amber-400">Create your account <ArrowRight className="h-5 w-5" /></Link>
            <p className="mt-4 text-xs text-emerald-100/65">Already a member? <Link href="/login" className="font-semibold text-white underline decoration-amber-400 underline-offset-4">Sign in here</Link>.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="col-span-2 sm:col-span-1">
              <Link href="/" className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-white"><MessageSquare className="h-5 w-5" /></span>
                <span className="text-lg font-bold">{t.site.name}</span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500 dark:text-zinc-400">A digital home for Githogoro — connecting neighbours, local opportunities and the businesses that make our community.</p>
            </div>
            <div>
              <h3 className="text-sm font-bold">Explore</h3>
              <ul className="mt-4 space-y-3">
                {quickLinks.map((item) => <li key={item.href}><Link href={item.href} className="text-sm text-zinc-500 transition-colors hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300">{item.label}</Link></li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold">Your account</h3>
              <ul className="mt-4 space-y-3">
                <li><Link href="/signup" className="text-sm text-zinc-500 hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300">Create an account</Link></li>
                <li><Link href="/login" className="text-sm text-zinc-500 hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300">Sign in</Link></li>
                <li><Link href="/privacy" className="text-sm text-zinc-500 hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300">Privacy policy</Link></li>
                <li><Link href="/terms" className="text-sm text-zinc-500 hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300">Terms of service</Link></li>
                <li><Link href="/data-deletion" className="text-sm text-zinc-500 hover:text-emerald-800 dark:text-zinc-400 dark:hover:text-emerald-300">Data deletion</Link></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-sm font-bold">The Developer</h3>
              <div className="mt-4">
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">Designed &amp; Developed by</p>
                <a href="https://elvis-bitolo.vercel.app/" rel="author" target="_blank" className="mt-1 inline-flex items-center gap-1 text-base font-bold text-emerald-800 transition-colors hover:text-emerald-600 dark:text-emerald-300 dark:hover:text-emerald-200">
                  Elvis Bitolo <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Web Developer · Nairobi, Kenya</p>
                <div className="mt-3 flex items-center gap-3">
                  <a href="https://github.com/elvisbitolo" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-zinc-500 underline-offset-4 transition-colors hover:text-emerald-700 hover:underline dark:text-zinc-400 dark:hover:text-emerald-300">GitHub</a>
                  <a href="https://linkedin.com/in/elvis-bitolo/" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-zinc-500 underline-offset-4 transition-colors hover:text-emerald-700 hover:underline dark:text-zinc-400 dark:hover:text-emerald-300">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center gap-3 border-t border-zinc-100 pt-6 text-center text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:text-left dark:border-zinc-800 dark:text-zinc-500">
            <p>© {new Date().getFullYear()} {t.site.name}. {t.landing.footer}</p>
            <p>Made for the people of Githogoro.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
