import { useEffect, useState } from "react";

export default function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("https://your-backend.onrender.com/jobs?role=Python&location=Hyderabad&days=1")
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Latest Python Jobs in Hyderabad</h2>
      <ul className="space-y-4">
        {jobs.map((job, i) => (
          <li key={i} className="p-4 border rounded-lg shadow">
            <h3 className="text-lg font-semibold">{job.title}</h3>
            <p>{job.company} - {job.location}</p>
            <p className="text-sm text-gray-500">Posted: {job.date_posted}</p>
            <a 
              href={job.url} 
              className="text-blue-600 hover:underline" 
              target="_blank" 
              rel="noreferrer"
            >
              Apply
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
