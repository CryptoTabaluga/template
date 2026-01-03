/**
 * Shared TypeScript types for the application
 */

export interface User {
  email: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
}

/**
 * Torre API types for entity search
 */
export interface TorreEntity {
  id: string;
  name: string;
  username?: string;
  picture?: string;
  imageUrl?: string;
  verified?: boolean;
  professionalHeadline?: string;
  location?: {
    name?: string;
    country?: string;
  };
  skills?: Array<{
    name: string;
    weight?: number;
  }>;
  organizations?: Array<{
    name: string;
    picture?: string;
  }>;
}

export interface TorreSearchRequest {
  query: string;
  identityType: 'person' | 'organization';
  limit?: number;
  meta?: boolean;
  excludeContacts?: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

/**
 * Torre API types for opportunities (jobs) search
 */
export interface OpportunitySearchQueryParams {
  currency?: string;
  periodicity?: 'hourly' | 'monthly' | 'yearly';
  lang?: string;
  size?: number;
  contextFeature?: string;
}

export interface KeywordsFilter {
  keywords: {
    term: string;
    locale: string;
  };
}

export interface LanguageFilter {
  language: {
    term: string;
    fluency: string;
  };
}

export interface SkillRoleFilter {
  'skill/role': {
    text: string;
    proficiency: string;
  };
}

export interface StatusFilter {
  status: {
    code: string;
  };
}

export interface RemoteFilter {
  remote: {
    term: string;
  };
}

export type OpportunityFilter =
  | KeywordsFilter
  | LanguageFilter
  | SkillRoleFilter
  | StatusFilter
  | RemoteFilter;

export interface OpportunitySearchRequest {
  and: OpportunityFilter[];
}

export interface Opportunity {
  id: string;
  objective?: string;
  type?: string;
  organizations?: Array<{
    id?: number;
    name?: string;
    picture?: string;
  }>;
  locations?: Array<{
    id?: string;
    name?: string;
  }>;
  remote?: boolean;
  compensation?: {
    currency?: string;
    minAmount?: number;
    maxAmount?: number;
    periodicity?: string;
  };
  skills?: Array<{
    name?: string;
    experience?: string;
  }>;
  status?: string;
}

