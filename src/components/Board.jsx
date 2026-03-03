import { useState } from 'react';
import { Link } from 'react-router';
import { MapPin, Calendar, ExternalLink } from 'lucide-react';
import { useJobs } from '../context/JobContext';

const COLUMNS = [
  {
    key: 'Applied',
    label: 'APPLIED',
    dot: 'bg-cyan-400',
    border: 'border-cyan-400/40',
    topGlow: 'from-cyan-400/20 via-transparent to-transparent',
    columnBg: 'bg-gradient-to-b from-cyan-950/40 to-gray-950/60',
    badge: 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30',
    salaryColor: 'text-cyan-400',
    shadow: '0 0 40px rgba(34,211,238,0.08)',
  },
  {
    key: 'Interview',
    label: 'INTERVIEW',
    dot: 'bg-yellow-400',
    border: 'border-yellow-400/30',
    topGlow: 'from-yellow-400/15 via-transparent to-transparent',
    columnBg: 'bg-gradient-to-b from-yellow-950/30 to-gray-950/60',
    badge: 'bg-yellow-400/15 text-yellow-300 border border-yellow-400/30',
    salaryColor: 'text-yellow-400',
    shadow: '0 0 40px rgba(250,204,21,0.06)',
  },
  {
    key: 'Rejected',
    label: 'REJECTED',
    dot: 'bg-red-400',
    border: 'border-red-400/30',
    topGlow: 'from-red-400/15 via-transparent to-transparent',
    columnBg: 'bg-gradient-to-b from-red-950/30 to-gray-950/60',
    badge: 'bg-red-400/15 text-red-300 border border-red-400/30',
    salaryColor: 'text-red-400',
    shadow: '0 0 40px rgba(248,113,113,0.06)',
  },
];

const FILTERS = ['All', 'Applied', 'Interview', 'Rejected'];

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function JobCard({ job, salaryColor }) {

  return (
    <Link
      to={`/job/${job.id}`}
      className="group relative rounded-xl p-4 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15"
      style={{ background: 'rgba(15,17,25,0.85)', border: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2 mb-1">
        <h3 className="font-bold text-white text-sm leading-tight">{job.company}</h3>
        {job.link ? (
          <a
            href={job.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-600 hover:text-cyan-400 transition-colors flex-shrink-0 mt-0.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <ExternalLink className="w-3.5 h-3.5 text-gray-700 shrink-0 mt-0.5" />
        )}
      </div>

      {/* Role */}
      <p className="text-gray-400 text-xs mb-3 leading-snug">{job.role}</p>

      {/* Location */}
      <div className="flex items-center gap-1.5 text-gray-600 text-xs mb-1.5">
        <MapPin className="w-3 h-3 shrink-0" />
        <span className="truncate">{job.location || '—'}</span>
      </div>

      {/* Date */}
      <div className="flex items-center gap-1.5 text-gray-600 text-xs mb-3">
        <Calendar className="w-3 h-3 shrink-0" />
        <span>{formatDate(job.dateApplied)}</span>
      </div>

      {/* Salary */}
      {job.salary && (
        <p className={`text-xs font-bold mb-3 ${salaryColor}`}>{job.salary}</p>
      )}

      {/* Notes */}
      {job.notes && (
        <p className="text-gray-600 text-xs leading-relaxed border-t pt-3 line-clamp-2"
          style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          {job.notes}
        </p>
      )}
    </Link>
  );
}

function KanbanColumn({ column, jobs }) {
  return (
    <div
      className={`flex-1 rounded-2xl border ${column.border} overflow-hidden flex flex-col`}
      style={{ boxShadow: column.shadow }}
    >
      {/* Top gradient glow bar */}
      <div className={`h-1 w-full bg-linear-to-r ${column.topGlow}`} />

      {/* Column Header */}
      <div className={`${column.columnBg} px-4 py-3 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${column.dot} shadow-lg`} />
          <span className="text-xs font-bold tracking-[0.15em] text-white/70 uppercase">
            {column.label}
          </span>
        </div>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${column.badge}`}>
          {jobs.length}
        </span>
      </div>

      {/* Cards */}
      <div
        className="flex-1 p-3 flex flex-col gap-3 overflow-y-auto"
        style={{ background: 'rgba(8,10,16,0.6)', minHeight: '200px' }}
      >
        {jobs.length === 0 ? (
          <div className="flex items-center justify-center h-20 text-gray-700 text-xs">
            No applications
          </div>
        ) : (
          jobs.map((job) => (
            <JobCard key={job.id} job={job} salaryColor={column.salaryColor} />
          ))
        )}
      </div>
    </div>
  );
}

const Board = () => {
  const { jobs, loading } = useJobs();
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredJobs = activeFilter === 'All'
    ? jobs
    : jobs.filter((j) => j.status === activeFilter);

  return (
    <section className="py-24 px-6" style={{ background: 'transparent' }}>
      {/* Header */}
      <div className="text-center mb-12">
        <h2
          className="text-4xl md:text-5xl font-bold mb-3"
          style={{ color: 'hsl(187, 100%, 60%)' }}
        >
          Applications
        </h2>
        <p className="text-gray-400 text-base">
          Organize your job search with our intuitive kanban board
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 mb-10 flex-wrap">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              activeFilter === filter
                ? 'bg-cyan-400 text-black font-bold shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                : 'text-gray-400 hover:text-white border border-white/10 hover:border-white/20 bg-transparent'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Kanban Board */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-6 h-6 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {COLUMNS.map((column) => (
            <KanbanColumn
              key={column.key}
              column={column}
              jobs={filteredJobs.filter((j) => j.status === column.key)}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Board;