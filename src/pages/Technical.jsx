import React from 'react';
import { technicalTopics } from '../data/mockData';
import { ArrowLeft, Monitor, Book } from 'lucide-react';
import { Link } from 'react-router-dom';

const Technical = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/preparation" className="inline-flex items-center text-slate-500 hover:text-green-600 mb-6 transition">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Preparation
            </Link>

            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                    <Monitor className="w-6 h-6" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">Technical Concepts</h1>
            </div>

            <div className="space-y-8">
                {technicalTopics.map((section, idx) => (
                    <div key={idx}>
                        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                            <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
                            {section.category}
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {section.items.map((item, index) => (
                                <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition card-hover">
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="font-bold text-slate-900 text-lg">{item.title}</h3>
                                        <Book className="w-5 h-5 text-green-500 opacity-50" />
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{item.desc}</p>
                                    <button className="text-green-600 text-sm font-semibold hover:underline">
                                        Read Notes &rarr;
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Technical;
