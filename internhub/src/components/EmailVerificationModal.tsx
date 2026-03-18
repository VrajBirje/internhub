import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import '../assets/styles/EmailVerificationModal.scss';

interface EmailVerificationModalProps {
  email: string;
  isOpen: boolean;
  onClose: () => void;
  onVerificationSuccess?: () => void;
}

const EmailVerificationModal: React.FC<EmailVerificationModalProps> = ({
  email,
  isOpen,
  onClose,
  onVerificationSuccess,
}) => {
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
      await axios.post(`${BACKEND_URL}/api/auth/verify-email`, {
        email,
        otp: fullOtp
      });

      setSuccess(true);
      setVerificationStatus('verified');

      if (onVerificationSuccess) {
        onVerificationSuccess();
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid or expired OTP');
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
      await axios.post(`${BACKEND_URL}/api/auth/send-verification-email`, { 
        email,
        type: 'otp' 
      });
      setCountdown(60);
      
      // Focus first input after sending
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setResendLoading(false);
    }
  };

  /* ---------------- INITIAL OTP SEND ON MODAL OPEN ---------------- */
  useEffect(() => {
    if (isOpen && email && !success) {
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
          <h2>Verify Your Email</h2>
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
              <p>Your email has been verified. You may continue.</p>

              <button className="any-button" onClick={handleClose}>
                Continue
              </button>
            </div>
          ) : (
            <>
              {/* INFO */}
              <div className="verification-info">
                <div className="email-display">
                  <span className="email-label">Email:</span>
                  <span className="email-value">{email}</span>
                </div>

                <p className="description">
                  We've sent a 6-digit verification code to your email.
                  Enter it below to verify your account.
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
              {error && <div className="error-message">{error}</div>}

              {/* ACTIONS */}
              <div className="action-buttons">
                <button
                  className="any-button"
                  onClick={handleVerifyOtp}
                  disabled={loading || getFullOtp().length !== 6}
                >
                  {loading ? 'Verifying...' : 'Verify Email'}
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
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmailVerificationModal;