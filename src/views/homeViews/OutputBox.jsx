const OutputBox = ({ message }) => {
    return (
        <div className="max-w-screen-xl mx-auto px-6 mb-10">
            <h2 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">System Messages</h2>
            <div 
                className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-300 transition-colors"
                dangerouslySetInnerHTML={{ __html: message || "Click a button above to see results here." }}
            >
            </div>
        </div>
    );
};

export default OutputBox;
