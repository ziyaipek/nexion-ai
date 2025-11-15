import Image from "next/image";
import {
  Star,
  Menu,
  Search,
  Settings,
  SlidersHorizontal,
  Globe,
  MapPin,
  CalendarDays,
  Briefcase,
  Building,
} from "lucide-react";

// ===== Header Bileşeni (Bir öncekiyle aynı) =====
// Not: Normalde bu ayrı bir 'layout.tsx' veya 'Header.tsx' dosyasına taşınır.
// MVP demo için burada tutmakta bir sakınca yok.
const Header = () => {
  return (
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
            Hesabım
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
  );
};

// ===== Ana Feedback Sayfası Bileşeni =====
export default function FeedbackPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* ===== Ana İçerik Alanı ===== */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* İçeriği ortalayan ve daraltan container */}
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold text-gray-900">
            Mülakat Değerlendirmeleri
          </h1>

          <div className="mt-8 space-y-6">
            {/* ===== Değerlendirme Kartı 1: Yazılım Stajyeri (Açık) ===== */}
            <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md">
              {/* Mavi İlerleme Çubuğu */}
              <div className="h-2 w-full bg-blue-500"></div>

              <div className="p-6 md:p-8">
                <h2 className="text-xl font-semibold text-gray-800">
                  Yazılım Stajyeri - TechCo
                </h2>
                <p className="mt-2 text-5xl font-bold text-gray-900">85/100</p>

                <hr className="my-6" />

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {/* Sol Sütun: Güçlü Yönler */}
                  <div>
                    <h3 className="text-base font-semibold text-gray-700">
                      Güçlü Yönler
                    </h3>
                    <ul className="mt-3 space-y-2">
                      <li className="flex items-center text-sm text-green-700">
                        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-green-500"></span>
                        Problem Çözme Yeteneği
                      </li>
                      <li className="flex items-center text-sm text-green-700">
                        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-green-500"></span>
                        Teknik Bilgi
                      </li>
                      <li className="flex items-center text-sm text-green-700">
                        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-green-500"></span>
                        İletişim Beceririleri
                      </li>
                    </ul>
                    <button className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700">
                      Gelişim Kaynakları
                    </button>
                  </div>

                  {/* Sağ Sütun: Geri Bildirim Detayları */}
                  <div>
                    <h3 className="text-base font-semibold text-gray-700">
                      Geri Bildirim Detayları
                    </h3>
                    <div className="mt-3 grid grid-cols-2 gap-4">
                      {/* Gözmak */}
                      <div>
                        <div className="flex items-center text-sm font-medium text-gray-600">
                          <Search size={16} className="mr-1.5 text-gray-400" />
                          Gözat
                        </div>
                        <ul className="mt-2 space-y-1">
                          <li>
                            <a
                              href="#"
                              className="text-sm text-blue-600 hover:underline"
                            >
                              Algoritma Bilgisi
                            </a>
                          </li>
                        </ul>
                      </div>
                      {/* Gelişime Açık Alanlar */}
                      <div>
                        <div className="flex items-center text-sm font-medium text-gray-600">
                          <span className="mr-1.5 h-2 w-2 rounded-full bg-red-500"></span>
                          Gelişime Açık Alanlar
                        </div>
                        <ul className="mt-2 space-y-1">
                          <li className="text-sm text-red-700">
                            İngilizce Seviyesi
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600">
                      Mülakat performansınız genel olarak iyiydi. Algoritma konularında pratik yapmanız ve ingilizce seviyenizi geliştirmeniz faydalı olacaktır.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ===== Değerlendirme Kartı 2: Pazarlama (Kapalı) ===== */}
            <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-600">
                Pazarlama Stajyeri - Global Market
              </h2>
              <button className="text-gray-500 hover:text-indigo-600">
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}