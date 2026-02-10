import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { jobs } from '../data/mockData';
import { MapPin, Clock, Briefcase, DollarSign, ArrowLeft, Send } from 'lucide-react';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const JobDetail = () => {
    const { id } = useParams();
    const job = jobs.find(j => j.id === parseInt(id));

    if (!job) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h2 className="text-2xl font-bold text-slate-800">Job Not Found</h2>
                <Link to="/jobs" className="text-blue-600 hover:underline mt-4 inline-block">
                    Back to Jobs
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/jobs" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 transition">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Jobs
            </Link>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                {/* Header */}
                <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <img src={job.logo} alt={job.company} className="w-20 h-20 rounded-xl shadow-md" />
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900 mb-2">{job.title}</h1>
                                <div className="flex items-center text-slate-600 gap-4 flex-wrap">
                                    <span className="font-semibold text-lg">{job.company}</span>
                                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                                    <span className="flex items-center text-sm"><MapPin className="w-4 h-4 mr-1" /> {job.location}</span>
                                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                                    <span className="flex items-center text-sm"><Clock className="w-4 h-4 mr-1" /> {job.posted}</span>
                                </div>
                            </div>
                        </div>

                        <Button size="lg" className="shadow-lg shadow-blue-200">
                            Apply Now <Send className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-8 grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-8">
                        <section>
                            <h2 className="text-xl font-bold text-slate-900 mb-4">Job Description</h2>
                            <p className="text-slate-600 leading-relaxed text-lg">{job.description}</p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-slate-900 mb-4">Requirements</h2>
                            <ul className="space-y-3">
                                {[
                                    "Strong understanding of computer science fundamentals.",
                                    "Experience with modern web technologies.",
                                    "Ability to write clean, maintainable code.",
                                    "Good problem-solving skills."
                                ].map((req, i) => (
                                    <li key={i} className="flex items-start text-slate-600">
                                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                        {req}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    <div className="md:col-span-1">
                        <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-4">Job Overview</h3>
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mr-3 text-blue-600">
                                        <DollarSign className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Salary</p>
                                        <p className="font-semibold text-slate-900">{job.salary}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mr-3 text-purple-600">
                                        <Briefcase className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Job Type</p>
                                        <p className="font-semibold text-slate-900">{job.type}</p>
                                    </div>
                                </div>
                            </div>

                            <hr className="my-6 border-slate-200" />

                            <h3 className="font-bold text-slate-900 mb-3">Skills Required</h3>
                            <div className="flex flex-wrap gap-2">
                                {job.skills.map((skill, index) => (
                                    <Badge key={index} variant="neutral" className="border border-slate-200 text-xs px-2 py-1">
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetail;
