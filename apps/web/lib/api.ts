/**
 * NextPlay Collective — Typed API client
 * Wraps fetch around NEXT_PUBLIC_API_URL (default http://localhost:4000)
 */

import {
  type AthleteForm,
  type AthleteProfile,
  type AuthResponse,
  type BrandForm,
  type BrandProfile,
  type Campaign,
  type DashboardAthlete,
  type DashboardBrand,
  type ErrorResponse,
  type ListResponse,
  type MatchView,
  type SearchResponse,
  type User
} from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const TOKEN_KEY = "npc-auth-token";

/* ─────────────────────────────────────────────────────────────
   Token management (localStorage)
   ─────────────────────────────────────────────────────────────*/

export function setToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
}

/* ─────────────────────────────────────────────────────────────
   Core fetch helpers
   ─────────────────────────────────────────────────────────────*/

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

async function apiFetch(
  endpoint: string,
  options: FetchOptions = {}
): Promise<Response> {
  const url = `${API_URL}${endpoint}`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers
  };

  const token = getToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers
  });

  return response;
}

async function apiGet<T>(endpoint: string): Promise<T> {
  const response = await apiFetch(endpoint, { method: "GET" });
  if (!response.ok) {
    const error = (await response.json()) as ErrorResponse;
    throw new Error(error.error?.message || "API request failed");
  }
  return response.json();
}

async function apiPost<T>(endpoint: string, body: unknown): Promise<T> {
  const response = await apiFetch(endpoint, {
    method: "POST",
    body: JSON.stringify(body)
  });
  if (!response.ok) {
    const error = (await response.json()) as ErrorResponse;
    throw new Error(error.error?.message || "API request failed");
  }
  return response.json();
}

async function apiPut<T>(endpoint: string, body: unknown): Promise<T> {
  const response = await apiFetch(endpoint, {
    method: "PUT",
    body: JSON.stringify(body)
  });
  if (!response.ok) {
    const error = (await response.json()) as ErrorResponse;
    throw new Error(error.error?.message || "API request failed");
  }
  return response.json();
}

/* ─────────────────────────────────────────────────────────────
   Auth endpoints
   ─────────────────────────────────────────────────────────────*/

export async function login(
  email: string,
  password: string
): Promise<AuthResponse> {
  const data = await apiPost<AuthResponse>("/api/auth/login", {
    email,
    password
  });
  setToken(data.token);
  return data;
}

export async function register(
  email: string,
  password: string,
  role: "ATHLETE" | "BRAND"
): Promise<AuthResponse> {
  const data = await apiPost<AuthResponse>("/api/auth/register", {
    email,
    password,
    role
  });
  setToken(data.token);
  return data;
}

export async function getMe(): Promise<{ user: User; profile: AthleteProfile | BrandProfile | null }> {
  return apiGet("/api/auth/me");
}

export function logout(): void {
  clearToken();
}

/* ─────────────────────────────────────────────────────────────
   Interest forms (public, no auth required)
   ─────────────────────────────────────────────────────────────*/

export async function submitAthleteForm(
  form: AthleteForm
): Promise<{ athlete: AthleteProfile; matches: MatchView[] }> {
  return apiPost("/api/forms/athlete", form);
}

export async function submitBrandForm(
  form: BrandForm
): Promise<{ brand: BrandProfile; matches: MatchView[] }> {
  return apiPost("/api/forms/brand", form);
}

/* ─────────────────────────────────────────────────────────────
   Athletes
   ─────────────────────────────────────────────────────────────*/

interface AthletesQuery {
  sport?: string;
  geo?: string;
  audienceMin?: string;
  budgetMin?: number;
  values?: string;
  q?: string;
  take?: number;
  skip?: number;
}

export async function listAthletes(
  query: AthletesQuery = {}
): Promise<ListResponse<AthleteProfile>> {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  });
  return apiGet(`/api/athletes?${params.toString()}`);
}

export async function getAthlete(id: string): Promise<AthleteProfile> {
  return apiGet(`/api/athletes/${id}`);
}

export async function updateAthlete(
  id: string,
  updates: Partial<AthleteProfile>
): Promise<AthleteProfile> {
  return apiPut(`/api/athletes/${id}`, updates);
}

/* ─────────────────────────────────────────────────────────────
   Brands
   ─────────────────────────────────────────────────────────────*/

interface BrandsQuery {
  geo?: string;
  values?: string;
  budgetMin?: number;
  q?: string;
  take?: number;
  skip?: number;
}

export async function listBrands(
  query: BrandsQuery = {}
): Promise<ListResponse<BrandProfile>> {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  });
  return apiGet(`/api/brands?${params.toString()}`);
}

export async function getBrand(id: string): Promise<BrandProfile> {
  return apiGet(`/api/brands/${id}`);
}

export async function updateBrand(
  id: string,
  updates: Partial<BrandProfile>
): Promise<BrandProfile> {
  return apiPut(`/api/brands/${id}`, updates);
}

/* ─────────────────────────────────────────────────────────────
   Matches
   ─────────────────────────────────────────────────────────────*/

export async function getAthleteMatches(
  athleteId: string
): Promise<{ items: MatchView[] }> {
  return apiGet(`/api/matches/athlete/${athleteId}`);
}

export async function getBrandMatches(
  brandId: string
): Promise<{ items: MatchView[] }> {
  return apiGet(`/api/matches/brand/${brandId}`);
}

/* ─────────────────────────────────────────────────────────────
   Search (global)
   ─────────────────────────────────────────────────────────────*/

interface SearchQuery {
  q?: string;
  type?: "athlete" | "brand" | "all";
  sport?: string;
  geo?: string;
  audienceMin?: string;
  budgetMin?: number;
  budgetMax?: number;
  values?: string;
}

export async function search(query: SearchQuery = {}): Promise<SearchResponse> {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  });
  return apiGet(`/api/search?${params.toString()}`);
}

/* ─────────────────────────────────────────────────────────────
   Campaigns (brand)
   ─────────────────────────────────────────────────────────────*/

export async function getCampaigns(
  brandId: string
): Promise<ListResponse<Campaign>> {
  return apiGet(`/api/campaigns?brandId=${brandId}`);
}

export async function createCampaign(
  campaign: Omit<Campaign, "id" | "createdAt" | "updatedAt">
): Promise<Campaign> {
  return apiPost("/api/campaigns", campaign);
}

export async function updateCampaign(
  id: string,
  updates: Partial<Campaign>
): Promise<Campaign> {
  return apiPut(`/api/campaigns/${id}`, updates);
}

/* ─────────────────────────────────────────────────────────────
   Dashboards (aggregate)
   ─────────────────────────────────────────────────────────────*/

export async function getAthleteDashboard(
  id: string
): Promise<DashboardAthlete> {
  return apiGet(`/api/dashboard/athlete/${id}`);
}

export async function getBrandDashboard(id: string): Promise<DashboardBrand> {
  return apiGet(`/api/dashboard/brand/${id}`);
}

/* ─────────────────────────────────────────────────────────────
   Health check
   ─────────────────────────────────────────────────────────────*/

export async function healthCheck(): Promise<{ ok: boolean }> {
  return apiGet("/api/health");
}
