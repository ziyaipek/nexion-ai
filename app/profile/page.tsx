import Image from "next/image";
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

// Renkli etiketler için küçük bir bileşen
const SkillTag = ({
  color,
  text,
}: {
  color: "red" | "green" | "orange" | "blue";
  text: string;
}) => {
  const colorClasses = {
    red: "bg-red-100 text-red-700",
    green: "bg-green-100 text-green-700",
    orange: "bg-orange-100 text-orange-700",
    blue: "bg-blue-100 text-blue-700",
  };
  return (
    <div
      className={`flex items-center space-x-2 rounded-md px-3 py-1 ${colorClasses[color]}`}
    >
      <span className="h-2 w-2 rounded-full bg-current"></span>
      <span className="text-sm font-medium">{text}</span>
    </div>
  );
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ===== Header ===== */}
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

      {/* ===== Ana İçerik Alanı ===== */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* ===== Sol Sütun: Profil Kartı ===== */}
          <aside className="col-span-1">
            <div className="rounded-lg bg-white p-6 shadow-md">
              <h3 className="text-xs font-semibold uppercase text-gray-500">
                Profil
              </h3>
              <div className="mt-4 flex flex-col items-center">
                <Image
                  src="/pp.jpg" // Buraya kendi resim yolunuzu ekleyin
                  alt="Deniz Yılmaz"
                  width={96}
                  height={96}
                  className="rounded-full"
                />
                <h2 className="mt-3 text-xl font-bold text-gray-900">
                  Deniz Yılmaz
                </h2>
                <p className="mt-1 text-center text-sm text-gray-600">
                  İşletme / Konya Teknik Üniversitesi
                </p>
              </div>

              <hr className="my-6" />

              {/* Yetenekler */}
              <div>
                <h4 className="text-sm font-semibold text-gray-800">
                  Yetenekler & Beceriler
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  <SkillTag color="red" text="Problem Çözme" />
                  <SkillTag color="green" text="İletişim" />
                  <SkillTag color="orange" text="Sorumluluk Sahibi" />
                  <SkillTag color="blue" text="Ekip Ruhu" />
                </div>
              </div>

              <hr className="my-6" />

              {/* Profil Tamamlanma */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-800">
                    Profil Tamamlanma Durumu
                  </h4>
                  <span className="text-sm font-bold text-indigo-600">75%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-200">
                  <div
                    className="h-2 rounded-full bg-indigo-600"
                    style={{ width: "75%" }}
                  ></div>
                </div>
              </div>

              <button className="mt-8 w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-700">
                PROFİLİ DÜZENLE
              </button>
            </div>
          </aside>

          {/* ===== Sağ Sütun: Staj İlanları ===== */}
          <section className="col-span-1 lg:col-span-3">
            {/* Arama Çubuğu */}
            <div className="relative">
              <input
                type="text"
                placeholder="Filtrele veya Ara..."
                className="w-full rounded-lg border-black-300 py-3 pl-12 pr-4 text-sm text-black focus:border-indigo-500 focus:ring-indigo-500"
              />
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200">
                <SlidersHorizontal size={16} className="inline-block" /> Filters
              </button>
            </div>

            {/* İlan Başlığı ve Filtre */}
            <div className="mt-6">
              <h1 className="text-2xl font-bold text-gray-900">Staj İlanları</h1>
              <div className="mt-2 border-b-4 border-indigo-500" style={{width: '120px'}}></div>
            </div>

            {/* İlan Kartları */}
            <div className="mt-6 space-y-6">
              {/* Kart 1 */}
              <div className="overflow-hidden rounded-lg border-l-4 border-indigo-500 bg-white shadow-md">
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Yazılım Stajyeri - TechCo
                    </h3>
                    <button className="text-gray-400 hover:text-indigo-600">
                      <Settings size={20} />
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <span className="flex items-center text-sm text-gray-600">
                      <Building size={16} className="mr-1.5" /> TechCo
                    </span>
                    <span className="flex items-center text-sm text-gray-600">
                      <MapPin size={16} className="mr-1.5" /> Uzaktan
                    </span>
                    <span className="flex items-center text-sm text-gray-600">
                      <CalendarDays size={16} className="mr-1.5" /> Başvuru Son: 15 Mayıs
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">Python</span>
                       <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">SQL</span>
                       <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">AWS</span>
                    </div>
                    <button className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700">
                      HEMEN BAŞVUR
                    </button>
                  </div>
                </div>
              </div>

              {/* Kart 2 */}
              <div className="overflow-hidden rounded-lg border-l-4 border-green-500 bg-white shadow-md">
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Pazarlama Stajyeri - Global Market
                    </h3>
                    <button className="text-gray-400 hover:text-green-600">
                      <Globe size={20} />
                    </button>
                  </div>
                   <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <span className="flex items-center text-sm text-gray-600">
                      <Building size={16} className="mr-1.5" /> Global Market
                    </span>
                    <span className="flex items-center text-sm text-gray-600">
                      <MapPin size={16} className="mr-1.5" /> Uzaktan
                    </span>
                    <span className="flex items-center text-sm text-gray-600">
                      <CalendarDays size={16} className="mr-1.5" /> Başvuru Son: 20 Mayıs
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">Excel</span>
                       <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">Agile</span>
                       <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">Pazarlama</span>
                    </div>
                    <button className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700">
                      HEMEN BAŞVUR
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </section>
        </div>
      </main>
    </div>
  );
}