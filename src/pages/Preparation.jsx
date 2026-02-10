import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Monitor, Users, ArrowRight, Brain } from 'lucide-react';

const Preparation = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Master Your Interview Preparation</h1>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    Comprehensive resources covering every aspect of your placement journey.
                    From aptitude foundations to advanced technical concepts and HR behavioral skills.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Aptitude */}
                <Link to="/preparation/aptitude" className="group">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-xl transition-all duration-300 h-full transform group-hover:-translate-y-1">
                        <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                            <Brain className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">Aptitude & Reasoning</h2>
                        <p className="text-slate-500 mb-6 leading-relaxed">
                            Master quantitative ability, logical reasoning, and verbal skills with curated notes and practice sets.
                        </p>
                        <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
                            Start Practicing <ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                    </div>
                </Link>

                {/* Technical */}
                <Link to="/preparation/technical" className="group">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-xl transition-all duration-300 h-full transform group-hover:-translate-y-1">
                        <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform">
                            <Monitor className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-green-600 transition-colors">Technical Subjects</h2>
                        <p className="text-slate-500 mb-6 leading-relaxed">
                            Deep dive into CS fundamentals like OS, DBMS, CN, and Object-Oriented Programming principles.
                        </p>
                        <div className="flex items-center text-green-600 font-semibold group-hover:translate-x-1 transition-transform">
                            Learn Concepts <ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                    </div>
                </Link>

                {/* HR */}
                <Link to="/preparation/hr" className="group">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-xl transition-all duration-300 h-full transform group-hover:-translate-y-1">
                        <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
                            <Users className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-purple-600 transition-colors">HR Interaction</h2>
                        <p className="text-slate-500 mb-6 leading-relaxed">
                            Ace the behavioral rounds with common HR questions, resume building tips, and soft skill guides.
                        </p>
                        <div className="flex items-center text-purple-600 font-semibold group-hover:translate-x-1 transition-transform">
                            View Guide <ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                    </div>
                </Link>
            </div>

            {/* Quick Tip */}
            <div className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-center text-white">
                <h3 className="text-xl font-bold mb-2">💡 Pro Tip</h3>
                <p className="text-slate-300">
                    Consistency is key! Dedicate at least 1 hour daily to practice aptitude and technical concepts.
                </p>
            </div>
        </div>
    );
};

export default Preparation;
