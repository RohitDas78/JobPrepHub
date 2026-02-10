import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, BookOpen, Building2, Code2, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="space-y-12 py-8">
            {/* Hero Section */}
            <section className="text-center space-y-4">
                <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">
                    Your Career Journey <span className="text-blue-600">Starts Here</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                    The ultimate platform for job hunting, interview preparation, and mastering Data Structures & Algorithms.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                    <Link to="/jobs" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
                        Find Jobs
                    </Link>
                    <Link to="/preparation" className="px-6 py-3 bg-white text-blue-600 border border-blue-200 rounded-lg font-semibold hover:bg-blue-50 transition">
                        Start Preparing
                    </Link>
                </div>
            </section>

            {/* Feature Grid */}
            <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
                <FeatureCard
                    icon={<Briefcase className="w-8 h-8 text-blue-500" />}
                    title="Job Portal"
                    desc="Explore curated job listings specially for freshers and professionals."
                    link="/jobs"
                />
                <FeatureCard
                    icon={<BookOpen className="w-8 h-8 text-green-500" />}
                    title="Preparation"
                    desc="Aptitude, Technical, and HR interview resources all in one place."
                    link="/preparation"
                />
                <FeatureCard
                    icon={<Building2 className="w-8 h-8 text-purple-500" />}
                    title="Company Process"
                    desc="Detailed hiring patterns and syllabi for top tech companies."
                    link="/companies"
                />
                <FeatureCard
                    icon={<Code2 className="w-8 h-8 text-orange-500" />}
                    title="DSA Sheets"
                    desc="Topic-wise DSA problems to crack coding rounds with confidence."
                    link="/dsa"
                />
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc, link }) => (
    <Link to={link} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">{title}</h3>
        <p className="text-slate-600 text-sm">{desc}</p>
        <div className="mt-4 flex items-center text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Explore <ArrowRight className="w-4 h-4 ml-1" />
        </div>
    </Link>
);

export default Home;
