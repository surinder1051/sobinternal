import React from 'react'

export default function OffersCarousalSkeleton({className}:any) {
    return (
        <div className={`flex gap-6 w-full overflow-hidden ${className ? className : ""}`}>
            {[...Array(6)].map((_, i) => (
                <div key={i} className={`flex flex-col rounded-2xl overflow-hidden shadow animate-pulse bg-white w-full max-w-[220px] shrink-0`}>

                    <div className="h-6 bg-gray-300 rounded-t-2xl"></div>
                    <div className="h-4 bg-gray-300 rounded w-[40%] mt-3 mx-3"></div>

                    <div className="relative p-4">
                        <div className="pt-[56.25%] bg-gray-300"></div>
                        <div className="absolute top-0 right-2 h-10 w-10 bg-gray-300 rounded-full"></div>
                        <div className="absolute bottom-0 right-2 h-10 w-20 bg-gray-300 rounded-lg"></div>
                    </div>

                    <div className="flex flex-col gap-2 p-4 bg-[#f4f4f4] mt-3">
                        <div className="h-4 bg-gray-300 rounded w-full"></div>
                        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                    </div>

                    <div className="flex justify-center items-center py-2 bg-gray-100 border-t border-gray-300">
                        <div className="mx-6 h-5 w-full bg-gray-300 rounded-full"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}