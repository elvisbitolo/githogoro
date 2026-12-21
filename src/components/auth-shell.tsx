"use client"

import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Briefcase, CheckCircle2, MessageSquare, ShieldCheck, Store } from "lucide-react"
import { LanguageToggle } from "@/components/LanguageToggle"
import { DarkModeToggle } from "@/components/dark-mode-toggle"
import { useTranslations } from "@/lib/i18n/context"

export function AuthShell({
  title,
  subtitle,
  children,
}: {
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
            sizes="50vw"
            quality={90}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#071E17]/95 via-[#123B2B]/85 to-[#123B2B]/55" />
          <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />

          <div className="relative z-10 flex items-center justify-between p-10">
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
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300/90">
              {t.landing.karibu}
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {t.site.tagline}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">{t.landing.heroDesc}</p>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {highlights.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md"
                >
                  <Icon className="h-5 w-5 text-amber-300" />
                  <p className="mt-3 text-sm font-medium leading-5 text-white/90">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 text-sm text-white/70">
              <ShieldCheck className="h-4 w-4 text-amber-300" />
              {t.auth.secureCommunity}
            </div>
          </div>
        </aside>

        <section className="relative flex flex-col">
          <div className="flex items-center justify-between px-5 py-5 sm:px-8">
            <Link href="/" className="inline-flex items-center gap-2.5 lg:hidden">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-700 text-white">
                <MessageSquare className="h-4 w-4" />
              </span>
              <span className="font-semibold">{t.site.name}</span>
            </Link>
            <div className="ml-auto flex items-center gap-1">
              <LanguageToggle />
              <DarkModeToggle />
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center px-5 pb-10 sm:px-8">
            <div className="w-full max-w-md rounded-3xl border border-zinc-200/80 bg-white/80 p-7 shadow-[0_24px_70px_-30px_rgba(6,32,23,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/80 sm:p-9">
              <div className="mb-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
                  {t.site.name}
                </p>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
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
