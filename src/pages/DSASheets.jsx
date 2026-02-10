import React, { useState, useEffect } from 'react';
import { dsaSheets } from '../data/mockData';
import { ChevronDown, ChevronRight, CheckCircle, Circle, ExternalLink } from 'lucide-react';

const DSASheets = () => {
    const [expandedTopic, setExpandedTopic] = useState('arrays');
    const [completed, setCompleted] = useState(() => {
        const saved = localStorage.getItem('dsaProgress');
        return saved ? JSON.parse(saved) : {};
    });

    useEffect(() => {
        localStorage.setItem('dsaProgress', JSON.stringify(completed));
    }, [completed]);

    const toggleCompletion = (problemId) => {
        setCompleted(prev => ({
            ...prev,
            [problemId]: !prev[problemId]
        }));
    };

    const calculateProgress = () => {
        const total = dsaSheets.reduce((acc, topic) => acc + topic.problems.length, 0);
        const solved = Object.keys(completed).filter(key => completed[key]).length;
        return Math.round((solved / total) * 100) || 0;
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">DSA Sheets</h1>
                <p className="text-slate-600 mb-6">Topic-wise categorized problems to master Data Structures & Algorithms.</p>

                {/* Overall Progress Bar */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide mb-1">Total Progress</p>
                        <h3 className="text-3xl font-bold text-blue-600">{calculateProgress()}%</h3>
                    </div>
                    <div className="w-1/2 md:w-2/3 h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${calculateProgress()}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
                {/* Sidebar Navigation (Desktop) */}
                <div className="hidden lg:block space-y-2">
                    <h3 className="font-bold text-slate-400 uppercase text-xs tracking-wider mb-4 px-3">Topics</h3>
                    {dsaSheets.map(topic => (
                        <button
                            key={topic.id}
                            onClick={() => setExpandedTopic(topic.id)}
                            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition ${expandedTopic === topic.id
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-slate-600 hover:bg-slate-50'
                                }`}
                        >
                            {topic.title}
                        </button>
                    ))}
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-6">
                    {dsaSheets.map((topic) => (
                        <div
                            key={topic.id}
                            className={`bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden transition-all duration-300 ${expandedTopic === topic.id ? 'ring-2 ring-blue-100 md:ring-0' : 'opacity-70 md:opacity-100'
                                }`}
                        >
                            <button
                                onClick={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
                                className="w-full px-6 py-4 flex items-center justify-between text-left bg-slate-50/50 md:bg-white"
                            >
                                <h2 className="text-xl font-bold text-slate-800">{topic.title}</h2>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                                        {topic.problems.filter(p => completed[p.id]).length} / {topic.problems.length} Done
                                    </span>
                                    {expandedTopic === topic.id ? (
                                        <ChevronDown className="w-5 h-5 text-slate-400 md:hidden" />
                                    ) : (
                                        <ChevronRight className="w-5 h-5 text-slate-400 md:hidden" />
                                    )}
                                </div>
                            </button>

                            {(expandedTopic === topic.id || window.innerWidth >= 1024) && (
                                <div className={`${expandedTopic === topic.id ? 'block' : 'hidden md:block'} border-t border-slate-100`}>
                                    {topic.problems.map((problem) => (
                                        <div key={problem.id} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition group border-b border-slate-50 last:border-0">
                                            <div className="flex items-center gap-4">
                                                <button onClick={() => toggleCompletion(problem.id)} className="focus:outline-none">
                                                    {completed[problem.id] ? (
                                                        <CheckCircle className="w-6 h-6 text-green-500" />
                                                    ) : (
                                                        <Circle className="w-6 h-6 text-slate-300 group-hover:text-blue-400 transition" />
                                                    )}
                                                </button>
                                                <div>
                                                    <h3 className={`font-medium text-slate-900 ${completed[problem.id] ? 'line-through text-slate-400' : ''}`}>
                                                        {problem.title}
                                                    </h3>
                                                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${problem.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                                            problem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                                                'bg-red-100 text-red-700'
                                                        }`}>
                                                        {problem.difficulty}
                                                    </span>
                                                </div>
                                            </div>

                                            <a href={problem.link} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition">
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DSASheets;
