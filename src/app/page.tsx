import {
  ArrowRight,
  Bell,
  CheckCircle2,
  FileCheck2,
  MessageSquarePlus,
  Sparkles,
} from "lucide-react";
import {
  documentChecklists,
  slotSignals,
  userSlotReports,
  watchRules,
} from "@/lib/mock-data";
import type { ConfidenceLevel } from "@/lib/types";

const confidenceStyles: Record<ConfidenceLevel, string> = {
  high: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  medium: "bg-amber-50 text-amber-700 ring-amber-200",
  low: "bg-rose-50 text-rose-700 ring-rose-200",
};

const features = [
  {
    title: "Randevu alarmı",
    text: "Ülke, şehir, vize tipi ve tarih aralığına göre takip kuralı oluşturun.",
    icon: Bell,
  },
  {
    title: "Belge takibi",
    text: "Slot yakalandığında başvuru evraklarınızın hazır olduğundan emin olun.",
    icon: FileCheck2,
  },
  {
    title: "Topluluk sinyali",
    text: "Kullanıcıların gördüğü slotlar tekrar sayısı ve güven skoru ile incelenir.",
    icon: MessageSquarePlus,
  },
];

export default function Home() {
  const latestSignal = slotSignals[0];
  const checklist = documentChecklists[0];
  const completedDocuments = checklist.items.filter((item) => item.completed).length;
  const progressPercent = Math.round(
    (completedDocuments / checklist.items.length) * 100,
  );
  const pendingReports = userSlotReports.filter(
    (report) => report.status === "pending_review",
  ).length;
  const activeRules = watchRules.filter((rule) => rule.active).length;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-lg bg-slate-950 text-white">
              <Sparkles size={18} aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg font-semibold">Hızlı Vize</p>
              <p className="text-sm text-slate-500">Randevu ve hazırlık takibi</p>
            </div>
          </div>
          <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#urun" className="hover:text-slate-950">
              Ürün
            </a>
            <a href="#takip" className="hover:text-slate-950">
              Takip
            </a>
          </div>
          <a
            href="#takip"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <Bell size={16} aria-hidden="true" />
            Alarm kur
          </a>
        </nav>
      </header>

      <section className="border-b border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-20">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 size={16} aria-hidden="true" />
              Vize randevuları için güven skorlu alarm
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-6xl">
              Randevu açıldığında hazırlıksız yakalanmayın.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Hızlı Vize, randevu sinyallerini toplar, güven skoruyla sıralar,
              size uygun olanları bildirir ve belge hazırlığınızı aynı yerden takip eder.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#takip"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Takip başlat
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              <HeroStat label="Alarm" value="7/24" />
              <HeroStat label="Belge" value="5 adım" />
              <HeroStat label="Uyarı" value="Anlık" />
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/70">
            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Son sinyal
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                    {latestSignal.country} · {latestSignal.city}
                  </h2>
                </div>
                <span
                  className={`rounded-md px-2.5 py-1 text-sm font-semibold ring-1 ${confidenceStyles[latestSignal.confidenceLevel]}`}
                >
                  %{latestSignal.confidenceScore}
                </span>
              </div>
              <div className="grid gap-3 py-4 sm:grid-cols-3">
                <Metric label="Vize tipi" value={latestSignal.visaType} />
                <Metric
                  label="Tarih"
                  value={latestSignal.appointmentDate ?? "Belirsiz"}
                />
                <Metric label="Durum" value="İzleniyor" />
              </div>
              <p className="rounded-md bg-slate-50 p-4 text-sm leading-6 text-slate-600 ring-1 ring-slate-100">
                {latestSignal.rawText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="urun" className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase text-emerald-700">
                Hızlı takip
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-normal text-slate-950">
                Randevu ve belgeler tek ekranda.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              Önceliklerinizi seçin, uygun randevu ihtimalini görün ve başvuru
              dosyanızı eksiksiz hazırlayın.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
              >
                <div className="grid size-11 place-items-center rounded-md bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
                  <feature.icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="takip" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 lg:grid-cols-3 lg:px-10">
          <Panel title="Takip kuralı" icon={<Bell size={18} />}>
            <div className="space-y-3">
              <SelectLike label="Ülke" value="Almanya" />
              <SelectLike label="Şehir" value="İstanbul" />
              <SelectLike label="Vize tipi" value="Turistik" />
              <button className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800">
                Alarmı aç
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </Panel>

          <Panel title="Belge hazırlığı" icon={<FileCheck2 size={18} />}>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="font-semibold">
                  {checklist.country} · {checklist.visaType}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {completedDocuments}/{checklist.items.length} belge hazır
                </p>
              </div>
              <span className="rounded-md bg-emerald-50 px-2 py-1 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200">
                %{progressPercent}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-4 space-y-3">
              {checklist.items.slice(0, 3).map((item) => (
                <div key={item.id} className="flex gap-3 text-sm">
                  <CheckCircle2
                    size={17}
                    className={
                      item.completed
                        ? "mt-0.5 shrink-0 text-emerald-600"
                        : "mt-0.5 shrink-0 text-slate-300"
                    }
                    aria-hidden="true"
                  />
                  <span className="text-slate-700">{item.title}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Slot bildir" icon={<MessageSquarePlus size={18} />}>
            <p className="text-sm leading-6 text-slate-600">
              VFS, iDATA, X, Instagram veya Telegram’da gördüğünüz slotu gönderin.
              Tekrar eden bildirimlerde güven skoru yükselir.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <Metric label="Bildirim" value={`${userSlotReports.length}`} />
              <Metric label="İnceleme" value={`${pendingReports}`} />
              <Metric label="Aktif" value={`${activeRules}`} />
            </div>
            <button className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-50">
              Slot bildir
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </Panel>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 text-center sm:px-8 lg:px-10">
          <h2 className="text-3xl font-semibold tracking-normal">
            Randevu açıldığında hazır olun.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Alarm, belge listesi ve slot bildirimleri tek panelde birleşir.
          </p>
          <div className="mt-7 flex justify-center">
            <a
              href="#takip"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Takip başlat
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg font-semibold">Hızlı Vize</p>
              <p className="mt-1 text-sm text-slate-300">
                Resmi devlet kurumu değildir; randevu sinyalleri bilgilendirme amaçlıdır.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <a href="#" className="hover:text-white">
                Gizlilik
              </a>
              <a href="#" className="hover:text-white">
                KVKK
              </a>
              <a href="#" className="hover:text-white">
                İletişim
              </a>
            </div>
          </div>
          <p className="text-sm text-slate-400">
            © 2026 Hızlı Vize. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-slate-50 p-3 ring-1 ring-slate-100">
      <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
      <p className="mt-1 text-lg font-semibold text-slate-950">{value}</p>
    </div>
  );
}

function SelectLike({ label, value }: { label: string; value: string }) {
  return (
    <button className="flex min-h-14 flex-col items-start justify-center rounded-md border border-slate-200 bg-white px-4 text-left transition hover:border-slate-300 hover:bg-slate-50">
      <span className="text-xs font-semibold uppercase text-slate-500">
        {label}
      </span>
      <span className="mt-1 text-sm font-semibold text-slate-950">{value}</span>
    </button>
  );
}

function Panel({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-slate-500">{icon}</span>
        <h2 className="font-semibold">{title}</h2>
      </div>
      {children}
    </div>
  );
}
