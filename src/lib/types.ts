export type VisaCountry =
  | "Almanya"
  | "Fransa"
  | "Hollanda"
  | "Italya"
  | "Ispanya"
  | "ABD"
  | "Birlesik Krallik";

export type VisaCity =
  | "Istanbul"
  | "Ankara"
  | "Izmir"
  | "Antalya"
  | "Bursa"
  | "Gaziantep";

export type VisaType =
  | "Turistik"
  | "Ticari"
  | "Ogrenci"
  | "Aile ziyareti"
  | "Calisma"
  | "Transit";

export type SourceType =
  | "manual"
  | "telegram"
  | "instagram_signal"
  | "official_site"
  | "webhook"
  | "email"
  | "user_report"
  | "x_signal";

export type SourceStatus = "healthy" | "limited" | "paused" | "review";

export type ConfidenceLevel = "low" | "medium" | "high";

export type NotificationChannel = "push" | "email" | "telegram" | "whatsapp";

export interface SignalSource {
  id: string;
  name: string;
  type: SourceType;
  status: SourceStatus;
  reliability: number;
  lastSeenAt: string;
  notes: string;
}

export interface RawSignal {
  id: string;
  sourceId: string;
  rawText: string;
  detectedAt: string;
  sourceUrl?: string;
}

export interface SlotSignal {
  id: string;
  country: VisaCountry;
  city: VisaCity;
  visaType: VisaType;
  appointmentDate?: string;
  detectedAt: string;
  sourceId: string;
  sourceName: string;
  confidenceScore: number;
  confidenceLevel: ConfidenceLevel;
  rawText: string;
  sourceUrl?: string;
  status: "new" | "verified" | "watching" | "expired" | "dismissed";
}

export interface WatchRule {
  id: string;
  label: string;
  country: VisaCountry;
  city: VisaCity;
  visaType: VisaType;
  dateFrom: string;
  dateTo: string;
  minConfidence: number;
  channels: NotificationChannel[];
  active: boolean;
}

export interface NotificationEvent {
  id: string;
  ruleId: string;
  signalId: string;
  channel: NotificationChannel;
  status: "queued" | "sent" | "failed";
  sentAt: string;
  title: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  description: string;
  category: "identity" | "finance" | "travel" | "employment" | "application";
  required: boolean;
  completed: boolean;
  warning?: string;
}

export interface DocumentChecklist {
  id: string;
  country: VisaCountry;
  visaType: VisaType;
  passportType: "Bordo" | "Yeşil" | "Gri" | "Siyah";
  updatedAt: string;
  items: DocumentItem[];
}

export interface UserSlotReport {
  id: string;
  country: VisaCountry;
  city: VisaCity;
  visaType: VisaType;
  appointmentDate?: string;
  sourcePlatform: "VFS" | "iDATA" | "TLScontact" | "Instagram" | "Telegram" | "X" | "Diger";
  rawText: string;
  evidenceUrl?: string;
  reporterTrustScore: number;
  duplicateCount: number;
  status: "pending_review" | "accepted" | "rejected" | "merged";
  submittedAt: string;
}
