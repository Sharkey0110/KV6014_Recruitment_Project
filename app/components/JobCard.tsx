type JobCardProps = {
  title: string;
  company: string;
  location: string;
  salary: string;
  jobType: string;
  description: string;
};

export default function JobCard({
  title,
  company,
  location,
  salary,
  jobType,
  description,
}: JobCardProps) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <p className="mt-1 font-medium text-gray-700">{company}</p>
        </div>

        <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
          {jobType}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
        <p>{location}</p>
        <p>{salary}</p>
      </div>

      <p className="mt-4 leading-6 text-gray-600">{description}</p>

      <div className="mt-5 border-t border-gray-100 pt-4">
        <span className="text-sm font-semibold text-blue-700">
          View job details
        </span>
      </div>
    </article>
  );
}