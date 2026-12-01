import { API_BASE_URL } from "../api";
import { type Cat, type NewCat } from "../types/cat";

export default class CatService {
  static async getCats(): Promise<Cat[]> {
    return this.requestJson<Cat[]>("/cats");
  }

  static async getCat(id: number): Promise<Cat | null> {
    const response = await this.request(`/cats/${id}`, undefined, true);
    if (response.status === 404) {
      return null;
    }

    return response.json() as Promise<Cat>;
  }

  static async updateCat(cat: Cat): Promise<Cat> {
    return this.requestJson<Cat>(`/cats/${cat.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cat),
    });
  }

  static async deleteCat(cat: Cat): Promise<void> {
    await this.request(`/cats/${cat.id}`, { method: "DELETE" });
  }

  static async addCat(cat: NewCat): Promise<Cat> {
    return this.requestJson<Cat>("/cats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cat),
    });
  }

  static async searchCats(term: string): Promise<Cat[]> {
    const params = new URLSearchParams();
    const normalizedTerm = term.trim();
    if (normalizedTerm) {
      params.set("nom_like", normalizedTerm);
    }

    const query = params.toString();
    return this.requestJson<Cat[]>(`/cats${query ? `?${query}` : ""}`);
  }

  static isEmpty(data: unknown): boolean {
    return typeof data === "object" && data !== null && Object.keys(data).length === 0;
  }

  private static async requestJson<T>(path: string, options?: RequestInit): Promise<T> {
    const response = await this.request(path, options);
    return response.json() as Promise<T>;
  }

  private static async request(
    path: string,
    options?: RequestInit,
    allowNotFound = false,
  ): Promise<Response> {
    const response = await fetch(`${API_BASE_URL}${path}`, options);
    if (!response.ok && !(allowNotFound && response.status === 404)) {
      throw new Error(`La requête API a échoué (${response.status}).`);
    }
    return response;
  }
  
}
