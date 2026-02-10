import React, { useState } from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import JobCard from '../components/JobCard';
import { jobs } from '../data/mockData';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Jobs = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const filteredJobs = jobs.filter(job => {
        const term = searchTerm.toLowerCase();
        const matchesSearch = job.title.toLowerCase().includes(term) ||
            job.company.toLowerCase().includes(term) ||
            job.location.toLowerCase().includes(term);
        const matchesType = filterType === 'All' || job.type === filterType;
        return matchesSearch && matchesType;
    });

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 mb-10 text-white shadow-lg">
                <h1 className="text-4xl font-extrabold mb-4">Find Your Dream Job</h1>
                <p className="text-blue-100 text-lg max-w-2xl mb-8">Browse thousands of job openings from top companies and startups. Filter by role, location, and more.</p>

                <div className="flex flex-col md:flex-row gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                    <div className="flex-1 relative">
                        <Input
                            placeholder="Search by job title, company, or keywords..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={Search}
                            className="py-3"
                        />
                    </div>
                    <div className="w-full md:w-48 relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-200 w-5 h-5" />
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="w-full pl-10 pr-8 py-3 bg-white/90 text-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 appearance-none cursor-pointer"
                        >
                            <option value="All">All Types</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Internship">Internship</option>
                            <option value="Contract">Contract</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="mb-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">Latest Opportunities</h2>
                <span className="text-slate-500 font-medium">{filteredJobs.length} jobs found</span>
            </div>

            {filteredJobs.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredJobs.map(job => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
                    <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                        <Search className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">No jobs found</h3>
                    <p className="text-slate-500 mt-1">Try adjusting your search or filters to find what you're looking for.</p>
                    <Button
                        onClick={() => { setSearchTerm(''); setFilterType('All'); }}
                        variant="primary"
                        className="mt-6"
                    >
                        Clear Filters
                    </Button>
                </div>
            )}
        </div>
    );
};

export default Jobs;
