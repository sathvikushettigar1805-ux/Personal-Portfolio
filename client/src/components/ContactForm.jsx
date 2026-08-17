import { useState } from 'react';
import { submitContactForm } from '../services/contactService';

const initialFormState = {
  name: '',
  email: '',
  message: '',
};

function ContactForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateClientSide = () => {
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return 'Please fill in all fields.';
    }

    if (formData.message.trim().length < 10) {
      return 'Message must be at least 10 characters long.';
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const clientError = validateClientSide();

    if (clientError) {
      setStatus('error');
      setStatusMessage(clientError);
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const result = await submitContactForm(formData);

      setStatus('success');
      setStatusMessage(result.message || 'Message sent successfully!');
      setFormData(initialFormState);
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        err.response?.data?.error ||
          'Something went wrong. Please try again later.'
      );
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="name">Name</label>

        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
        />
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>

        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
        />
      </div>

      <div className="form-field">
        <label htmlFor="message">Message</label>

        <textarea
          id="message"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me a bit about what you'd like to discuss..."
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'success' && (
        <p className="form-status form-status-success" role="status">
          {statusMessage}
        </p>
      )}

      {status === 'error' && (
        <p className="form-status form-status-error" role="alert">
          {statusMessage}
        </p>
      )}
    </form>
  );
}

export default ContactForm;