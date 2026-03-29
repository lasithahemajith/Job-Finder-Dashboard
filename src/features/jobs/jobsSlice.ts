// src/features/jobs/jobsSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

export const fetchJobs = createAsyncThunk("jobs/fetch", async () => {
  const res = await fetch("https://remotive.com/api/remote-jobs")
  const data = await res.json()
  return data.jobs
})

interface JobState {
  jobs: any[]
  status: string
}

const initialState: JobState = {
  jobs: [],
  status: "idle"
}

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.status = "loading"
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.jobs = action.payload
        state.status = "success"
      })
      .addCase(fetchJobs.rejected, (state) => {
        state.status = "failed"
      })
  }
})

export default jobsSlice.reducer