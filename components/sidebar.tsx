"use client"

import { useState, useEffect } from 'react';

function Sidebar() {
    const [isOpen, setIsOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    // Check if we're on a mobile device
    useEffect(() => {
        const checkIsMobile = () => {
            setIsMobile(window.innerWidth < 768);
            if (window.innerWidth < 768) {
                setIsOpen(false);
            }
        };

        checkIsMobile();
        window.addEventListener('resize', checkIsMobile);

        return () => {
            window.removeEventListener('resize', checkIsMobile);
        };
    }, []);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            <div className={`fixed h-screen border-r-3 border-gray-300 md:relative flex flex-col h-full transition-all duration-300 z-30
        ${isOpen ? 'w-64' : 'w-0 md:w-16'} 
        ${isOpen || !isMobile ? 'translate-x-0' : '-translate-x-full'}`}>

                {/* Header with new chat button and toggle */}
                <div className="p-4 border-b-3 border-gray-300 flex items-center justify-between">
                    {isOpen && (
                        <button className="flex items-center gap-2 bg-gray-800 text-white hover:bg-gray-700 px-3 py-2 rounded-md text-sm whitespace-nowrap flex-1">
                            <span>+</span> New Chat
                        </button>
                    )}
                    <button
                        onClick={toggleSidebar}
                        className="p-2 rounded-md ml-2"
                    >
                        {isOpen ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Chat history */}
                {isOpen && (
                    <div className="flex-1 overflow-y-auto py-2">
                        <div className="px-3 py-1 text-xs text-gray-500 font-medium">Today</div>
                        <div className="px-3 py-2 hover:bg-gray-800 cursor-pointer rounded-md mx-2 mb-1 text-sm font-medium hover:text-white">
                            5th Grade Math Lesson on Fractions
                        </div>
                        <div className="px-3 py-2 hover:bg-gray-800 cursor-pointer rounded-md mx-2 mb-1 text-sm hover:text-white">
                            Science Lesson: Photosynthesis for 6th Grade
                        </div>

                        <div className="px-3 py-1 text-xs text-gray-500 font-medium mt-4">Yesterday</div>
                        <div className="px-3 py-2 hover:bg-gray-800 cursor-pointer rounded-md mx-2 mb-1 text-sm hover:text-white">
                            History Lesson: Ancient Civilizations
                        </div>
                        <div className="px-3 py-2 hover:bg-gray-800 cursor-pointer rounded-md mx-2 mb-1 text-sm hover:text-white">
                            English Lesson: Creative Writing Workshop
                        </div>

                        <div className="px-3 py-1 text-xs text-gray-500 font-medium mt-4">This Week</div>
                        <div className="px-3 py-2 hover:bg-gray-800 cursor-pointer rounded-md mx-2 mb-1 text-sm hover:text-white">
                            Physical Education: Team Sports Curriculum
                        </div>
                        <div className="px-3 py-2 hover:bg-gray-800 cursor-pointer rounded-md mx-2 mb-1 text-sm hover:text-white">
                            Art Lesson: Introduction to Watercolors
                        </div>
                    </div>
                )}

                {/* User section */}
                <div className="p-3 border-t-3 border-gray-300 flex items-center">
                    {isOpen ? (
                        <>
                            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center mr-2">
                                <span className="text-sm font-medium">U</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium truncate">User Name</div>
                                <div className="text-xs text-gray-500">Online</div>
                            </div>
                            <button className="p-2 hover:bg-gray-800 rounded-md">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </>
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center mx-auto">
                            <span className="text-sm font-medium">U</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Mobile overlay */}
            {isOpen && isMobile && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-20"
                    onClick={toggleSidebar}
                ></div>
            )}
        </>
    );
}

export default Sidebar;