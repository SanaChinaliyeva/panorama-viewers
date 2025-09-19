import React, { useState } from 'react';
import { Button } from '../UI';
import { ContactFormData } from '../../types';

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>;
  projectId?: string;
  className?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({
  onSubmit,
  projectId,
  className = '',
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
    interestedIn: '',
    preferredContactMethod: 'email',
    projectId,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setSubmitSuccess(true);
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        interestedIn: '',
        preferredContactMethod: 'email',
        projectId,
      });
    } catch (error) {
      console.error('Form submission error:', error);
      setErrors({ message: 'Failed to submit form. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof ContactFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
    
    // Clear success message when user starts editing
    if (submitSuccess) {
      setSubmitSuccess(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className={`text-center p-8 ${className}`}>
        <div className="text-4xl mb-4">✅</div>
        <h3>Thank you for your inquiry!</h3>
        <p>We've received your message and will get back to you within 24 hours.</p>
        <Button onClick={() => setSubmitSuccess(false)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form className={`max-w-2xl mx-auto p-8 ${className}`} onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="flex flex-col">
          <label htmlFor="name" className="mb-2 font-medium">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`p-3 border rounded-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Enter your full name"
            disabled={isSubmitting}
          />
          {errors.name && <span className="text-red-500 text-sm mt-1">{errors.name}</span>}
        </div>

        <div className="flex flex-col">
          <label htmlFor="email" className="mb-2 font-medium">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`p-3 border rounded-md ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Enter your email address"
            disabled={isSubmitting}
          />
          {errors.email && <span className="text-red-500 text-sm mt-1">{errors.email}</span>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="flex flex-col">
          <label htmlFor="phone" className="mb-2 font-medium">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`p-3 border rounded-md ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Enter your phone number"
            disabled={isSubmitting}
          />
          {errors.phone && <span className="text-red-500 text-sm mt-1">{errors.phone}</span>}
        </div>

        <div className="flex flex-col">
          <label htmlFor="preferredContactMethod" className="mb-2 font-medium">
            Preferred Contact Method
          </label>
          <select
            id="preferredContactMethod"
            name="preferredContactMethod"
            value={formData.preferredContactMethod}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-md"
            disabled={isSubmitting}
          >
            <option value="email">Email</option>
            <option value="phone">Phone Call</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col mb-4">
        <label htmlFor="interestedIn" className="mb-2 font-medium">
          What are you interested in?
        </label>
        <input
          type="text"
          id="interestedIn"
          name="interestedIn"
          value={formData.interestedIn}
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-md"
          placeholder="e.g., 2-bedroom apartment, office space, etc."
          disabled={isSubmitting}
        />
      </div>

      <div className="flex flex-col mb-4">
        <label htmlFor="message" className="mb-2 font-medium">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          className={`p-3 border rounded-md resize-vertical ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
          placeholder="Tell us about your requirements, questions, or any specific details..."
          rows={5}
          disabled={isSubmitting}
        />
        {errors.message && <span className="text-red-500 text-sm mt-1">{errors.message}</span>}
      </div>

      <div className="mt-8">
        <Button
          type="submit"
          size="lg"
          fullWidth
          isLoading={isSubmitting}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending Message...' : 'Send Message'}
        </Button>
      </div>

      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          By submitting this form, you agree to our privacy policy. 
          We'll only use your information to respond to your inquiry.
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
