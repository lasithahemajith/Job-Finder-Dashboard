// src/components/jobs/JobList.tsx
import { useMemo } from "react"
import { useJobs } from "../../hooks/useJobs"
import JobCard from "./JobCard"

export default function JobList() {
  const { jobs, status } = useJobs()

  const topJobs = useMemo(() => {
    return jobs.slice(0, 20)
  }, [jobs])

  if (status === "loading") return <p>Loading...</p>

  return (
    <div className="grid gap-4">
      {topJobs.map((job: any) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}