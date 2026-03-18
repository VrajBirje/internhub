import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../../store';
import {
  addAddress,
  updateAddress,
  removeAddress,
  addContact,
  updateContact,
  removeContact,
  nextStep,
  prevStep,
} from '../../../store/companyRegistrationSlice';
import '../../../assets/styles/studentregister.scss';

const addressTypeOptions = ['Headquarters', 'Office', 'Other'] as const;

const Step3AddressContacts: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { addresses, contacts } = useSelector((state: RootState) => state.companyRegistration);

  const [newAddress, setNewAddress] = useState({
    addressType: 'Headquarters' as 'Headquarters' | 'Office' | 'Other',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: 'India',
    pincode: '',
    isPrimary: addresses.length === 0,
  });

  const [newContact, setNewContact] = useState({
    contactName: '',
    designation: '',
    email: '',
    phoneNumber: '',
    isPrimary: contacts.length === 0,
  });

  const [isEditingAddress, setIsEditingAddress] = useState<number | null>(null);
  const [isEditingContact, setIsEditingContact] = useState<number | null>(null);

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAddress.addressLine1 && newAddress.city && newAddress.state && newAddress.pincode) {
      dispatch(addAddress(newAddress));
      resetAddressForm();
    }
  };

  const handleEditAddress = (index: number) => {
    setIsEditingAddress(index);
    setNewAddress({ ...addresses[index] });
  };

  const handleUpdateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditingAddress !== null && newAddress.addressLine1 && newAddress.city && newAddress.state && newAddress.pincode) {
      dispatch(updateAddress({ index: isEditingAddress, address: newAddress }));
      resetAddressForm();
      setIsEditingAddress(null);
    }
  };

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (newContact.contactName && newContact.email && newContact.phoneNumber) {
      dispatch(addContact(newContact));
      resetContactForm();
    }
  };

  const handleEditContact = (index: number) => {
    setIsEditingContact(index);
    setNewContact({ ...contacts[index] });
  };

  const handleUpdateContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditingContact !== null && newContact.contactName && newContact.email && newContact.phoneNumber) {
      dispatch(updateContact({ index: isEditingContact, contact: newContact }));
      resetContactForm();
      setIsEditingContact(null);
    }
  };

  const handleAddressChange = (field: keyof typeof newAddress) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setNewAddress({ ...newAddress, [field]: e.target.value });
  };

  const handleContactChange = (field: keyof typeof newContact) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setNewContact({ ...newContact, [field]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (addresses.length > 0 && contacts.length > 0) {
      dispatch(nextStep());
    }
  };

  const handleBack = () => {
    dispatch(prevStep());
  };

  const resetAddressForm = () => {
    setNewAddress({
      addressType: 'Headquarters',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      country: 'India',
      pincode: '',
      isPrimary: false,
    });
  };

  const resetContactForm = () => {
    setNewContact({
      contactName: '',
      designation: '',
      email: '',
      phoneNumber: '',
      isPrimary: false,
    });
  };

  const isAddressFormValid = () => {
    return (
      newAddress.addressLine1.trim() !== '' &&
      newAddress.city.trim() !== '' &&
      newAddress.state.trim() !== '' &&
      newAddress.pincode.trim() !== ''
    );
  };

  const isContactFormValid = () => {
    return (
      newContact.contactName.trim() !== '' &&
      newContact.email.trim() !== '' &&
      newContact.phoneNumber.trim() !== ''
    );
  };

  const isStepValid = () => {
    return addresses.length > 0 && contacts.length > 0;
  };

  return (
    <div className="company-form">
      <h2 className="section-title">
        <span className="step-number">3</span>
        Addresses & Contacts
      </h2>

      {/* Addresses Section */}
      <div className="addresses-contacts-section">
        <div className="section-header">
          <h3>Company Addresses</h3>
          <p>Add at least one company address</p>
        </div>

        {addresses.length === 0 ? (
          <div className="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <h4>No addresses added</h4>
            <p>Add your first company address to continue</p>
          </div>
        ) : (
          <div className="addresses-list">
            {addresses.map((address, index) => (
              <div key={index} className="address-card">
                <div className="address-card-header">
                  <div className="badge-container">
                    <span className={`address-badge ${address.addressType.toLowerCase()}`}>
                      {address.addressType}
                    </span>
                    {address.isPrimary && (
                      <span className="address-badge primary">
                        Primary
                      </span>
                    )}
                  </div>
                  <div className="actions">
                    <button
                      type="button"
                      className="edit-btn"
                      onClick={() => handleEditAddress(index)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => dispatch(removeAddress(index))}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="address-card-body">
                  <div className="address-details">
                    <p><strong>{address.addressLine1}</strong></p>
                    {address.addressLine2 && <p>{address.addressLine2}</p>}
                    <p>{address.city}, {address.state}</p>
                    <p>{address.country} - {address.pincode}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Address Form */}
        <form 
          onSubmit={isEditingAddress !== null ? handleUpdateAddress : handleAddAddress}
          className="company-form-section"
        >
          <h4>{isEditingAddress !== null ? 'Edit Address' : 'Add New Address'}</h4>
          
          <div className="company-grid-2">
            <div className="company-field">
              <label htmlFor="addressType">
                Address Type
              </label>
              <div className="company-select-wrapper">
                <select
                  id="addressType"
                  value={newAddress.addressType}
                  onChange={handleAddressChange('addressType')}
                >
                  {addressTypeOptions.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="company-field">
              <label className="company-checkbox">
                <input
                  type="checkbox"
                  checked={newAddress.isPrimary}
                  onChange={(e) => setNewAddress({ ...newAddress, isPrimary: e.target.checked })}
                />
                <span>Set as primary address</span>
              </label>
            </div>
          </div>

          <div className="company-grid-2">
            <div className="company-field">
              <label htmlFor="addressLine1" className="required">
                Address Line 1
              </label>
              <input
                type="text"
                id="addressLine1"
                value={newAddress.addressLine1}
                onChange={handleAddressChange('addressLine1')}
                placeholder="Building, Street"
                required
              />
            </div>

            <div className="company-field">
              <label htmlFor="addressLine2">
                Address Line 2 (Optional)
              </label>
              <input
                type="text"
                id="addressLine2"
                value={newAddress.addressLine2}
                onChange={handleAddressChange('addressLine2')}
                placeholder="Area, Landmark"
              />
            </div>
          </div>

          <div className="company-grid-4">
            <div className="company-field">
              <label htmlFor="city" className="required">
                City
              </label>
              <input
                type="text"
                id="city"
                value={newAddress.city}
                onChange={handleAddressChange('city')}
                required
              />
            </div>

            <div className="company-field">
              <label htmlFor="state" className="required">
                State
              </label>
              <input
                type="text"
                id="state"
                value={newAddress.state}
                onChange={handleAddressChange('state')}
                required
              />
            </div>

            <div className="company-field">
              <label htmlFor="pincode" className="required">
                Pincode
              </label>
              <input
                type="text"
                id="pincode"
                value={newAddress.pincode}
                onChange={handleAddressChange('pincode')}
                required
                pattern="[0-9]{6}"
                maxLength={6}
              />
            </div>

            <div className="company-field">
              <label htmlFor="country">
                Country
              </label>
              <input
                type="text"
                id="country"
                value={newAddress.country}
                onChange={handleAddressChange('country')}
              />
            </div>
          </div>

          <div className="company-actions">
            {isEditingAddress !== null && (
              <button
                type="button"
                className="company-btn company-btn-outline"
                onClick={() => {
                  resetAddressForm();
                  setIsEditingAddress(null);
                }}
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className={`company-btn company-btn-primary ${!isAddressFormValid() ? 'disabled' : ''}`}
              disabled={!isAddressFormValid()}
            >
              {isEditingAddress !== null ? 'Update Address' : 'Add Address'}
            </button>
          </div>
        </form>
      </div>

      {/* Contacts Section */}
      <div className="addresses-contacts-section">
        <div className="section-header">
          <h3>Contact Persons</h3>
          <p>Add at least one contact person</p>
        </div>

        {contacts.length === 0 ? (
          <div className="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <h4>No contacts added</h4>
            <p>Add your first contact person to continue</p>
          </div>
        ) : (
          <div className="contacts-list">
            {contacts.map((contact, index) => (
              <div key={index} className="contact-card">
                <div className="contact-card-header">
                  <div className="badge-container">
                    {contact.isPrimary && (
                      <span className="contact-badge primary">
                        Primary Contact
                      </span>
                    )}
                  </div>
                  <div className="actions">
                    <button
                      type="button"
                      className="edit-btn"
                      onClick={() => handleEditContact(index)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => dispatch(removeContact(index))}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="contact-card-body">
                  <div className="contact-details">
                    <div className="contact-name">{contact.contactName}</div>
                    {contact.designation && (
                      <div className="contact-designation">{contact.designation}</div>
                    )}
                    <div className="contact-info">
                      <div className="contact-email">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                          <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                        {contact.email}
                      </div>
                      <div className="contact-phone">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                        {contact.phoneNumber}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Contact Form */}
        <form 
          onSubmit={isEditingContact !== null ? handleUpdateContact : handleAddContact}
          className="company-form-section"
        >
          <h4>{isEditingContact !== null ? 'Edit Contact' : 'Add New Contact'}</h4>
          
          <div className="company-grid-2">
            <div className="company-field">
              <label htmlFor="contactName" className="required">
                Contact Name
              </label>
              <input
                type="text"
                id="contactName"
                value={newContact.contactName}
                onChange={handleContactChange('contactName')}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="company-field">
              <label htmlFor="designation">
                Designation (Optional)
              </label>
              <input
                type="text"
                id="designation"
                value={newContact.designation}
                onChange={handleContactChange('designation')}
                placeholder="HR Manager, CEO, etc."
              />
            </div>
          </div>

          <div className="company-grid-2">
            <div className="company-field">
              <label htmlFor="contactEmail" className="required">
                Email Address
              </label>
              <input
                type="email"
                id="contactEmail"
                value={newContact.email}
                onChange={handleContactChange('email')}
                placeholder="john.doe@company.com"
                required
              />
            </div>

            <div className="company-field">
              <label htmlFor="phoneNumber" className="required">
                Phone Number
              </label>
              <input
                type="tel"
                id="phoneNumber"
                value={newContact.phoneNumber}
                onChange={handleContactChange('phoneNumber')}
                placeholder="9876543210"
                required
                pattern="[0-9]{10}"
                maxLength={10}
              />
              <span className="company-hint">10 digits without country code</span>
            </div>
          </div>

          <div className="company-field">
            <label className="company-checkbox">
              <input
                type="checkbox"
                checked={newContact.isPrimary}
                onChange={(e) => setNewContact({ ...newContact, isPrimary: e.target.checked })}
              />
              <span>Set as primary contact person</span>
            </label>
          </div>

          <div className="company-actions">
            {isEditingContact !== null && (
              <button
                type="button"
                className="company-btn company-btn-outline"
                onClick={() => {
                  resetContactForm();
                  setIsEditingContact(null);
                }}
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className={`company-btn company-btn-primary ${!isContactFormValid() ? 'disabled' : ''}`}
              disabled={!isContactFormValid()}
            >
              {isEditingContact !== null ? 'Update Contact' : 'Add Contact'}
            </button>
          </div>
        </form>
      </div>

      {/* Navigation */}
      <div className="company-actions">
        <button
          type="button"
          className="company-btn company-btn-outline"
          onClick={handleBack}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <button
          type="button"
          className={`company-btn company-btn-primary ${!isStepValid() ? 'disabled' : ''}`}
          onClick={handleSubmit}
          disabled={!isStepValid()}
        >
          Review & Submit
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Step3AddressContacts;