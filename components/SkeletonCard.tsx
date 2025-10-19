import React from 'react';

const SkeletonCard: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="animate-pulse">
                <div className="w-full h-56 bg-gray-300"></div>
                <div className="p-6">
                    <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/3 mb-4"></div>
                    <div className="h-8 bg-gray-300 rounded w-1/2 mb-4"></div>
                    <div className="h-10 bg-gray-300 rounded"></div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;
