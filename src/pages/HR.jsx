import React, { useState } from 'react';
import { hrQuestions } from '../data/mockData';
import { ArrowLeft, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const HR = () => {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/preparation" className="inline-flex items-center text-slate-500 hover:text-purple-600 mb-6 transition">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Preparation
            </Link>

            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                    <Users className="w-6 h-6" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">HR Interview Questions</h1>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
                {hrQuestions.map((item, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                        <button
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition"
                        >
                            <h3 className="font-semibold text-slate-900 text-lg">{item.question}</h3>
                            {openIndex === index ? (
                                <ChevronUp className="w-5 h-5 text-slate-400" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-slate-400" />
                            )}
                        </button>

                        {openIndex === index && (
                            <div className="px-6 py-4 bg-purple-50/50 border-t border-slate-100">
                                <div className="flex items-start gap-3">
                                    <div className="p-1 bg-purple-100 rounded text-xs font-bold text-purple-700 mt-1">TIP</div>
                                    <p className="text-slate-700 leading-relaxed">{item.tip}</p>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HR;
