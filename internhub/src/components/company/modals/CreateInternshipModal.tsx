// components/company/modals/CreateInternshipModal.tsx
import React, { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../store";
import { createInternship } from "../../../store/InternshipSlice";
import "../../../assets/styles/CreateInternshipModal.scss";

interface CreateInternshipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const CreateInternshipModal: React.FC<CreateInternshipModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const dispatch = useAppDispatch();
  const { creating, error } = useAppSelector((state: any) => state.internships);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category_id: "",
    skills_required: [] as string[],
    responsibilities: [] as string[],
    perks: [] as string[],
    number_of_openings: 1,
    duration: {
      duration_value: 3,
      duration_unit: "Months" as "Days" | "Weeks" | "Months",
      start_date_type: "Immediately" as "Immediately" | "Fixed Date" | "Flexible",
    },
    location: {
      location_type: "Remote" as "Remote" | "On-site" | "Hybrid",
    },
    stipend: {
      is_paid: false,
      min_amount: 0,
      currency: "INR",
      stipend_period: "Per Month" as "Per Month" | "Per Week" | "One-time" | "Performance Based",
    },
    application_deadline: "",
  });
  const [skillInput, setSkillInput] = useState("");
  const [responsibilityInput, setResponsibilityInput] = useState("");
  const [perkInput, setPerkInput] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = {
      ...formData,
      application_deadline: new Date(formData.application_deadline).toISOString(),
    };

    const result = await dispatch(createInternship(data));
    
    if (result.meta.requestStatus === "fulfilled") {
      onClose();
      if (onSuccess) onSuccess();
      resetForm();
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category_id: "",
      skills_required: [],
      responsibilities: [],
      perks: [],
      number_of_openings: 1,
      duration: {
        duration_value: 3,
        duration_unit: "Months",
        start_date_type: "Immediately",
      },
      location: {
        location_type: "Remote",
      },
      stipend: {
        is_paid: false,
        min_amount: 0,
        currency: "INR",
        stipend_period: "Per Month",
      },
      application_deadline: "",
    });
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setFormData({
        ...formData,
        skills_required: [...formData.skills_required, skillInput.trim()],
      });
      setSkillInput("");
    }
  };

  const removeSkill = (index: number) => {
    setFormData({
      ...formData,
      skills_required: formData.skills_required.filter((_, i) => i !== index),
    });
  };

  const addResponsibility = () => {
    if (responsibilityInput.trim()) {
      setFormData({
        ...formData,
        responsibilities: [...formData.responsibilities, responsibilityInput.trim()],
      });
      setResponsibilityInput("");
    }
  };

  const removeResponsibility = (index: number) => {
    setFormData({
      ...formData,
      responsibilities: formData.responsibilities.filter((_, i) => i !== index),
    });
  };

  const addPerk = () => {
    if (perkInput.trim()) {
      setFormData({
        ...formData,
        perks: [...formData.perks, perkInput.trim()],
      });
      setPerkInput("");
    }
  };

  const removePerk = (index: number) => {
    setFormData({
      ...formData,
      perks: formData.perks.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Post New Internship</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="internship-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-section">
            <h3>Basic Information</h3>
            
            <div className="form-group">
              <label>Internship Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Full Stack Developer Intern"
                required
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the internship role, responsibilities, and requirements..."
                rows={4}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select
                  value={formData.category_id}
                  onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="68ab271462b44e0102fc6384">Web Development</option>
                  <option value="68ab271462b44e0102fc6385">Mobile Development</option>
                  <option value="68ab271462b44e0102fc6386">Data Science</option>
                  <option value="68ab271462b44e0102fc6387">Design</option>
                </select>
              </div>

              <div className="form-group">
                <label>Number of Openings *</label>
                <input
                  type="number"
                  min="1"
                  value={formData.number_of_openings}
                  onChange={(e) => setFormData({ ...formData, number_of_openings: parseInt(e.target.value) })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Skills Required</h3>
            <div className="array-input">
              <div className="input-with-button">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  placeholder="e.g., React, Node.js, Python"
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                />
                <button type="button" onClick={addSkill} className="add-btn">
                  <Plus size={16} />
                </button>
              </div>
              <div className="tags-container">
                {formData.skills_required.map((skill, index) => (
                  <span key={index} className="tag">
                    {skill}
                    <button type="button" onClick={() => removeSkill(index)} className="tag-remove">
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Responsibilities</h3>
            <div className="array-input">
              <div className="input-with-button">
                <input
                  type="text"
                  value={responsibilityInput}
                  onChange={(e) => setResponsibilityInput(e.target.value)}
                  placeholder="e.g., Develop new features, Write clean code"
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addResponsibility())}
                />
                <button type="button" onClick={addResponsibility} className="add-btn">
                  <Plus size={16} />
                </button>
              </div>
              <div className="tags-container">
                {formData.responsibilities.map((responsibility, index) => (
                  <span key={index} className="tag">
                    {responsibility}
                    <button type="button" onClick={() => removeResponsibility(index)} className="tag-remove">
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Duration & Location</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Duration *</label>
                <div className="duration-inputs">
                  <input
                    type="number"
                    min="1"
                    value={formData.duration.duration_value}
                    onChange={(e) => setFormData({
                      ...formData,
                      duration: { ...formData.duration, duration_value: parseInt(e.target.value) }
                    })}
                    className="duration-value"
                  />
                  <select
                    value={formData.duration.duration_unit}
                    onChange={(e) => setFormData({
                      ...formData,
                      duration: { ...formData.duration, duration_unit: e.target.value as any }
                    })}
                  >
                    <option value="Months">Months</option>
                    <option value="Weeks">Weeks</option>
                    <option value="Days">Days</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Location Type *</label>
                <select
                  value={formData.location.location_type}
                  onChange={(e) => setFormData({
                    ...formData,
                    location: { ...formData.location, location_type: e.target.value as any }
                  })}
                >
                  <option value="Remote">Remote</option>
                  <option value="On-site">On-site</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Stipend & Deadline</h3>
            <div className="form-row">
              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.stipend.is_paid}
                    onChange={(e) => setFormData({
                      ...formData,
                      stipend: { ...formData.stipend, is_paid: e.target.checked }
                    })}
                  />
                  Paid Internship
                </label>
                {formData.stipend.is_paid && (
                  <div className="stipend-inputs">
                    <input
                      type="number"
                      min="0"
                      value={formData.stipend.min_amount}
                      onChange={(e) => setFormData({
                        ...formData,
                        stipend: { ...formData.stipend, min_amount: parseInt(e.target.value) }
                      })}
                      placeholder="Minimum amount"
                    />
                    <select
                      value={formData.stipend.stipend_period}
                      onChange={(e) => setFormData({
                        ...formData,
                        stipend: { ...formData.stipend, stipend_period: e.target.value as any }
                      })}
                    >
                      <option value="Per Month">Per Month</option>
                      <option value="Per Week">Per Week</option>
                      <option value="One-time">One-time</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Application Deadline *</label>
                <input
                  type="date"
                  value={formData.application_deadline}
                  onChange={(e) => setFormData({ ...formData, application_deadline: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Perks & Benefits</h3>
            <div className="array-input">
              <div className="input-with-button">
                <input
                  type="text"
                  value={perkInput}
                  onChange={(e) => setPerkInput(e.target.value)}
                  placeholder="e.g., Certificate, Letter of recommendation"
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addPerk())}
                />
                <button type="button" onClick={addPerk} className="add-btn">
                  <Plus size={16} />
                </button>
              </div>
              <div className="tags-container">
                {formData.perks.map((perk, index) => (
                  <span key={index} className="tag">
                    {perk}
                    <button type="button" onClick={() => removePerk(index)} className="tag-remove">
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-outline">
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={creating}>
              {creating ? "Creating..." : "Post Internship"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInternshipModal;