import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchExperiences,
  addExperience,
  updateExperience,
  deleteExperience,
  type ExperienceItem,
} from '../../store/studentDashboardSlice';
import { Button } from '../../components/common';
import '../../assets/styles/WorkExperience.scss';

const WorkExperience: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profile, status, error } = useAppSelector((state) => state.studentDashboard);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '',
    companyName: '',
    description: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
  });

  useEffect(() => {
    if (!profile?.experiences) {
      dispatch(fetchExperiences());
    }
  }, [dispatch, profile?.experiences]);

  const resetForm = () => {
    setForm({
      title: '',
      companyName: '',
      description: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
    });
  };

  const handleAdd = () => {
    setIsAdding(true);
    resetForm();
  };

  const handleEdit = (exp: ExperienceItem) => {
    setEditingId(exp._id);
    setForm({
      title: exp.title,
      companyName: exp.companyName || '',
      description: exp.description || '',
      startDate: exp.startDate.split('T')[0],
      endDate: exp.endDate ? exp.endDate.split('T')[0] : '',
      isCurrent: exp.isCurrent,
    });
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        await dispatch(updateExperience({ id: editingId, updates: form })).unwrap();
        setEditingId(null);
      } else {
        await dispatch(addExperience(form)).unwrap();
        setIsAdding(false);
      }
      resetForm();
    } catch (err) {
      console.error('Failed to save experience:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this experience?')) {
      try {
        await dispatch(deleteExperience(id)).unwrap();
      } catch (err) {
        console.error('Failed to delete experience:', err);
      }
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    resetForm();
  };

  if (status === 'loading') return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  const experiences = profile?.experiences || [];

  return (
    <div className="work-experience">
      <h2>Work Experience</h2>
      <Button onClick={handleAdd}>Add Experience</Button>

      {(isAdding || editingId) && (
        <div className="experience-form">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Job Title"
            required
          />
          <input
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="Company Name"
          />
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Description"
          />
          <input
            type="date"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            required
          />
          <input
            type="date"
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            disabled={form.isCurrent}
          />
          <label>
            <input
              type="checkbox"
              checked={form.isCurrent}
              onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })}
            />
            Currently working here
          </label>
          <Button onClick={handleSave}>Save</Button>
          <Button onClick={handleCancel} variant="outline">Cancel</Button>
        </div>
      )}

      <div className="experiences-list">
        {experiences.map((exp) => (
          <div key={exp._id} className="experience-item">
            <h3>{exp.title}</h3>
            <p>{exp.companyName}</p>
            <p>{new Date(exp.startDate).toLocaleDateString()} - {exp.isCurrent ? 'Present' : exp.endDate ? new Date(exp.endDate).toLocaleDateString() : 'N/A'}</p>
            <p>{exp.description}</p>
            <Button onClick={() => handleEdit(exp)}>Edit</Button>
            <Button onClick={() => handleDelete(exp._id)} variant="outline">Delete</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkExperience;
