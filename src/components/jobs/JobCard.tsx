// src/components/jobs/JobCard.tsx
export default function JobCard({ job }: any) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="font-bold">{job.title}</h2>
      <p>{job.company_name}</p>
      <p className="text-sm text-gray-500">{job.category}</p>
    </div>
  )
}