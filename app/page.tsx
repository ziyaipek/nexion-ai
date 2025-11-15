// app/page.tsx
import Image from 'next/image'
import {
  Star,
  Menu,
  Search,
  SlidersHorizontal,
  Settings,
  Globe,
  MapPin,
  CalendarDays,
  Briefcase,
  Building,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Image
                  src="/nexion.png" // Buraya kendi resim yolunuzu ekleyin
                  alt="Deniz Yılmaz"
                  width={96}
                  height={96}
                />
            </div>
            <nav className="hidden items-center space-x-6 md:flex">
              <a
                href="/"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Anasayfa
              </a>
              <a
                href="#"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Şirketler
              </a>
              <a
                href="#"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Üniversiteler
              </a>
              <a
                href="/feedback"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Geri Bildirim
              </a>
              <a
                href="/profile"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Profil
              </a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
              Giriş Yap / Kaydol
            </button>
            <button className="text-gray-500 hover:text-gray-700">
              <Star size={20} />
            </button>
            <button className="text-gray-500 hover:text-gray-700">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>
      <section className="relative h-[380px] md:h-[420px] flex items-center">
        <div className="absolute inset-0">
          <div className="w-full h-full bg-[url('/hero.jpg')] bg-center bg-cover filter brightness-75"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-3">Geleceğe Köprü: Nitelikli Stajlar</h1>
          <p className="text-lg md:text-xl mb-6">Fırsat eşitliği, şeffaflık ve online deneyim.</p>
          <button className="px-6 py-3 bg-orange-500 rounded text-white font-semibold">Keşfet</button>
        </div>
      </section>

      <section className="bg-white py-12 text-black">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="mx-auto w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-2xl">↑</div>
            <p className="mt-4 font-medium">Erişim</p>
          </div>
          <div>
            <div className="mx-auto w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center text-2xl">✔</div>
            <p className="mt-4 font-medium">Şeffaflık</p>
          </div>
          <div>
            <div className="mx-auto w-20 h-20 rounded-full bg-violet-100 flex items-center justify-center text-2xl">⨁</div>
            <p className="mt-4 font-medium">Online Deneyim</p>
          </div>
        </div>
      </section>
    </main>
  )
}
