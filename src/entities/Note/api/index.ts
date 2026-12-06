import { API_URL } from "@/shared/config";

export class NoteApi {
  private static apiPath: string = "/note";

  static create() {
    return `${API_URL}${this.apiPath}/create`;
  }

  static all() {
    return `${API_URL}${this.apiPath}/all`;
  }

  static one(id: string) {
    return `${API_URL}${this.apiPath}/one/${id}`;
  }
}
