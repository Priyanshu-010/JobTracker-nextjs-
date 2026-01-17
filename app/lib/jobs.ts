// lib/jobs.ts
import { Job } from "../types/job";
import { apiFetch } from "./api";

export function getJobs() {
  return apiFetch<Job[]>("/api/job");
}

export function getJob(id: string) {
  return apiFetch<Job>(`/api/job/${id}`);
}

export function createJob(data: Partial<Job>) {
  return apiFetch<Job>("/api/job", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateJob(id: string, data: Partial<Job>) {
  return apiFetch<Job>(`/api/job/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteJob(id: string) {
  return apiFetch<{ message: string }>(`/api/job/${id}`, {
    method: "DELETE",
  });
}
