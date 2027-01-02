import axios from "axios"
import { API_BASE_URL, API_TIMEOUT } from "@/config/constants"
import ExampleApiClient from "./ExampleApiClient"

const http = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: API_TIMEOUT,
})

http.interceptors.request.use(
  (config) => {
    // Attach auth headers etc. here
    return config
  },
  (error) => Promise.reject(error)
)

export default class ApiClient {
  static example = new ExampleApiClient(http)
}
