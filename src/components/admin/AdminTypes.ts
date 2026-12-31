import type {
  AdminStats,
  Album,
  FeedbackEntry,
  MemoryItem,
  MusicTrack,
  SiteDocument,
  TimelineMilestone,
} from "@/lib/types";

export type AdminTab =
  | "overview"
  | "content"
  | "media"
  | "timeline"
  | "music"
  | "celebration"
  | "feedback"
  | "settings";

export interface AdminDashboardData {
  doc: SiteDocument;
  stats: AdminStats;
  albums: Album[];
  memories: MemoryItem[];
  milestones: TimelineMilestone[];
  tracks: MusicTrack[];
  feedback: FeedbackEntry[];
  previewEnabled: boolean;
}
