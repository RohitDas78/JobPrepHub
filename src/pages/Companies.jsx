import React, { useState } from 'react';
import { companies } from '../data/mockData';
import { Link } from 'react-router-dom';
import { Search, ChevronRight } from 'lucide-react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Companies = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCompanies = companies.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Target Your Dream Company</h1>
                <p className="text-slate-600 max-w-2xl mx-auto mb-8">
                    Detailed insights into recruitment processes, eligibility criteria, and preparation strategies for top recruiters.
                </p>

                <div className="mb-8 relative max-w-xl mx-auto">
                    <Input
                        placeholder="Search companies..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        icon={Search}
                        className="py-3 shadow-sm border-0 ring-1 ring-slate-200"
                    />
                </div>
            </div>

            {filteredCompanies.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCompanies.map(company => (
                        <Link to={`/companies/${company.id}`} key={company.id} className="group">
                            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex items-center space-x-4 hover:shadow-md transition-all duration-300 card-hover">
                                <img src={company.logo} alt={company.name} className="w-16 h-16 rounded-lg object-cover bg-slate-50" />
                                <div className="flex-grow">
                                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{company.name}</h2>
                                    <p className="text-slate-500 text-sm line-clamp-1">{company.description}</p>
                                    <Button variant="outline" size="sm" className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                                        View Hiring Process
                                    </Button>
                                </div>
                                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <p className="text-slate-500">No companies found matching your search.</p>
                </div>
            )}
        </div>
    );
};

export default Companies;
