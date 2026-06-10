import type { ProfessionalI18n } from "@/lib/i18n/professional-catalog";
import type { InclusionAttributeKey } from "@/lib/inclusion-attributes";

export type Category = {
  id: string;
  name: string;
  icon: string;
  description: string;
  count: number;
};

export type Professional = {
  id: string;
  name: string;
  field: string;
  categoryId: string;
  rating: number;
  reviewCount: number;
  location: string;
  country: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  tags: string[];
  imageUrl: string;
  friendRecommendationCount?: number;
  translations?: ProfessionalI18n;
} & Record<InclusionAttributeKey, boolean>;

export type RecommendationScores = {
  quality?: number;
  punctuality?: number;
  value?: number;
};

export type Recommendation = {
  id: string;
  userId: string;
  friendName: string;
  friendAvatar: string;
  professional: Professional;
  comment: string;
  date: string;
  likes: number;
  isFriend?: boolean;
  scores?: RecommendationScores;
};

export type ProfessionalDetail = {
  professional: Professional;
  categoryIcon: string;
  recommendations: Recommendation[];
  friendRecommendations: Recommendation[];
  userHasRecommended: boolean;
};

export type UserRole = "user" | "admin" | "professional";

export type ProfessionalApplicationStatus = "pending" | "approved" | "rejected";

export type ProfessionalApplication = {
  id: string;
  userId: string;
  name: string;
  businessName: string;
  field: string;
  categoryId: string | null;
  country: string;
  location: string;
  description: string;
  phone: string;
  email: string;
  website: string;
  status: ProfessionalApplicationStatus;
  professionalId: string | null;
  reviewNote: string;
  createdAt: string;
};

export type VisitReceipt = {
  id: string;
  professionalId: string;
  professionalName: string;
  professionalField: string;
  title: string;
  amount: number | null;
  currency: string;
  visitDate: string | null;
  notes: string;
  createdAt: string;
};

export type ConversationPreview = {
  id: string;
  professionalId: string;
  professionalName: string;
  professionalField: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  fromProfessional: boolean;
};

export type Profile = {
  id: string;
  fullName: string;
  avatarChar: string;
  email?: string;
  country?: string;
  role?: UserRole;
};

export type Friendship = {
  id: string;
  requesterId: string;
  addresseeId: string;
  status: "pending" | "accepted" | "declined";
  friend?: Profile;
  isIncoming?: boolean;
};

export type SortOption = "rating-desc" | "rating-asc" | "reviews-desc" | "name-asc";

export type SearchCountry = import("@/lib/countries").CountryCode | "all";

export type SearchFilters = {
  query: string;
  categoryId: string;
  country: SearchCountry;
  location: string;
  minRating: number;
  sort: SortOption;
} & Record<InclusionAttributeKey, boolean>;
