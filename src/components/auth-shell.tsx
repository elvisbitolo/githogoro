"use client"

import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Briefcase, CheckCircle2, ChevronRight, MessageSquare, ShieldCheck, Store } from "lucide-react"
import { LanguageToggle } from "@/components/LanguageToggle"
import { DarkModeToggle } from "@/components/dark-mode-toggle"
import { useTranslations } from "@/lib/i18n/context"

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string
  title: string
  subtitle: string
  children: ReactNode
}) {
  const { t } = useTranslations()

  const highlights = [
    { icon: MessageSquare, label: t.landing.featureChat },
    { icon: Briefcase, label: t.landing.featureJobs },
    { icon: Store, label: t.landing.featureBiz },
  ]

  return (
    <main className="min-h-dvh bg-[#FAF9F6] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="grid min-h-dvh lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <aside className="relative hidden overflow-hidden bg-[#123B2B] lg:flex lg:flex-col lg:justify-between">
          <Image
            src="/hero.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 0px, 45vw"
            quality={90}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(7,30,23,0.96)_0%,rgba(18,59,43,0.9)_52%,rgba(18,59,43,0.62)_100%)]" />
          <div className="absolute -left-28 top-1/4 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl" aria-hidden="true" />

          <div className="relative z-10 flex items-center justify-between gap-4 p-10">
            <Link href="/" className="inline-flex items-center gap-3 text-white">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/20 backdrop-blur">
                <MessageSquare className="h-5 w-5" />
              </span>
              <span className="text-xl font-semibold tracking-tight">{t.site.name}</span>
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85 backdrop-blur">
              <CheckCircle2 className="h-3.5 w-3.5 text-amber-300" />
              {t.auth.freeForResidents}
            </span>
          </div>

          <div className="relative z-10 max-w-xl px-10 pb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
              {t.landing.karibu}
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl">
              {t.site.tagline}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">{t.landing.heroDesc}</p>

            <div className="mt-9 grid gap-3">
              {highlights.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-300/15 text-amber-200">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-white/90">{label}</span>
                  <ChevronRight className="ml-auto h-4 w-4 text-white/40" />
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-2.5 text-sm text-white/70">
              <ShieldCheck className="h-4 w-4 text-amber-300" />
              {t.auth.secureCommunity}
            </div>
          </div>
        </aside>

        <section className="relative flex flex-col">
          <div className="flex items-center justify-between px-5 py-5 sm:px-8 lg:justify-end lg:px-10 lg:py-7">
            <Link href="/" className="inline-flex items-center gap-2.5 lg:hidden">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#123B2B] text-amber-300">
                <MessageSquare className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold sm:text-base">{t.site.name}</span>
            </Link>
            <div className="ml-auto flex items-center gap-1 lg:ml-0">
              <LanguageToggle />
              <DarkModeToggle />
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center px-4 pb-10 pt-2 sm:px-8 sm:pb-14 lg:px-10">
            <div className="w-full max-w-[520px] rounded-[28px] border border-zinc-200/80 bg-white/85 p-6 shadow-[0_30px_80px_-32px_rgba(6,32,23,0.38)] backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/85 sm:p-9">
              <div className="mb-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
                  {eyebrow ?? t.site.name}
                </p>
                <h1 className="mt-2 text-[28px] font-semibold leading-tight tracking-tight sm:text-3xl">{title}</h1>
                <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">{subtitle}</p>
              </div>
              {children}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
