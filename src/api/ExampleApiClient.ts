import type { AxiosInstance } from "axios"
import type { ExampleItem } from "@/types"

export default class ExampleApiClient {
  private http: AxiosInstance

  constructor(http: AxiosInstance) {
    this.http = http
  }

  async list() {
    return this.http.get<ExampleItem[]>("example")
  }

  async get(id: string) {
    return this.http.get<ExampleItem>(`example/${id}`)
  }

  async create(data: Omit<ExampleItem, "id">) {
    return this.http.post<ExampleItem>("example", data)
  }
}
