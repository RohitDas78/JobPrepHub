import { MapPin, Clock, Briefcase, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './ui/Badge';

const JobCard = ({ job }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow p-6 flex flex-col h-full group">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                    <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-lg object-cover bg-slate-50" />
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                        <p className="text-slate-500 font-medium text-sm">{job.company}</p>
                    </div>
                </div>
                <Badge variant={job.type === 'Full-time' ? 'primary' : 'neutral'}>
                    {job.type}
                </Badge>
            </div>

            <div className="space-y-2 mb-6 flex-grow">
                <div className="flex items-center text-slate-500 text-sm">
                    <MapPin className="w-4 h-4 mr-2" />
                    {job.location}
                </div>
                <div className="flex items-center text-slate-500 text-sm">
                    <Briefcase className="w-4 h-4 mr-2" />
                    {job.salary}
                </div>
                <div className="flex items-center text-slate-500 text-sm">
                    <Clock className="w-4 h-4 mr-2" />
                    {job.posted}
                </div>
            </div>

            <div className="flex items-center justify-between mt-auto">
                <div className="flex flex-wrap gap-2">
                    {job.skills.slice(0, 2).map((skill, index) => (
                        <span key={index} className="text-xs bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100 font-medium">
                            {skill}
                        </span>
                    ))}
                    {job.skills.length > 2 && (
                        <span className="text-xs bg-slate-50 text-slate-500 px-2 py-1 rounded font-medium">
                            +{job.skills.length - 2}
                        </span>
                    )}
                </div>
                <Link
                    to={`/jobs/${job.id}`}
                    className="text-blue-600 font-semibold text-sm flex items-center group-hover:translate-x-1 transition-transform"
                >
                    View Details <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
            </div>
        </div>
    );
};

export default JobCard;
