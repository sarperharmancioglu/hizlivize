import { sources } from "./mock-data";
import type {
  ConfidenceLevel,
  RawSignal,
  SlotSignal,
  VisaCity,
  VisaCountry,
  VisaType,
} from "./types";

const countries: VisaCountry[] = [
  "Almanya",
  "Fransa",
  "Hollanda",
  "Italya",
  "Ispanya",
  "ABD",
  "Birlesik Krallik",
];

const cities: VisaCity[] = [
  "Istanbul",
  "Ankara",
  "Izmir",
  "Antalya",
  "Bursa",
  "Gaziantep",
];

const visaTypes: VisaType[] = [
  "Turistik",
  "Ticari",
  "Ogrenci",
  "Aile ziyareti",
  "Calisma",
  "Transit",
];

const normalize = (value: string) =>
  value
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c");

const findFirst = <T extends string>(items: T[], text: string, fallback: T): T => {
  const normalizedText = normalize(text);
  return (
    items.find((item) => normalizedText.includes(normalize(item))) ?? fallback
  );
};

const confidenceLevel = (score: number): ConfidenceLevel => {
  if (score >= 80) return "high";
  if (score >= 55) return "medium";
  return "low";
};

export function parseRawSignal(rawSignal: RawSignal): SlotSignal {
  const source = sources.find((item) => item.id === rawSignal.sourceId);
  const text = rawSignal.rawText;
  const country = findFirst(countries, text, "Almanya");
  const city = findFirst(cities, text, "Istanbul");
  const visaType = findFirst(visaTypes, text, "Turistik");
  const hasStrongIntent = /slot|randevu|acildi|musait|teyit/i.test(
    normalize(text),
  );
  const sourceReliability = source?.reliability ?? 50;
  const confidenceScore = Math.min(
    98,
    Math.max(35, sourceReliability + (hasStrongIntent ? 8 : -12)),
  );

  return {
    id: `parsed-${rawSignal.id}`,
    country,
    city,
    visaType,
    detectedAt: rawSignal.detectedAt,
    sourceId: rawSignal.sourceId,
    sourceName: source?.name ?? "Bilinmeyen kaynak",
    confidenceScore,
    confidenceLevel: confidenceLevel(confidenceScore),
    rawText: rawSignal.rawText,
    sourceUrl: rawSignal.sourceUrl,
    status: confidenceScore >= 80 ? "new" : "watching",
  };
}

export function dedupeKey(signal: SlotSignal) {
  return [
    signal.country,
    signal.city,
    signal.visaType,
    signal.appointmentDate ?? "unknown-date",
    signal.sourceId,
  ]
    .map(normalize)
    .join(":");
}
