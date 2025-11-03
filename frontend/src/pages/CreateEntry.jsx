import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createEntry } from '../store/slices/entriesSlice';
import { useNavigate } from 'react-router-dom';
import EntryForm from '../components/EntryForm';

const CreateEntry = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createEntry({ title, content, tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '') }));
      navigate('/');
    } catch (err) {
      alert('Failed to create entry. Please try again.');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Create a New Journal Entry</h1>
      <EntryForm
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        tags={tags}
        setTags={setTags}
        handleSubmit={handleSubmit}
        buttonText="Create Entry"
      />
    </div>
  );
};

export default CreateEntry;