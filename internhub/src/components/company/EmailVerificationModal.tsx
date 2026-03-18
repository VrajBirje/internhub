import React, { useState, useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../store';
import { setEmailVerified } from '../../store/companyRegistrationSlice';
import '../../assets/styles/CompanyEmailVerificationModal.scss';

interface CompanyEmailVerificationModalProps {
  email: string;
  isOpen: boolean;
  onClose: () => void;
  onVerificationSuccess?: () => void;
}

const CompanyEmailVerificationModal: React.FC<CompanyEmailVerificationModalProps> = ({
  email,
  isOpen,
  onClose,
  onVerificationSuccess,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'checking' | 'verified'>('pending');
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>(Array(6).fill(null));

  const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

  // Focus first input on mount
  useEffect(() => {
    if (isOpen && inputRefs.current[0]) {
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Initialize refs array
  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, 6);
  }, []);

  // Set ref for each input
  const setInputRef = (index: number) => (element: HTMLInputElement | null) => {
    inputRefs.current[index] = element;
  };

  // Handle OTP input changes
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow numbers
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1); // Only take first character
    setOtp(newOtp);
    setError(null);

    // Auto-focus next input
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    if (!/^\d{6}$/.test(pastedData)) {
      setError('Please paste exactly 6 digits');
      return;
    }
    
    const digits = pastedData.split('');
    const newOtp = [...otp];
    digits.slice(0, 6).forEach((digit, index) => {
      newOtp[index] = digit;
    });
    setOtp(newOtp);
    
    // Focus last input
    setTimeout(() => {
      inputRefs.current[5]?.focus();
    }, 0);
  };

  // Get full OTP as string
  const getFullOtp = () => otp.join('');

  /* ---------------- VERIFY OTP ---------------- */
  const handleVerifyOtp = async () => {
    const fullOtp = getFullOtp();
    
    if (fullOtp.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }

    if (!/^\d{6}$/.test(fullOtp)) {
      setError('OTP must contain only numbers');
      return;
    }

    setLoading(true);
    setError(null);
    setVerificationStatus('checking');

    try {
      console.log('Verifying OTP for email:', email);
      console.log('OTP:', fullOtp);
      console.log('Backend URL:', BACKEND_URL);

      // Use company verification endpoint
      const response = await fetch(`${BACKEND_URL}/api/companies/verify/email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          otp: fullOtp
        })
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);

      const data = await response.json();
      console.log('Response data:', data);

      if (!response.ok) {
        // Log detailed error information
        console.error('Verification failed:', {
          status: response.status,
          statusText: response.statusText,
          data: data
        });
        
        // Try to extract error message from response
        let errorMessage = 'Verification failed';
        if (data && data.message) {
          errorMessage = data.message;
        } else if (data && data.error) {
          errorMessage = data.error;
        } else if (response.status === 400) {
          errorMessage = 'Invalid request. Please check your OTP and try again.';
        } else if (response.status === 401) {
          errorMessage = 'Unauthorized. Please try again.';
        } else if (response.status === 404) {
          errorMessage = 'Endpoint not found. Please contact support.';
        } else if (response.status >= 500) {
          errorMessage = 'Server error. Please try again later.';
        }
        
        throw new Error(errorMessage);
      }

      console.log('Verification successful:', data);
      setSuccess(true);
      setVerificationStatus('verified');

      // Dispatch email verification success
      dispatch(setEmailVerified());

      if (onVerificationSuccess) {
        onVerificationSuccess();
      }
    } catch (err: any) {
      console.error('Verification error:', err);
      console.error('Error details:', {
        name: err.name,
        message: err.message,
        stack: err.stack
      });
      
      setError(err.message || 'Invalid or expired OTP. Please try again.');
      setVerificationStatus('pending');
      
      // Clear OTP on error
      setOtp(['', '', '', '', '', '']);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- RESEND COUNTDOWN ---------------- */
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown]);

  /* ---------------- SEND OTP ---------------- */
  const handleSendOtp = async () => {
    if (!email || countdown > 0) return;

    setResendLoading(true);
    setError(null);
    setOtp(['', '', '', '', '', '']); // Clear OTP fields

    try {
      console.log('Sending OTP to email:', email);
      
      // Use company resend endpoint
      const response = await fetch(`${BACKEND_URL}/api/companies/verify/resend`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email })
      });

      console.log('Resend response status:', response.status);

      const data = await response.json();
      console.log('Resend response data:', data);

      if (!response.ok) {
        let errorMessage = 'Failed to send OTP';
        if (data && data.message) {
          errorMessage = data.message;
        } else if (data && data.error) {
          errorMessage = data.error;
        }
        throw new Error(errorMessage);
      }

      setCountdown(60);
      
      // Focus first input after sending
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    } catch (err: any) {
      console.error('Resend error:', err);
      setError(err.message || 'Failed to send OTP. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  /* ---------------- INITIAL OTP SEND ON MODAL OPEN ---------------- */
  useEffect(() => {
    if (isOpen && email && !success) {
      console.log('Modal opened, sending initial OTP to:', email);
      handleSendOtp();
    }
  }, [isOpen, email]); // Run when modal opens or email changes

  /* ---------------- CLOSE MODAL ---------------- */
  const handleClose = () => {
    setError(null);
    setOtp(['', '', '', '', '', '']);
    setSuccess(false);
    setVerificationStatus('pending');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="email-verification-modal-overlay">
      <div className="email-verification-modal">

        {/* HEADER */}
        <div className="modal-header">
          <h2>Verify Your Company Email</h2>
          <button 
            className="close-button" 
            onClick={handleClose}
            disabled={!success}
            title={success ? 'Close' : 'Email must be verified first'}
          >
            &times;
          </button>
        </div>

        {/* BODY */}
        <div className="modal-body">

          {/* ✅ SUCCESS STATE */}
          {success && verificationStatus === 'verified' ? (
            <div className="success-state">
              <div className="success-icon">✓</div>
              <h3>Email Verified Successfully!</h3>
              <p>Your company email has been verified. Your registration is now complete.</p>

              <button className="any-button" onClick={handleClose}>
                Continue
              </button>
            </div>
          ) : (
            <>
              {/* INFO */}
              <div className="verification-info">
                <div className="email-display">
                  <span className="email-label">Company Email:</span>
                  <span className="email-value">{email}</span>
                </div>

                <p className="description">
                  We've sent a 6-digit verification code to your company email.
                  Enter it below to verify your company account.
                </p>

                {/* OTP INPUT */}
                <div className="otp-container">
                  <div className="otp-inputs">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        ref={setInputRef(index)}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={index === 0 ? handlePaste : undefined}
                        className={`otp-input ${error ? 'error' : ''}`}
                        disabled={loading || resendLoading}
                        autoComplete="off"
                      />
                    ))}
                  </div>
                  <div className="otp-hint">
                    Enter the 6-digit code from your email
                  </div>
                </div>

                {/* STATUS INDICATOR */}
                {verificationStatus === 'checking' && (
                  <div className="checking-status">
                    <div className="spinner"></div>
                    <span>Verifying...</span>
                  </div>
                )}
              </div>

              {/* ERROR */}
              {error && (
                <div className="error-message">
                  <p>{error}</p>
                  <p style={{ fontSize: '12px', marginTop: '4px', color: '#666' }}>
                    Check browser console for detailed error information.
                  </p>
                </div>
              )}

              {/* ACTIONS */}
              <div className="action-buttons">
                <button
                  className="any-button"
                  onClick={handleVerifyOtp}
                  disabled={loading || getFullOtp().length !== 6}
                >
                  {loading ? (
                    <>
                      <span className="spinner-small"></span>
                      Verifying...
                    </>
                  ) : (
                    'Verify Email'
                  )}
                </button>

                <button
                  className="outline-button"
                  onClick={handleSendOtp}
                  disabled={resendLoading || countdown > 0}
                >
                  {countdown > 0
                    ? `Resend in ${countdown}s`
                    : resendLoading
                      ? 'Sending...'
                      : 'Resend Code'}
                </button>
              </div>
            </>
          )}
        </div>

        {/* FOOTER */}
        <div className="modal-footer">
          <p className="footer-note">
            Didn't receive the code? Check your spam folder or try resending.
            If the problem persists, please contact support.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyEmailVerificationModal;