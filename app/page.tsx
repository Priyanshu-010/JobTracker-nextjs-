import JobCard from "./components/JobCard";
import { apiFetch } from "./lib/api";
import { Job } from "./types/job";

export default async function JobsPage() {
  const jobs = await apiFetch<Job[]>("/api/job");

  return (
    <div>
      <h1>Your Jobs</h1>
      {jobs.map((job) => (
        <JobCard job={job} key={job._id} />
      ))}
    </div>
  );
}
