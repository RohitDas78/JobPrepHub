import React from 'react';

const Badge = ({ children, variant = 'primary', className = '' }) => {
    const variants = {
        primary: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20",
        success: "bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20",
        warning: "bg-yellow-50 text-yellow-800 ring-1 ring-inset ring-yellow-600/20",
        danger: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20",
        neutral: "bg-slate-50 text-slate-600 ring-1 ring-inset ring-slate-500/10",
    };

    return (
        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};

export default Badge;
