import React from 'react';
import { aptitudeTopics } from '../data/mockData';
import { ArrowLeft, Brain, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Aptitude = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/preparation" className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 transition">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Preparation
            </Link>

            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                    <Brain className="w-6 h-6" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">Aptitude & Reasoning</h1>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {aptitudeTopics.map((section) => (
                    <div key={section.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100">
                            <h2 className="font-bold text-lg text-slate-800">{section.title}</h2>
                        </div>
                        <div className="p-2">
                            {section.topics.map((topic, index) => (
                                <div
                                    key={index}
                                    className="px-4 py-3 flex items-center justify-between hover:bg-slate-50 rounded-lg cursor-pointer transition group"
                                >
                                    <span className="text-slate-600 font-medium group-hover:text-blue-600">{topic.name}</span>
                                    <div className="flex items-center text-xs text-slate-400">
                                        <span className="mr-2">{topic.questions} Qs</span>
                                        <ChevronRight className="w-4 h-4" />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50">
                            <button className="w-full py-2 bg-white border border-slate-200 text-slate-600 font-medium rounded-lg hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition">
                                View All Topics
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Aptitude;
