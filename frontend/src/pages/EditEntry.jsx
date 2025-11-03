import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { updateEntry } from '../store/slices/entriesSlice';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import EntryForm from '../components/EntryForm';

const EditEntry = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchEntry = async () => {
      try {
        const response = await api.get(`/entries/${id}`);
        const { title, content, tags } = response.data.entry;
        setTitle(title);
        setContent(content);
        setTags(tags.join(', '));
      } catch (err) {
        alert('Failed to fetch entry. Please try again.');
      }
    };
    fetchEntry();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateEntry({ id, title, content, tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '') }));
      navigate('/');
    } catch (err) {
      alert('Failed to update entry. Please try again.');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Edit Journal Entry</h1>
      <EntryForm
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        tags={tags}
        setTags={setTags}
        handleSubmit={handleSubmit}
        buttonText="Update Entry"
      />
    </div>
  );
};

export default EditEntry;