import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchSkills,
  addSkill,
  deleteSkill,
  type SkillItem,
} from '../../store/studentDashboardSlice';
import { Button } from '../../components/common';
import '../../assets/styles/SkillsManagement.scss';

const SkillsManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profile, status, error } = useAppSelector((state) => state.studentDashboard);
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState({
    name: '',
    category: '',
    proficiencyLevel: 'Beginner' as const,
  });

  useEffect(() => {
    if (!profile?.skills) {
      dispatch(fetchSkills());
    }
  }, [dispatch, profile?.skills]);

  const resetForm = () => {
    setForm({
      name: '',
      category: '',
      proficiencyLevel: 'Beginner',
    });
  };

  const handleAdd = () => {
    setIsAdding(true);
    resetForm();
  };

  const handleSave = async () => {
    try {
      await dispatch(addSkill(form)).unwrap();
      setIsAdding(false);
      resetForm();
    } catch (err) {
      console.error('Failed to add skill:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        await dispatch(deleteSkill(id)).unwrap();
      } catch (err) {
        console.error('Failed to delete skill:', err);
      }
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    resetForm();
  };

  if (status === 'loading') return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  const skills = profile?.skills || [];

  return (
    <div className="skills-management">
      <h2>Skills Management</h2>
      <Button onClick={handleAdd}>Add Skill</Button>

      {isAdding && (
        <div className="skill-form">
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Skill Name"
            required
          />
          <input
            type="text"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            placeholder="Category (e.g., Programming, Design)"
          />
          <select
            value={form.proficiencyLevel}
            onChange={(e) => setForm({ ...form, proficiencyLevel: e.target.value as any })}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="Expert">Expert</option>
          </select>
          <Button onClick={handleSave}>Save</Button>
          <Button onClick={handleCancel} variant="outline">Cancel</Button>
        </div>
      )}

      <div className="skills-list">
        {skills.map((skill) => (
          <div key={skill._id} className="skill-item">
            <h3>{skill.name}</h3>
            <p>Category: {skill.category || 'N/A'}</p>
            <p>Level: {skill.proficiencyLevel}</p>
            <Button onClick={() => handleDelete(skill._id)} variant="outline">Delete</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsManagement;
