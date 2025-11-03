import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setFontSize, toggleTheme } from '../store/slices/preferencesSlice';

const Sidebar = () => {
  const dispatch = useDispatch();
  const { fontSize } = useSelector((state) => state.preferences || {});

  return (
    <div className="w-64 bg-gray-100 p-4 hidden md:block">
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Menu</h2>
        <ul className="space-y-2">
          <li>
            <Link to="/" className="block px-2 py-1 hover:bg-gray-200 rounded">
              Home
            </Link>
          </li>
          <li>
            <Link to="/entries/new" className="block px-2 py-1 hover:bg-gray-200 rounded">
              Create Entry
            </Link>
          </li>
        </ul>
      </div>
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Preferences</h2>
        <div className="space-y-2">
          <button
            onClick={() => dispatch(toggleTheme())}
            className="block w-full text-left px-2 py-1 hover:bg-gray-200 rounded"
          >
            Toggle Theme
          </button>
          <div>
            <label className="block text-sm font-medium mb-1">Font Size</label>
            <select
              value={fontSize}
              onChange={(e) => dispatch(setFontSize(e.target.value))}
              className="w-full p-1 border rounded"
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;