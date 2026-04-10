import { useState } from 'react';

const DonationCounter = () => {
    // useState hook to manage donation/supporter count
    const [count, setCount] = useState(0);

    // Increment: Add a supporter
    const handleIncrement = () => {
        setCount(prevCount => prevCount + 1);
    };

    // Decrement: Remove a supporter (minimum 0)
    const handleDecrement = () => {
        setCount(prevCount => (prevCount > 0 ? prevCount - 1 : 0));
    };

    // Reset: Reset supporter count to 0
    const handleReset = () => {
        setCount(0);
    };

    // Dynamic milestone message based on count
    const getMilestoneMessage = () => {
        if (count >= 100) return { text: "🏆 Incredible! 100+ supporters — Campaign Fully Funded!", color: "text-yellow-500" };
        if (count >= 50) return { text: "🔥 Amazing! Halfway to our 100-supporter goal!", color: "text-orange-500" };
        if (count >= 25) return { text: "🌟 Great progress! 25+ supporters and growing!", color: "text-blue-500" };
        if (count >= 10) return { text: "💪 Gaining momentum! Keep spreading the word!", color: "text-green-500" };
        if (count >= 1) return { text: "🌱 Every supporter counts! Thank you!", color: "text-emerald-500" };
        return { text: "👋 Be the first to support this campaign!", color: "text-gray-400 dark:text-gray-500" };
    };

    const milestone = getMilestoneMessage();
    const progress = Math.min((count / 100) * 100, 100);

    return (
        <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
            <div className="max-w-screen-md mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-sm px-4 py-1 rounded-full font-medium">
                        🤝 Community Support
                    </span>
                    <h2 className="text-3xl font-bold mt-4 text-gray-800 dark:text-white">
                        Supporter <span className="text-green-600 dark:text-green-400">Counter</span>
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                        Track community engagement — every supporter brings us closer to our goal!
                    </p>
                </div>

                {/* Counter Card */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-800 dark:to-gray-750 rounded-2xl shadow-xl border border-green-200 dark:border-gray-700 p-8 transition-all duration-300">
                    
                    {/* Count Display */}
                    <div className="text-center mb-6">
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                            Total Supporters
                        </p>
                        <p 
                            className="text-7xl font-extrabold text-green-700 dark:text-green-400 transition-all duration-300"
                            style={{ 
                                transform: `scale(${count > 0 ? 1 + Math.min(count * 0.002, 0.15) : 1})`,
                            }}
                        >
                            {count}
                        </p>
                    </div>

                    {/* Progress Bar toward 100-supporter goal */}
                    <div className="mb-6">
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600 dark:text-gray-400">Goal Progress</span>
                            <span className={`font-semibold ${progress >= 100 ? 'text-green-600' : 'text-blue-600'}`}>
                                {count} / 100 supporters
                            </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                            <div
                                className={`h-3 rounded-full transition-all duration-700 ease-out ${
                                    progress >= 100
                                        ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                                        : progress >= 50
                                        ? 'bg-gradient-to-r from-blue-400 to-blue-500'
                                        : 'bg-gradient-to-r from-yellow-400 to-yellow-500'
                                }`}
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>

                    {/* Milestone Message */}
                    <p className={`text-center text-sm font-medium mb-6 ${milestone.color} transition-all duration-300`}>
                        {milestone.text}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex justify-center gap-4 flex-wrap">
                        {/* Decrement Button */}
                        <button
                            onClick={handleDecrement}
                            disabled={count === 0}
                            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 
                                ${count === 0 
                                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed' 
                                    : 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/60 hover:shadow-md active:scale-95'
                                }`}
                        >
                            <span className="text-lg">➖</span> Remove
                        </button>

                        {/* Reset Button */}
                        <button
                            onClick={handleReset}
                            disabled={count === 0}
                            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 
                                ${count === 0 
                                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed' 
                                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:shadow-md active:scale-95'
                                }`}
                        >
                            <span className="text-lg">🔄</span> Reset
                        </button>

                        {/* Increment Button */}
                        <button
                            onClick={handleIncrement}
                            className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-green-700 hover:shadow-lg active:scale-95 transition-all duration-200"
                        >
                            <span className="text-lg">➕</span> Add Supporter
                        </button>
                    </div>
                </div>

                {/* Info Footer */}
                <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-4">
                    Built with React <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-green-600 dark:text-green-400 font-mono">useState</code> hook — Lab 07 Counter App
                </p>
            </div>
        </section>
    );
};

export default DonationCounter;
