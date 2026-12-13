import { BRAND_CONFIG } from '@/config/brand';
import { Trophy, Swords, Medal, User, ChevronRight, ShieldAlert, Flame } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-[100dvh] bg-zinc-950 text-zinc-100 flex flex-col max-w-md mx-auto w-full border-x border-zinc-900 relative pb-20">
      
      {/* Üst Mobil Uygulama Barı */}
      <header className="px-4 h-14 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/90 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-emerald-500 flex items-center justify-center font-black text-zinc-950 text-xs tracking-tighter">
            XI
          </div>
          <span className="font-black tracking-wider text-base text-white uppercase">
            {BRAND_CONFIG.name}
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
          <Link
            href="/tr"
            className="px-2 py-0.5 text-[11px] font-bold rounded bg-zinc-800 text-white"
          >
            TR
          </Link>
          <Link
            href="/en"
            className="px-2 py-0.5 text-[11px] font-bold rounded text-zinc-400 hover:text-white"
          >
            EN
          </Link>
        </div>
      </header>

      {/* Ana İçerik: Mobil Oyun Lobi Ekranı */}
      <main className="flex-1 px-4 pt-5 space-y-5">
        
        {/* Örnek Futbolcu Kartı Önizlemesi (FUT / FM Tarzı Keskin Kart) */}
        <section className="rounded-2xl bg-zinc-900 border border-zinc-800 p-4 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                YENİ KARİYER ADAYI
              </span>
              <h1 className="text-xl font-black tracking-tight text-white mt-0.5">
                18 YAŞ • ÇAYLAK SEZONU
              </h1>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-emerald-400 tabular-nums leading-none">
                65
              </div>
              <span className="text-[10px] font-bold text-zinc-500 uppercase">
                GENEL GÜÇ
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 text-center">
            <div className="bg-zinc-950/70 rounded-xl py-2.5 px-2 border border-zinc-800/60">
              <div className="text-xs font-black text-white tabular-nums">18 - 38</div>
              <div className="text-[10px] text-zinc-500 font-semibold mt-0.5">YAŞ DÖNGÜSÜ</div>
            </div>
            <div className="bg-zinc-950/70 rounded-xl py-2.5 px-2 border border-zinc-800/60">
              <div className="text-xs font-black text-white tabular-nums">20 SEZON</div>
              <div className="text-[10px] text-zinc-500 font-semibold mt-0.5">TAM KARİYER</div>
            </div>
            <div className="bg-zinc-950/70 rounded-xl py-2.5 px-2 border border-zinc-800/60">
              <div className="text-xs font-black text-emerald-400 tabular-nums">1v1</div>
              <div className="text-[10px] text-zinc-500 font-semibold mt-0.5">CANLI REKABET</div>
            </div>
          </div>
        </section>

        {/* Ana Oyun Modları (Dokunmatik Büyük Butonlar) */}
        <section className="space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 px-1">
            OYUN MODU SEÇ
          </div>

          {/* 1. Solo Kariyer */}
          <Link
            href="/tr/career/new"
            className="w-full p-4 rounded-2xl bg-emerald-500 active:scale-[0.99] transition flex items-center justify-between text-zinc-950 shadow-lg shadow-emerald-950/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-zinc-950/15 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-zinc-950" />
              </div>
              <div>
                <div className="font-black text-base tracking-tight">
                  SOLO KARİYER BAŞLAT
                </div>
                <div className="text-xs font-semibold text-zinc-900/80">
                  Mevkini seç, kulübüne imza at, efsane ol
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-950" />
          </Link>

          {/* 2. Özel 1v1 Kariyer Savaşı */}
          <Link
            href="/tr/multiplayer"
            className="w-full p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800/90 active:scale-[0.99] border border-zinc-800 transition flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-zinc-800 flex items-center justify-center">
                <Swords className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">
                  1v1 ÖZEL KARİYER SAVAŞI
                </div>
                <div className="text-xs text-zinc-400">
                  Oda koduyla arkadaşınla aynı anda yarış
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-500" />
          </Link>

          {/* 3. Dereceli Eşleşme */}
          <Link
            href="/tr/ranked"
            className="w-full p-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800/90 active:scale-[0.99] border border-zinc-800 transition flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-zinc-800 flex items-center justify-center">
                <Flame className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">
                  DERECELİ EŞLEŞME (RANKED)
                </div>
                <div className="text-xs text-zinc-400">
                  Rastgele rakibe karşı puan ve lig mücadelesi
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-500" />
          </Link>
        </section>

        {/* Puanlama Sistemi Özet Şeridi (Şeffaf Mekanik) */}
        <section className="rounded-2xl bg-zinc-900/60 border border-zinc-800/80 p-3.5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              RESMİ KARİYER PUANI KATSAYILARI
            </span>
            <ShieldAlert className="w-3.5 h-3.5 text-zinc-500" />
          </div>
          <div className="grid grid-cols-4 gap-1.5 text-center">
            <div className="bg-zinc-950 rounded-lg py-1.5 border border-zinc-800/80">
              <div className="text-xs font-black text-emerald-400 tabular-nums">+5</div>
              <div className="text-[9px] text-zinc-500 font-bold">GOL</div>
            </div>
            <div className="bg-zinc-950 rounded-lg py-1.5 border border-zinc-800/80">
              <div className="text-xs font-black text-emerald-400 tabular-nums">+3</div>
              <div className="text-[9px] text-zinc-500 font-bold">ASİST</div>
            </div>
            <div className="bg-zinc-950 rounded-lg py-1.5 border border-zinc-800/80">
              <div className="text-xs font-black text-amber-400 tabular-nums">+30</div>
              <div className="text-[9px] text-zinc-500 font-bold">ŞAMP. LİGİ</div>
            </div>
            <div className="bg-zinc-950 rounded-lg py-1.5 border border-zinc-800/80">
              <div className="text-xs font-black text-amber-400 tabular-nums">+50</div>
              <div className="text-[9px] text-zinc-500 font-bold">BALLON D'OR</div>
            </div>
          </div>
        </section>
      </main>

      {/* Sabit Mobil Alt Navigasyon Barı (Bottom Tab Bar) */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-zinc-950/95 backdrop-blur-md border-t border-zinc-900 h-16 px-2 flex items-center justify-around z-50">
        <Link
          href="/tr"
          className="flex flex-col items-center justify-center gap-1 text-emerald-400 py-1 px-3"
        >
          <Trophy className="w-5 h-5" />
          <span className="text-[10px] font-bold">Kariyer</span>
        </Link>
        <Link
          href="/tr/multiplayer"
          className="flex flex-col items-center justify-center gap-1 text-zinc-500 hover:text-zinc-200 py-1 px-3"
        >
          <Swords className="w-5 h-5" />
          <span className="text-[10px] font-semibold">1v1 Arena</span>
        </Link>
        <Link
          href="/tr/leaderboard"
          className="flex flex-col items-center justify-center gap-1 text-zinc-500 hover:text-zinc-200 py-1 px-3"
        >
          <Medal className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Sıralama</span>
        </Link>
        <Link
          href="/tr/profile"
          className="flex flex-col items-center justify-center gap-1 text-zinc-500 hover:text-zinc-200 py-1 px-3"
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Profil</span>
        </Link>
      </nav>
    </div>
  );
}