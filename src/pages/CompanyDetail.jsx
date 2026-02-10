import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { companies } from '../data/mockData';
import { ArrowLeft, BookOpen, UserCheck, Layers, Award } from 'lucide-react';
import Badge from '../components/ui/Badge';

const CompanyDetail = () => {
    const { id } = useParams();
    const company = companies.find(c => c.id === parseInt(id));

    if (!company) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h2 className="text-2xl font-bold text-slate-800">Company Not Found</h2>
                <Link to="/companies" className="text-blue-600 hover:underline mt-4 inline-block">
                    Back to Companies
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/companies" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 transition">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Companies
            </Link>

            {/* Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6">
                <img src={company.logo} alt={company.name} className="w-24 h-24 rounded-xl object-contain bg-slate-50 border border-slate-100 shadow-sm" />
                <div className="text-center md:text-left">
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">{company.name}</h1>
                    <p className="text-slate-600 text-lg leading-relaxed mb-4">{company.description}</p>
                    <div className="flex gap-2 justify-center md:justify-start">
                        <Badge variant="primary">MNC</Badge>
                        <Badge variant="neutral">Technology</Badge>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content: Process & Syllabus */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Recruitment Process */}
                    <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                            <Layers className="w-6 h-6 mr-3 text-blue-600" />
                            Recruitment Process
                        </h2>
                        <div className="space-y-6 relative border-l-2 border-slate-100 ml-3 pl-8 pb-2">
                            {company.process.map((step, index) => (
                                <div key={index} className="relative">
                                    <span className="absolute -left-[41px] top-1 w-6 h-6 bg-blue-100 border-2 border-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-blue-600">
                                        {step.step}
                                    </span>
                                    <h3 className="text-lg font-bold text-slate-800 mb-1">{step.name}</h3>
                                    <p className="text-slate-600">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Syllabus */}
                    <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                            <BookOpen className="w-6 h-6 mr-3 text-green-600" />
                            Syllabus & Topics
                        </h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="font-semibold text-slate-800 mb-3 bg-slate-50 p-2 rounded-lg border border-slate-100 text-center">Aptitude</h3>
                                <ul className="space-y-2">
                                    {company.syllabus.aptitude.map((topic, i) => (
                                        <li key={i} className="flex items-center text-slate-600">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                                            {topic}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-800 mb-3 bg-slate-50 p-2 rounded-lg border border-slate-100 text-center">Technical</h3>
                                <ul className="space-y-2">
                                    {company.syllabus.technical.map((topic, i) => (
                                        <li key={i} className="flex items-center text-slate-600">
                                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                                            {topic}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Sidebar: Eligibility */}
                <div className="lg:col-span-1">
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-lg p-8 text-white sticky top-24">
                        <h3 className="text-xl font-bold mb-4 flex items-center">
                            <UserCheck className="w-6 h-6 mr-3 text-blue-400" />
                            Eligibility Criteria
                        </h3>
                        <p className="text-slate-300 leading-relaxed text-sm mb-6 border-b border-slate-700 pb-6">
                            {company.eligibility}
                        </p>
                        <div className="flex items-start gap-3 bg-white/10 p-4 rounded-xl border border-white/10">
                            <Award className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="font-semibold text-sm mb-1">Preparation Strategy</p>
                                <p className="text-xs text-slate-400">Focus on speed for aptitude and clarity for technical concepts. Practice coding on paper.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyDetail;
