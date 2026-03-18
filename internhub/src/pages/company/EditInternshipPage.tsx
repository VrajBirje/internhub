// pages/company/EditInternshipPage.tsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save, X, Plus, Trash2, AlertCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store";
import { 
  fetchInternshipById, 
  updateInternship,
  type UpdateInternshipData,
  type Question,
  type Duration,
  type Location,
  type Stipend
} from "../../store/InternshipSlice";
import "../../assets/styles/EditInternshipPage.scss";

const EditInternshipPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const { currentInternship: internship, loading, updating, error } = useAppSelector((state: any) => state.internships);
  const [formData, setFormData] = useState<UpdateInternshipData>({});
  const [localError, setLocalError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Initialize form data when internship loads
  useEffect(() => {
    if (internship && id === internship._id) {
      setFormData({
        title: internship.title,
        description: internship.description,
        category_id: internship.category_id._id,
        skills_required: [...internship.skills_required],
        responsibilities: [...internship.responsibilities],
        perks: [...internship.perks],
        who_can_apply: internship.who_can_apply,
        number_of_openings: internship.number_of_openings,
        questions: internship.questions.map((q:any) => ({
          ...q,
          _id: q._id
        })),
        duration: { ...internship.duration },
        location: { ...internship.location },
        stipend: { ...internship.stipend },
        application_deadline: new Date(internship.application_deadline).toISOString().split('T')[0]
      });
    }
  }, [internship, id]);

  useEffect(() => {
    if (id) {
      dispatch(fetchInternshipById(id));
    }
  }, [dispatch, id]);

  // Handle input changes
  const handleInputChange = (field: keyof UpdateInternshipData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDurationChange = (field: keyof Duration, value: any) => {
    setFormData(prev => ({
      ...prev,
      duration: {
        ...prev.duration,
        [field]: value
      } as Duration
    }));
  };

  const handleLocationChange = (field: keyof Location, value: any) => {
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location,
        [field]: value
      } as Location
    }));
  };

  const handleStipendChange = (field: keyof Stipend, value: any) => {
    setFormData(prev => ({
      ...prev,
      stipend: {
        ...prev.stipend,
        [field]: value
      } as Stipend
    }));
  };

  // Array field handlers
  const handleArrayField = (
    field: 'skills_required' | 'responsibilities' | 'perks',
    value: string,
    action: 'add' | 'remove',
    index?: number
  ) => {
    const currentArray = formData[field] || [];
    let newArray: string[];

    if (action === 'add' && value.trim()) {
      newArray = [...currentArray, value.trim()];
    } else if (action === 'remove' && index !== undefined) {
      newArray = currentArray.filter((_, i) => i !== index);
    } else {
      return;
    }

    handleInputChange(field, newArray);
  };

  // Question handlers
  const handleQuestionChange = (index: number, field: keyof Question, value: any) => {
    const updatedQuestions = [...(formData.questions || [])];
    updatedQuestions[index] = {
      ...updatedQuestions[index],
      [field]: value
    };
    handleInputChange('questions', updatedQuestions);
  };

  const addQuestion = () => {
    const newQuestion: Question = {
      question_text: "",
      question_type: "text",
      is_required: false
    };
    handleInputChange('questions', [...(formData.questions || []), newQuestion]);
  };

  const removeQuestion = (index: number) => {
    const updatedQuestions = [...(formData.questions || [])];
    updatedQuestions.splice(index, 1);
    handleInputChange('questions', updatedQuestions);
  };

  const addOptionToQuestion = (questionIndex: number, option: string) => {
    if (!option.trim()) return;
    
    const updatedQuestions = [...(formData.questions || [])];
    const question = updatedQuestions[questionIndex];
    
    if (question.question_type === 'multiple_choice') {
      question.options = [...(question.options || []), option.trim()];
      handleInputChange('questions', updatedQuestions);
    }
  };

  const removeOptionFromQuestion = (questionIndex: number, optionIndex: number) => {
    const updatedQuestions = [...(formData.questions || [])];
    const question = updatedQuestions[questionIndex];
    
    if (question.question_type === 'multiple_choice' && question.options) {
      question.options = question.options.filter((_, i) => i !== optionIndex);
      handleInputChange('questions', updatedQuestions);
    }
  };

  const addFileTypeToQuestion = (questionIndex: number, fileType: string) => {
    if (!fileType.trim()) return;
    
    const updatedQuestions = [...(formData.questions || [])];
    const question = updatedQuestions[questionIndex];
    
    if (question.question_type === 'file') {
      question.file_types = [...(question.file_types || []), fileType.trim()];
      handleInputChange('questions', updatedQuestions);
    }
  };

  const removeFileTypeFromQuestion = (questionIndex: number, fileTypeIndex: number) => {
    const updatedQuestions = [...(formData.questions || [])];
    const question = updatedQuestions[questionIndex];
    
    if (question.question_type === 'file' && question.file_types) {
      question.file_types = question.file_types.filter((_, i) => i !== fileTypeIndex);
      handleInputChange('questions', updatedQuestions);
    }
  };

  // Form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setSuccessMessage(null);

    // Validation
    if (!formData.title?.trim()) {
      setLocalError("Title is required");
      return;
    }
    if (!formData.description?.trim()) {
      setLocalError("Description is required");
      return;
    }
    if (!formData.number_of_openings || formData.number_of_openings < 1) {
      setLocalError("Number of openings must be at least 1");
      return;
    }
    if (!formData.application_deadline) {
      setLocalError("Application deadline is required");
      return;
    }

    const deadlineDate = new Date(formData.application_deadline);
    if (deadlineDate <= new Date()) {
      setLocalError("Application deadline must be in the future");
      return;
    }

    // Prepare data for API
    const submissionData: UpdateInternshipData = {
      ...formData,
      application_deadline: deadlineDate.toISOString()
    };

    if (id) {
      const result = await dispatch(updateInternship({ id, data: submissionData }));
      
      if (result.meta.requestStatus === "fulfilled") {
        setSuccessMessage("Internship updated successfully!");
        setTimeout(() => {
          navigate(`/company/internships/${id}`);
        }, 1500);
      } else if (result.meta.requestStatus === "rejected") {
        setLocalError(error || "Failed to update internship");
      }
    }
  };

  const handleCancel = () => {
    navigate(`/company/internships/${id}`);
  };

  if (loading) {
    return (
      <div className="edit-internship-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading internship details...</p>
        </div>
      </div>
    );
  }

  if (!internship) {
    return (
      <div className="edit-internship-page">
        <div className="error-state">
          <AlertCircle size={48} />
          <h2>Internship not found</h2>
          <p>Unable to load internship details. Please try again.</p>
          <Link to="/company/internships" className="btn-primary">
            <ArrowLeft size={20} />
            Back to Internships
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-internship-page">
      <div className="page-header">
        <div className="header-content">
          <Link to={`/company/internships/${id}`} className="back-link">
            <ArrowLeft size={20} />
            Back to Internship
          </Link>
          <h1>Edit Internship</h1>
          <p>Update the details of your internship posting</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="edit-internship-form">
        {localError && (
          <div className="error-message">
            <AlertCircle size={20} />
            {localError}
          </div>
        )}

        {successMessage && (
          <div className="success-message">
            <span>✓</span>
            {successMessage}
          </div>
        )}

        <div className="form-sections">
          {/* Basic Information Section */}
          <section className="form-section">
            <div className="section-header">
              <h2>Basic Information</h2>
              <p>Core details about the internship</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group full-width">
                <label htmlFor="title">Internship Title *</label>
                <input
                  id="title"
                  type="text"
                  value={formData.title || ""}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., Full Stack Developer Intern"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  value={formData.description || ""}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe the internship role, responsibilities, and requirements..."
                  rows={6}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Category *</label>
                <select
                  id="category"
                  value={formData.category_id || ""}
                  onChange={(e) => handleInputChange('category_id', e.target.value)}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="68ab271462b44e0102fc6384">Web Development</option>
                  <option value="68ab271462b44e0102fc6385">Mobile Development</option>
                  <option value="68ab271462b44e0102fc6386">Data Science</option>
                  <option value="68ab271462b44e0102fc6387">Design</option>
                  <option value="68ab271462b44e0102fc6388">Marketing</option>
                  <option value="68ab271462b44e0102fc6389">Business</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="openings">Number of Openings *</label>
                <input
                  id="openings"
                  type="number"
                  min="1"
                  value={formData.number_of_openings || 1}
                  onChange={(e) => handleInputChange('number_of_openings', parseInt(e.target.value))}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="deadline">Application Deadline *</label>
                <input
                  id="deadline"
                  type="date"
                  value={formData.application_deadline || ""}
                  onChange={(e) => handleInputChange('application_deadline', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>
          </section>

          {/* Skills Required Section */}
          <section className="form-section">
            <div className="section-header">
              <h2>Skills Required</h2>
              <p>List the technical and soft skills needed</p>
            </div>
            
            <ArrayInputField
              label="Add a skill"
              items={formData.skills_required || []}
              onAdd={(value) => handleArrayField('skills_required', value, 'add')}
              onRemove={(index) => handleArrayField('skills_required', '', 'remove', index)}
              placeholder="e.g., React, Python, Communication"
            />
          </section>

          {/* Responsibilities Section */}
          <section className="form-section">
            <div className="section-header">
              <h2>Responsibilities</h2>
              <p>What will the intern be doing?</p>
            </div>
            
            <ArrayInputField
              label="Add a responsibility"
              items={formData.responsibilities || []}
              onAdd={(value) => handleArrayField('responsibilities', value, 'add')}
              onRemove={(index) => handleArrayField('responsibilities', '', 'remove', index)}
              placeholder="e.g., Develop new features, Write documentation"
            />
          </section>

          {/* Duration & Location Section */}
          <section className="form-section">
            <div className="section-header">
              <h2>Duration & Location</h2>
              <p>When and where will the internship take place?</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label>Duration *</label>
                <div className="duration-inputs">
                  <input
                    type="number"
                    min="1"
                    value={formData.duration?.duration_value || 3}
                    onChange={(e) => handleDurationChange('duration_value', parseInt(e.target.value))}
                    className="duration-value"
                  />
                  <select
                    value={formData.duration?.duration_unit || "Months"}
                    onChange={(e) => handleDurationChange('duration_unit', e.target.value)}
                  >
                    <option value="Months">Months</option>
                    <option value="Weeks">Weeks</option>
                    <option value="Days">Days</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Start Date Type *</label>
                <select
                  value={formData.duration?.start_date_type || "Immediately"}
                  onChange={(e) => handleDurationChange('start_date_type', e.target.value)}
                >
                  <option value="Immediately">Immediately</option>
                  <option value="Fixed Date">Fixed Date</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location Type *</label>
                <select
                  value={formData.location?.location_type || "Remote"}
                  onChange={(e) => handleLocationChange('location_type', e.target.value)}
                >
                  <option value="Remote">Remote</option>
                  <option value="On-site">On-site</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              {formData.location?.location_type === "On-site" && (
                <div className="form-group full-width">
                  <label>Address Details</label>
                  <input
                    type="text"
                    placeholder="Enter full address"
                    value={formData.location?.address?.street || ""}
                    onChange={(e) => handleLocationChange('address', {
                      ...formData.location?.address,
                      street: e.target.value
                    })}
                  />
                </div>
              )}
            </div>
          </section>

          {/* Stipend Section */}
          <section className="form-section">
            <div className="section-header">
              <h2>Stipend & Compensation</h2>
              <p>Details about the stipend (if any)</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.stipend?.is_paid || false}
                    onChange={(e) => handleStipendChange('is_paid', e.target.checked)}
                  />
                  Paid Internship
                </label>
              </div>

              {formData.stipend?.is_paid && (
                <>
                  <div className="form-group">
                    <label>Minimum Amount *</label>
                    <div className="currency-input">
                      <span className="currency-symbol">₹</span>
                      <input
                        type="number"
                        min="0"
                        value={formData.stipend?.min_amount || 0}
                        onChange={(e) => handleStipendChange('min_amount', parseInt(e.target.value))}
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Maximum Amount (Optional)</label>
                    <div className="currency-input">
                      <span className="currency-symbol">₹</span>
                      <input
                        type="number"
                        min="0"
                        value={formData.stipend?.max_amount || ""}
                        onChange={(e) => handleStipendChange('max_amount', parseInt(e.target.value) || undefined)}
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Payment Period *</label>
                    <select
                      value={formData.stipend?.stipend_period || "Per Month"}
                      onChange={(e) => handleStipendChange('stipend_period', e.target.value)}
                    >
                      <option value="Per Month">Per Month</option>
                      <option value="Per Week">Per Week</option>
                      <option value="One-time">One-time</option>
                      <option value="Performance Based">Performance Based</option>
                    </select>
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Perks & Benefits Section */}
          <section className="form-section">
            <div className="section-header">
              <h2>Perks & Benefits</h2>
              <p>What extra benefits do you offer?</p>
            </div>
            
            <ArrayInputField
              label="Add a perk"
              items={formData.perks || []}
              onAdd={(value) => handleArrayField('perks', value, 'add')}
              onRemove={(index) => handleArrayField('perks', '', 'remove', index)}
              placeholder="e.g., Certificate, Letter of recommendation, Flexible hours"
            />
          </section>

          {/* Application Questions Section */}
          <section className="form-section">
            <div className="section-header">
              <h2>Application Questions</h2>
              <p>Custom questions for applicants to answer</p>
            </div>
            
            <div className="questions-container">
              {(formData.questions || []).map((question, index) => (
                <div key={index} className="question-card">
                  <div className="question-header">
                    <h3>Question {index + 1}</h3>
                    <button
                      type="button"
                      onClick={() => removeQuestion(index)}
                      className="remove-question-btn"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <div className="question-form">
                    <div className="form-group">
                      <label>Question Text *</label>
                      <input
                        type="text"
                        value={question.question_text}
                        onChange={(e) => handleQuestionChange(index, 'question_text', e.target.value)}
                        placeholder="e.g., Why are you interested in this internship?"
                        required
                      />
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label>Question Type</label>
                        <select
                          value={question.question_type}
                          onChange={(e) => handleQuestionChange(index, 'question_type', e.target.value)}
                        >
                          <option value="text">Short Answer</option>
                          <option value="textarea">Long Answer</option>
                          <option value="multiple_choice">Multiple Choice</option>
                          <option value="file">File Upload</option>
                        </select>
                      </div>
                      
                      <div className="form-group">
                        <label className="checkbox-label">
                          <input
                            type="checkbox"
                            checked={question.is_required}
                            onChange={(e) => handleQuestionChange(index, 'is_required', e.target.checked)}
                          />
                          Required Question
                        </label>
                      </div>
                    </div>

                    {/* Question Type Specific Fields */}
                    {(question.question_type === 'text' || question.question_type === 'textarea') && (
                      <div className="form-group">
                        <label>Maximum Length (Characters)</label>
                        <input
                          type="number"
                          min="1"
                          value={question.max_length || 500}
                          onChange={(e) => handleQuestionChange(index, 'max_length', parseInt(e.target.value))}
                          placeholder="500"
                        />
                      </div>
                    )}

                    {question.question_type === 'multiple_choice' && (
                      <div className="multiple-choice-section">
                        <label>Options (One per line)</label>
                        <div className="options-input">
                          <div className="input-with-button">
                            <input
                              type="text"
                              placeholder="Add an option"
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  addOptionToQuestion(index, (e.target as HTMLInputElement).value);
                                  (e.target as HTMLInputElement).value = '';
                                }
                              }}
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                const input = (e.currentTarget.parentElement?.querySelector('input') as HTMLInputElement);
                                addOptionToQuestion(index, input.value);
                                input.value = '';
                              }}
                              className="add-option-btn"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          
                          <div className="options-list">
                            {question.options?.map((option: any, optIndex: number) => (
                              <div key={optIndex} className="option-item">
                                <span>{option}</span>
                                <button
                                  type="button"
                                  onClick={() => removeOptionFromQuestion(index, optIndex)}
                                  className="remove-option-btn"
                                >
                                  <X size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {question.question_type === 'file' && (
                      <div className="file-types-section">
                        <label>Allowed File Types</label>
                        <div className="file-types-input">
                          <div className="input-with-button">
                            <input
                              type="text"
                              placeholder="e.g., pdf, docx, jpg"
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  addFileTypeToQuestion(index, (e.target as HTMLInputElement).value);
                                  (e.target as HTMLInputElement).value = '';
                                }
                              }}
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                const input = (e.currentTarget.parentElement?.querySelector('input') as HTMLInputElement);
                                addFileTypeToQuestion(index, input.value);
                                input.value = '';
                              }}
                              className="add-filetype-btn"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          
                          <div className="file-types-list">
                            {question.file_types?.map((fileType: any, ftIndex: number) => (
                              <div key={ftIndex} className="filetype-item">
                                <span>.{fileType}</span>
                                <button
                                  type="button"
                                  onClick={() => removeFileTypeFromQuestion(index, ftIndex)}
                                  className="remove-filetype-btn"
                                >
                                  <X size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              <button
                type="button"
                onClick={addQuestion}
                className="add-question-btn"
              >
                <Plus size={20} />
                Add Question
              </button>
            </div>
          </section>

          {/* Who Can Apply Section */}
          <section className="form-section">
            <div className="section-header">
              <h2>Who Can Apply</h2>
              <p>Eligibility criteria for applicants</p>
            </div>
            
            <div className="form-group full-width">
              <textarea
                value={formData.who_can_apply || ""}
                onChange={(e) => handleInputChange('who_can_apply', e.target.value)}
                placeholder="e.g., Students currently enrolled in a Bachelor's or Master's program in Computer Science or related field..."
                rows={4}
              />
              <p className="field-hint">Describe the ideal candidate and any specific requirements</p>
            </div>
          </section>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="btn-cancel"
              disabled={updating}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-save"
              disabled={updating}
            >
              {updating ? (
                <>
                  <div className="spinner"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save size={20} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

// Array Input Field Component
interface ArrayInputFieldProps {
  label: string;
  items: string[];
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  placeholder: string;
}

const ArrayInputField: React.FC<ArrayInputFieldProps> = ({
  label,
  items,
  onAdd,
  onRemove,
  placeholder
}) => {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    if (inputValue.trim()) {
      onAdd(inputValue);
      setInputValue("");
    }
  };

  return (
    <div className="array-input-field">
      <div className="input-with-button">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={placeholder}
          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAdd())}
        />
        <button
          type="button"
          onClick={handleAdd}
          className="add-item-btn"
        >
          <Plus size={16} />
        </button>
      </div>
      
      <div className="items-list">
        {items.map((item: any, index: number) => (
          <div key={index} className="item-tag">
            <span>{item}</span>
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="remove-item-btn"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditInternshipPage;