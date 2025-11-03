import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEntries, setPage, deleteEntry, summarizeEntries, getInsights, clearSummary, clearInsights } from '../store/slices/entriesSlice';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal';

const Home = () => {
  const dispatch = useDispatch();
  const { entries, page, limit, totalPages, loading, summary, insights, summaryLoading, insightsLoading } = useSelector((state) => state.entries);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchEntries({ page, limit }));
  }, [dispatch, page, limit]);

  const handleGetSummary = () => {
    dispatch(summarizeEntries({ entries, timeframe: 'weekly' }));
  };

  const handleGetInsights = () => {
    dispatch(getInsights({ entries }));
  };

  return (
    <div className="container mx-auto py-8">
      {summary && (
        <Modal title="Weekly Summary" content={summary} onClose={() => dispatch(clearSummary())} />
      )}
      {insights && (
        <Modal
          title="Insights"
          content={`Suggestions:\n- ${insights.suggestions.join('\n- ')}\n\nPrompts:\n- ${insights.prompts.join('\n- ')}`}
          onClose={() => dispatch(clearInsights())}
        />
      )}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome, {user?.name}!</h1>
          <p className="text-gray-500">Here are your recent journal entries.</p>
        </div>
        <div className="flex space-x-2">
          <button onClick={handleGetSummary} disabled={summaryLoading} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:opacity-50 transition duration-300">
            {summaryLoading ? 'Generating...' : 'Get Weekly Summary'}
          </button>
          <button onClick={handleGetInsights} disabled={insightsLoading} className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 disabled:opacity-50 transition duration-300">
            {insightsLoading ? 'Generating...' : 'Get Insights'}
          </button>
        </div>
      </div>
      {loading ? (
        <div className="text-center text-gray-500">Loading entries...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {entries.map((entry) => (
              <div key={entry._id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{entry.title}</h2>
                  <p className="text-gray-600 mb-4">{entry.content.substring(0, 150)}...</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {entry.tags.map((tag) => (
                      <span key={tag} className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-2">
                  <Link to={`/edit/${entry._id}`} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                    Edit
                  </Link>
                  <button
                    onClick={() => dispatch(deleteEntry(entry._id))}
                    className="text-sm font-medium text-red-600 hover:text-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center mt-8 space-x-4">
            <button
              onClick={() => dispatch(setPage(Math.max(page - 1, 1)))}
              disabled={page === 1}
              className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition duration-300"
            >
              Previous
            </button>
            <span className="text-sm text-gray-700">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => dispatch(setPage(Math.min(page + 1, totalPages)))}
              disabled={page === totalPages}
              className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition duration-300"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
