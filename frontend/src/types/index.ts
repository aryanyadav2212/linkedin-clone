export type AvatarTone =
  | "spruce"
  | "slate"
  | "terracotta"
  | "plum"
  | "ochre"
  | "cobalt"
  | "moss"
  | "charcoal";

export type CoverPattern =
  | "grid"
  | "lines"
  | "dots"
  | "strata"
  | "horizon";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
  note?: string;
}

export interface Member {
  id: string;
  name: string;
  headline: string;
  location: string;
  company: string;
  avatarTone: AvatarTone;
  coverPattern: CoverPattern;
  about: string;
  skills: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  mutualConnections: number;
  profileViews: number;
  postImpressions: number;
  openTo?: string;
  website?: string;
  isCurrentUser?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export type PostTag =
  | "Engineering"
  | "Design"
  | "Career"
  | "Product"
  | "Research"
  | "Leadership";

export interface PostAttachment {
  kind: "article" | "metric" | "diagram";
  label: string;
  title: string;
  subtitle: string;
  accent?: AvatarTone;
  metricValue?: string;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  tag: PostTag;
  createdAt: string;
  likedByIds: string[];
  comments: Comment[];
  reposts: number;
  bookmarkedByMe: boolean;
  attachment?: PostAttachment;
}

export type ConnectionStatus = "none" | "pending" | "connected";

export type NotificationType =
  | "like"
  | "comment"
  | "connection_accepted"
  | "connection_request"
  | "mention"
  | "job";

export interface AppNotification {
  id: string;
  type: NotificationType;
  actorId: string;
  message: string;
  targetPath: string;
  createdAt: string;
  read: boolean;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  compensation: string;
  postedAt: string;
  type: "Full-time" | "Contract" | "Internship";
  team: string;
  summary: string;
  requirements: string[];
  avatarTone: AvatarTone;
}

export interface DemoSession {
  signedIn: boolean;
  name: string;
  email: string;
  signedInAt: string;
}

export interface AppPersistedState {
  version: number;
  members: Member[];
  posts: Post[];
  connections: Record<string, ConnectionStatus>;
  notifications: AppNotification[];
  savedJobIds: string[];
  appliedJobIds: string[];
  session: DemoSession | null;
}

export interface ProfileUpdateInput {
  name: string;
  headline: string;
  location: string;
  company: string;
  about: string;
  skills: string[];
  openTo: string;
  website: string;
  coverPattern: CoverPattern;
  avatarTone: AvatarTone;
}
