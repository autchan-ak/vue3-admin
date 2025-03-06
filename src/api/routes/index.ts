import { http } from "@/utils/http";
import type { Result } from "./types";

export const getAsyncRoutes = () => {
  return http.request<Result>("get", "/api/private/routes");
};
