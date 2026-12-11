import { useTranslations } from 'next-intl';
import { BRAND_CONFIG } from '@/config/brand';
import { Trophy, Users, Shield, ArrowRight, Globe } from 'lucide-react';
import Link from 'next/link';

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Üst Menü */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="font-bold tracking-wider text-lg text-white">
              {BRAND_CONFIG.name}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/tr"
              className="text-xs font-medium px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" /> TR
            </Link>
            <Link
              href="/en"
              className="text-xs font-medium px-2.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300"
            >
              EN
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Bölümü */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-3xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t('hero.badge')}
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {t('hero.title')}
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10">
              {t('hero.startSolo')}
              <ArrowRight className="w-4 h-4" />
            </button>

            <button className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-semibold text-sm transition flex items-center justify-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              {t('hero.startBattle')}
            </button>
          </div>

          {/* 3 Oyun Modu Kartı */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 text-left">
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-2">
              <Trophy className="w-5 h-5 text-emerald-400" />
              <h3 className="font-semibold text-white text-sm">18 - 38 Yaş Kariyer</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Her sezon antrenman ve oyun tarzını seç, sakatlıkları yönet, kupalar kazan.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-2">
              <Users className="w-5 h-5 text-emerald-400" />
              <h3 className="font-semibold text-white text-sm">Asenkron 1v1 Savaş</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Arkadaşınla oda kur, kararlarını ver ve çık; rakibin oynadığında sezon çözümlensin.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-2">
              <Shield className="w-5 h-5 text-emerald-400" />
              <h3 className="font-semibold text-white text-sm">Deterministik Motor</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Sunucu doğrulamalı adil istatistikler, Ballon d'Or yarışları ve Dünya Kupası.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}