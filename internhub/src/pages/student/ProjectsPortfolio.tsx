import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import {
  fetchProjects,
  addProject,
  updateProject,
  deleteProject,
  type ProjectItem,
} from '../../store/studentDashboardSlice';
import { Button } from '../../components/common';
import '../../assets/styles/ProjectsPortfolio.scss';

const ProjectsPortfolio: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profile, status, error } = useAppSelector((state) => state.studentDashboard);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    projectName: '',
    description: '',
    startDate: '',
    endDate: '',
    technologies: [] as string[],
    projectUrl: '',
  });

  useEffect(() => {
    if (!profile?.projects) {
      dispatch(fetchProjects());
    }
  }, [dispatch, profile?.projects]);

  const resetForm = () => {
    setForm({
      projectName: '',
      description: '',
      startDate: '',
      endDate: '',
      technologies: [],
      projectUrl: '',
    });
  };

  const handleAdd = () => {
    setIsAdding(true);
    resetForm();
  };

  const handleEdit = (proj: ProjectItem) => {
    setEditingId(proj._id);
    setForm({
      projectName: proj.projectName,
      description: proj.description || '',
      startDate: proj.startDate ? proj.startDate.split('T')[0] : '',
      endDate: proj.endDate ? proj.endDate.split('T')[0] : '',
      technologies: proj.technologies,
      projectUrl: proj.projectUrl || '',
    });
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        await dispatch(updateProject({ id: editingId, updates: form })).unwrap();
        setEditingId(null);
      } else {
        await dispatch(addProject(form)).unwrap();
        setIsAdding(false);
      }
      resetForm();
    } catch (err) {
      console.error('Failed to save project:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await dispatch(deleteProject(id)).unwrap();
      } catch (err) {
        console.error('Failed to delete project:', err);
      }
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    resetForm();
  };

  const handleTechChange = (tech: string, index: number) => {
    const newTech = [...form.technologies];
    newTech[index] = tech;
    setForm({ ...form, technologies: newTech });
  };

  const addTech = () => {
    setForm({ ...form, technologies: [...form.technologies, ''] });
  };

  const removeTech = (index: number) => {
    const newTech = form.technologies.filter((_, i) => i !== index);
    setForm({ ...form, technologies: newTech });
  };

  if (status === 'loading') return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  const projects = profile?.projects || [];

  return (
    <div className="projects-portfolio">
      <h2>Projects Portfolio</h2>
      <Button onClick={handleAdd}>Add Project</Button>

      {(isAdding || editingId) && (
        <div className="project-form">
          <input
            type="text"
            value={form.projectName}
            onChange={(e) => setForm({ ...form, projectName: e.target.value })}
            placeholder="Project Name"
            required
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
          />
          <input
            type="date"
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
          />
          <input
            type="url"
            value={form.projectUrl}
            onChange={(e) => setForm({ ...form, projectUrl: e.target.value })}
            placeholder="Project URL"
          />
          <div className="technologies">
            <label>Technologies:</label>
            {form.technologies.map((tech, index) => (
              <div key={index}>
                <input
                  type="text"
                  value={tech}
                  onChange={(e) => handleTechChange(e.target.value, index)}
                  placeholder="Technology"
                />
                <Button onClick={() => removeTech(index)} variant="outline">Remove</Button>
              </div>
            ))}
            <Button onClick={addTech} variant="outline">Add Technology</Button>
          </div>
          <Button onClick={handleSave}>Save</Button>
          <Button onClick={handleCancel} variant="outline">Cancel</Button>
        </div>
      )}

      <div className="projects-list">
        {projects.map((proj) => (
          <div key={proj._id} className="project-item">
            <h3>{proj.projectName}</h3>
            <p>{proj.description}</p>
            <p>Technologies: {proj.technologies.join(', ')}</p>
            {proj.projectUrl && <p><a href={proj.projectUrl} target="_blank" rel="noopener noreferrer">View Project</a></p>}
            <Button onClick={() => handleEdit(proj)}>Edit</Button>
            <Button onClick={() => handleDelete(proj._id)} variant="outline">Delete</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPortfolio;
