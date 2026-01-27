"use client";

import Link from "next/link";
import { Job } from "../types/job";

export default function JobCard({ job }: { job: Job }) {
  return (
    <div>
      <h3>{job.company}</h3>
      <p>{job.role}</p>
      <p>{job.status}</p>

      <Link href={`/jobs/${job._id}`}>View</Link>
    </div>
  );
}
