// pages/company/CompanyProfile.tsx
import React, { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../../store";
import {
  fetchCompanyProfile,
  updateCompanyDetails,
  addAddress,
  updateAddress,
  deleteAddress,
  addContact,
  updateContact,
  deleteContact,
  type CompanyAddress,
  type CompanyContact
} from "../../store/CompanySlice";
import {
  Building,
  Globe,
  MapPin,
  Phone,
  Mail,
  Edit2,
  Trash2,
  Plus,
  Check,
  X
} from "lucide-react";
import "../../assets/styles/CompanyProfile.scss";

const CompanyProfile: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profile, loading, updating } = useAppSelector((state) => state.company);

  const [editingField, setEditingField] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    companyName: "",
    description: "",
    industry: "",
    websiteUrl: "",
    foundedYear: "",
    companySize: "1-10",
    logoUrl: ""
  });

  const [addressForm, setAddressForm] = useState<Omit<CompanyAddress, '_id'>>({
    addressType: "Office",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
    isPrimary: false
  });

  const [contactForm, setContactForm] = useState<Omit<CompanyContact, '_id'>>({
    contactName: "",
    designation: "",
    email: "",
    phoneNumber: "",
    isPrimary: false
  });

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  useEffect(() => {
    dispatch(fetchCompanyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setFormData({
        companyName: profile.companyName || "",
        description: profile.description || "",
        industry: profile.industry || "",
        websiteUrl: profile.websiteUrl || "",
        foundedYear: profile.foundedYear?.toString() || "",
        companySize: profile.companySize || "1-10",
        logoUrl: profile.logoUrl || ""
      });
    }
  }, [profile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setAddressForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSave = async () => {
    // Convert foundedYear from string to number
    const dataToSend = {
      ...formData,
      foundedYear: formData.foundedYear ? parseInt(formData.foundedYear, 10) : undefined
    };

    await dispatch(updateCompanyDetails(dataToSend));
    setEditingField(null);
  };

  const handleAddAddress = async () => {
    await dispatch(addAddress(addressForm));
    setShowAddressForm(false);
    setAddressForm({
      addressType: "Office",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
      isPrimary: false
    });
  };

  const handleAddContact = async () => {
    await dispatch(addContact(contactForm));
    setShowContactForm(false);
    setContactForm({
      contactName: "",
      designation: "",
      email: "",
      phoneNumber: "",
      isPrimary: false
    });
  };

  const handleDeleteAddress = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      await dispatch(deleteAddress(id));
    }
  };

  const handleDeleteContact = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      await dispatch(deleteContact(id));
    }
  };

  const companySizeOptions = [
    '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10000+'
  ];

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading company profile...</p>
      </div>
    );
  }

  return (
    <div className="company-profile">
      <div className="profile-header">
        <h1>
          <Building size={24} />
          Company Profile
        </h1>
        <p className="subtitle">Manage your company information and settings</p>
      </div>

      {/* Profile Completion Card */}
      {profile && (
        <div className="completion-card">
          <div className="completion-info">
            <h3>Profile Completion</h3>
            <p>Complete your profile to increase trust with candidates</p>
          </div>
          <div className="completion-progress">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${profile.profileCompletion}%` }}
              />
            </div>
            <span className="percentage">{profile.profileCompletion}%</span>
          </div>
        </div>
      )}

      <div className="profile-content">
        {/* Left Column - Company Details */}
        <div className="left-column">
          <div className="details-card">
            <div className="card-header">
              <h2>Company Details</h2>
              {editingField !== 'details' ? (
                <button
                  className="edit-btn"
                  onClick={() => setEditingField('details')}
                >
                  <Edit2 size={16} />
                  Edit
                </button>
              ) : (
                <div className="edit-actions">
                  <button
                    className="save-btn"
                    onClick={handleSave}
                    disabled={updating}
                  >
                    {updating ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setEditingField(null)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="details-form">
              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  disabled={editingField !== 'details'}
                  className={editingField === 'details' ? 'editable' : ''}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  disabled={editingField !== 'details'}
                  className={editingField === 'details' ? 'editable' : ''}
                  rows={4}
                  placeholder="Describe your company..."
                />
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Industry</label>
                  <input
                    type="text"
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    disabled={editingField !== 'details'}
                    className={editingField === 'details' ? 'editable' : ''}
                  />
                </div>

                <div className="form-group">
                  <label>Founded Year</label>
                  <input
                    type="number"
                    name="foundedYear"
                    value={formData.foundedYear}
                    onChange={handleInputChange}
                    disabled={editingField !== 'details'}
                    className={editingField === 'details' ? 'editable' : ''}
                    min="1900"
                    max={new Date().getFullYear()}
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Website URL</label>
                  <div className="input-with-icon">
                    <Globe size={18} />
                    <input
                      type="url"
                      name="websiteUrl"
                      value={formData.websiteUrl}
                      onChange={handleInputChange}
                      disabled={editingField !== 'details'}
                      className={editingField === 'details' ? 'editable' : ''}
                      placeholder="https://example.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Company Size</label>
                  <select
                    name="companySize"
                    value={formData.companySize}
                    onChange={handleInputChange}
                    disabled={editingField !== 'details'}
                    className={editingField === 'details' ? 'editable' : ''}
                  >
                    {companySizeOptions.map(size => (
                      <option key={size} value={size}>{size} employees</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Logo URL</label>
                <input
                  type="url"
                  name="logoUrl"
                  value={formData.logoUrl}
                  onChange={handleInputChange}
                  disabled={editingField !== 'details'}
                  className={editingField === 'details' ? 'editable' : ''}
                  placeholder="https://example.com/logo.jpg"
                />
                {formData.logoUrl && (
                  <div className="logo-preview">
                    <img src={formData.logoUrl} alt="Logo preview" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Addresses & Contacts */}
        <div className="right-column">
          {/* Addresses Card */}
          <div className="addresses-card">
            <div className="card-header">
              <h2>
                <MapPin size={20} />
                Addresses
              </h2>
              <button
                className="add-btn"
                onClick={() => setShowAddressForm(true)}
              >
                <Plus size={16} />
                Add Address
              </button>
            </div>

            {showAddressForm && (
              <div className="address-form">
                <h3>Add New Address</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Address Type</label>
                    <select
                      name="addressType"
                      value={addressForm.addressType}
                      onChange={handleAddressChange}
                    >
                      <option value="Headquarters">Headquarters</option>
                      <option value="Office">Office</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Primary Address</label>
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="isPrimary"
                        checked={addressForm.isPrimary}
                        onChange={handleAddressChange}
                      />
                      <span>Set as primary</span>
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label>Address Line 1 *</label>
                  <input
                    type="text"
                    name="addressLine1"
                    value={addressForm.addressLine1}
                    onChange={handleAddressChange}
                    placeholder="Street address"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Address Line 2</label>
                  <input
                    type="text"
                    name="addressLine2"
                    value={addressForm.addressLine2}
                    onChange={handleAddressChange}
                    placeholder="Apartment, suite, etc."
                  />
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      name="city"
                      value={addressForm.city}
                      onChange={handleAddressChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>State *</label>
                    <input
                      type="text"
                      name="state"
                      value={addressForm.state}
                      onChange={handleAddressChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Country</label>
                    <input
                      type="text"
                      name="country"
                      value={addressForm.country}
                      onChange={handleAddressChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      value={addressForm.pincode}
                      onChange={handleAddressChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    className="save-btn"
                    onClick={handleAddAddress}
                    disabled={!addressForm.addressLine1 || !addressForm.city || !addressForm.state || !addressForm.pincode}
                  >
                    <Check size={16} />
                    Save Address
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setShowAddressForm(false)}
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="addresses-list">
              {profile?.addresses && profile.addresses.length > 0 ? (
                profile.addresses.map((address) => (
                  <div
                    key={address._id}
                    className={`address-item ${address.isPrimary ? 'primary' : ''}`}
                  >
                    <div className="address-header">
                      <div className="address-type">
                        <MapPin size={16} />
                        <span>{address.addressType}</span>
                        {address.isPrimary && (
                          <span className="primary-badge">Primary</span>
                        )}
                      </div>
                      <div className="address-actions">
                        <button
                          className="delete-btn"
                          onClick={() => address._id && handleDeleteAddress(address._id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="address-content">
                      <p>{address.addressLine1}</p>
                      {address.addressLine2 && <p>{address.addressLine2}</p>}
                      <p>{address.city}, {address.state}, {address.country} - {address.pincode}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <MapPin size={48} />
                  <p>No addresses added yet</p>
                  <small>Add your company addresses</small>
                </div>
              )}
            </div>
          </div>

          {/* Contacts Card */}
          <div className="contacts-card">
            <div className="card-header">
              <h2>
                <Phone size={20} />
                Contacts
              </h2>
              <button
                className="add-btn"
                onClick={() => setShowContactForm(true)}
              >
                <Plus size={16} />
                Add Contact
              </button>
            </div>

            {showContactForm && (
              <div className="contact-form">
                <h3>Add New Contact</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Contact Name *</label>
                    <input
                      type="text"
                      name="contactName"
                      value={contactForm.contactName}
                      onChange={handleContactChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Designation</label>
                    <input
                      type="text"
                      name="designation"
                      value={contactForm.designation}
                      onChange={handleContactChange}
                    />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Email *</label>
                    <div className="input-with-icon">
                      <Mail size={18} />
                      <input
                        type="email"
                        name="email"
                        value={contactForm.email}
                        onChange={handleContactChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <div className="input-with-icon">
                      <Phone size={18} />
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={contactForm.phoneNumber}
                        onChange={handleContactChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="isPrimary"
                      checked={contactForm.isPrimary}
                      onChange={handleContactChange}
                    />
                    <span>Set as primary contact</span>
                  </label>
                </div>

                <div className="form-actions">
                  <button
                    className="save-btn"
                    onClick={handleAddContact}
                    disabled={!contactForm.contactName || !contactForm.email || !contactForm.phoneNumber}
                  >
                    <Check size={16} />
                    Save Contact
                  </button>
                  <button
                    className="cancel-btn"
                    onClick={() => setShowContactForm(false)}
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="contacts-list">
              {profile?.contacts && profile.contacts.length > 0 ? (
                profile.contacts.map((contact) => (
                  <div
                    key={contact._id}
                    className={`contact-item ${contact.isPrimary ? 'primary' : ''}`}
                  >
                    <div className="contact-header">
                      <div className="contact-info">
                        <h4>{contact.contactName}</h4>
                        {contact.designation && <p className="designation">{contact.designation}</p>}
                      </div>
                      <div className="contact-actions">
                        {contact.isPrimary && (
                          <span className="primary-badge">Primary</span>
                        )}
                        <button
                          className="delete-btn"
                          onClick={() => contact._id && handleDeleteContact(contact._id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="contact-content">
                      <div className="contact-detail">
                        <Mail size={14} />
                        <span>{contact.email}</span>
                      </div>
                      <div className="contact-detail">
                        <Phone size={14} />
                        <span>{contact.phoneNumber}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <Phone size={48} />
                  <p>No contacts added yet</p>
                  <small>Add your company contacts</small>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;