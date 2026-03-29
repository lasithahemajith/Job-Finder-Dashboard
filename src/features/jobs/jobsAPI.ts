// src/features/jobs/jobsAPI.ts
export const getJobs = async () => {
  const res = await fetch("https://remotive.com/api/remote-jobs")
  return res.json()
}