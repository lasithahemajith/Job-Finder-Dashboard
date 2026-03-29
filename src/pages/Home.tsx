// src/pages/Home.tsx
import Navbar from "../components/layout/Navbar"
import JobList from "../components/jobs/JobList"

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="p-4">
        <JobList />
      </div>
    </div>
  )
}