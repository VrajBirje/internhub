import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { applyToInternship } from '../../store/studentApplicationSlice';
import type { Internship } from '../../store/InternshipSlice';
import { useNavigate } from 'react-router-dom';
import '../../assets/styles/ApplyModal.scss';

interface ApplyModalProps {
    internship: Internship;
    onClose: () => void;
}

const ApplyModal: React.FC<ApplyModalProps> = ({ internship, onClose }) => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { applying, error } = useAppSelector(state => state.studentApplications);

    const [coverLetter, setCoverLetter] = useState('');
    const [resumeUrl, setResumeUrl] = useState('');
    const [answers, setAnswers] = useState<Record<string, any>>({});

    const handleAnswerChange = (questionId: string, value: any, type: string) => {
        setAnswers(prev => {
            if (type === 'checkbox' || type === 'multiple_choice' && Array.isArray(value)) {
                // Assuming multiple choice handles single select here, but we check if it's an array
                return { ...prev, [questionId]: value };
            }
            if (type === 'checkbox_single') {
                const current = prev[questionId] || [];
                const option = value;
                if (current.includes(option)) {
                    return { ...prev, [questionId]: current.filter((o: string) => o !== option) };
                } else {
                    return { ...prev, [questionId]: [...current, option] };
                }
            }
            return { ...prev, [questionId]: value };
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Map answers object to the required array format
        const formattedAnswers = internship.questions?.map(q => {
            const val = answers[q._id!];
            return {
                question_id: q._id!,
                question_text: q.question_text,
                question_type: q.question_type,
                answer_text: (q.question_type === 'text' || q.question_type === 'textarea') ? val : undefined,
                selected_options: (q.question_type === 'multiple_choice' || q.question_type === 'checkbox' as any) 
                                 ? (Array.isArray(val) ? val : [val]) 
                                 : undefined,
                file_url: q.question_type === 'file' ? val : undefined,
                file_name: q.question_type === 'file' ? 'Uploaded_File' : undefined
            };
        }) || [];

        const payload = {
            internshipId: internship._id,
            data: {
                cover_letter: coverLetter,
                answers: formattedAnswers,
                resume: {
                    resumeFile: resumeUrl || 'https://my-storage.com/dummy-resume.pdf' // Fallback for testing
                }
            }
        };

        const resultAction = await dispatch(applyToInternship(payload));
        if (applyToInternship.fulfilled.match(resultAction)) {
            onClose();
            navigate('/student/applications');
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content apply-modal">
                <div className="modal-header">
                    <h2>Apply for {internship.title}</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                <form className="modal-body" onSubmit={handleSubmit}>
                    {error && <div className="error-message">{error}</div>}

                    <div className="form-group">
                        <label>Resume Link URL <span className="required">*</span></label>
                        <input 
                            type="url" 
                            required 
                            placeholder="Link to your resume (Drive, Dropbox, etc.)"
                            value={resumeUrl}
                            onChange={(e) => setResumeUrl(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Cover Letter <span className="required">*</span></label>
                        <textarea 
                            required 
                            rows={5}
                            placeholder="Why should you be hired for this role?"
                            value={coverLetter}
                            onChange={(e) => setCoverLetter(e.target.value)}
                        ></textarea>
                    </div>

                    {internship.questions?.length > 0 && (
                        <div className="custom-questions">
                            <h3>Employer Questions</h3>
                            {internship.questions.map(q => (
                                <div key={q._id} className="form-group">
                                    <label>
                                        {q.question_text} {q.is_required && <span className="required">*</span>}
                                    </label>
                                    
                                    {q.question_type === 'text' && (
                                        <input 
                                            type="text" 
                                            required={q.is_required} 
                                            value={answers[q._id!] || ''}
                                            onChange={(e) => handleAnswerChange(q._id!, e.target.value, 'text')}
                                        />
                                    )}

                                    {q.question_type === 'textarea' && (
                                        <textarea 
                                            rows={3}
                                            required={q.is_required}
                                            value={answers[q._id!] || ''}
                                            onChange={(e) => handleAnswerChange(q._id!, e.target.value, 'textarea')}
                                        />
                                    )}

                                    {q.question_type === 'multiple_choice' && (
                                        <div className="options-group">
                                            {q.options?.map(opt => (
                                                <label key={opt} className="radio-label">
                                                    <input 
                                                        type="radio" 
                                                        name={`q_${q._id}`} 
                                                        required={q.is_required && !answers[q._id!]}
                                                        value={opt}
                                                        checked={answers[q._id!] === opt}
                                                        onChange={(e) => handleAnswerChange(q._id!, e.target.value, 'multiple_choice')}
                                                    />
                                                    {opt}
                                                </label>
                                            ))}
                                        </div>
                                    )}

                                    {q.question_type === ('checkbox' as any) && (
                                        <div className="options-group">
                                            {q.options?.map(opt => (
                                                <label key={opt} className="checkbox-label">
                                                    <input 
                                                        type="checkbox" 
                                                        value={opt}
                                                        checked={(answers[q._id!] || []).includes(opt)}
                                                        onChange={(e) => handleAnswerChange(q._id!, e.target.value, 'checkbox_single')}
                                                    />
                                                    {opt}
                                                </label>
                                            ))}
                                        </div>
                                    )}

                                    {q.question_type === 'file' && (
                                        <input 
                                            type="url" 
                                            required={q.is_required} 
                                            placeholder="Link to file"
                                            value={answers[q._id!] || ''}
                                            onChange={(e) => handleAnswerChange(q._id!, e.target.value, 'file')}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="modal-footer">
                        <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-submit" disabled={applying}>
                            {applying ? 'Submitting...' : 'Submit Application'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ApplyModal;
