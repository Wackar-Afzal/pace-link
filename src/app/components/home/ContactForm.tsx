'use client';

import { useState } from 'react';
import { Upload } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    agreeToTerms: false,
    files: [] as File[]
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, agreeToTerms: e.target.checked }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setFormData(prev => ({ ...prev, files: [...prev.files, ...filesArray] }));
    }
  };

  const handleRemoveFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader label="COUNT ON US" />

        <div className="flex flex-col lg:flex-row justify-start items-start gap-8 lg:gap-16">

              {/* Left Column - Content */}
              <div className="flex flex-col justify-start items-start w-full lg:w-1/2">
                {/* Label */}

                {/* Main Headline */}
            <h2 className="typography-h1 text-heading-primary mb-6">
              UPLOAD YOUR DOCUMENTS
            </h2>

            {/* Description */}
            <p className="typography-body-lg text-gray-600 mb-6 italic">
              "Let us elevate your growth with our expert dispatch services."
            </p>

            {/* Additional Questions */}
            <div className="typography-body text-gray-700 mb-8 space-y-4">
              <p>Do want a customized dispatch tailored to your way work? Do you want to outsource your dispatch and focus more on strategic activities? Is it important to you to increase your gross revenue and reduce your dispatch cost?</p>
            </div>

            {/* CTA Text */}
            <p className="typography-body-lg text-heading-primary font-bold">
              Fill in the form NOW!
            </p>
          </div>

          {/* Right Column - Contact Form */}
          <div className="flex items-start w-full lg:w-1/2">
            <form className="w-full space-y-6" onSubmit={(e) => e.preventDefault()}>
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block typography-small text-heading-primary mb-2">
                  Your name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary typography-body"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block typography-small text-heading-primary mb-2">
                  Your email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary typography-body"
                  required
                />
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block typography-small text-heading-primary mb-2">
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary typography-body"
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block typography-small text-heading-primary mb-2">
                  Your message (optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary typography-body resize-y"
                ></textarea>
              </div>

              {/* File Upload Field */}
              <div>
                <label htmlFor="files" className="block typography-small text-heading-primary mb-2">
                  Upload Documents
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors duration-300">
                  <input
                    type="file"
                    id="files"
                    name="files"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label htmlFor="files" className="cursor-pointer flex flex-col items-center">
                    <Upload size={32} className="text-gray-400 mb-2" />
                    <span className="typography-body text-gray-600 mb-1">
                      Click to upload or drag and drop
                    </span>
                    <span className="typography-small text-gray-400">
                      PDF, DOC, DOCX (Max 10MB)
                    </span>
                  </label>
                </div>
                
                {/* Display uploaded files */}
                {formData.files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {formData.files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded border border-gray-200">
                        <span className="typography-small text-gray-700 truncate flex-1">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveFile(index)}
                          className="ml-2 text-red-600 hover:text-red-800 typography-small"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Checkbox */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="agreeToTerms"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleCheckboxChange}
                  className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                  required
                />
                <label htmlFor="agreeToTerms" className="typography-small text-gray-700 flex-1">
                  I agree to have a sales person reach me via SMS, email and call regarding dispatch services.
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-primary w-full uppercase"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
