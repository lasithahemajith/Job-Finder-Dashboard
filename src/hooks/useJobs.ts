// src/hooks/useJobs.ts
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchJobs } from "../features/jobs/jobsSlice"
import type { RootState } from "../app/store"

export const useJobs = () => {
  const dispatch = useDispatch()
  const { jobs, status } = useSelector((state: RootState) => state.jobs)

  useEffect(() => {
    dispatch(fetchJobs() as any)
  }, [dispatch])

  return { jobs, status }
}