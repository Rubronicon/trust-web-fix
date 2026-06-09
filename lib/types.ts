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
  tags: string[];
};

export type Recommendation = {
  id: string;
  friendName: string;
  friendAvatar: string;
  professional: Professional;
  comment: string;
  date: string;
  likes: number;
};

export type Profile = {
  id: string;
  fullName: string;
  avatarChar: string;
  email?: string;
  country?: string;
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
};
