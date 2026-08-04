import React, { useEffect } from 'react';
import './ProfileCard.css';

export const ProfileCard = ({
  avatarUrl = 'meera.jpg',
  name = 'Meera',
  role = 'UI/UX Designer & Frontend Developer',
  location = 'Kerala, India',
  email = 'meera@example.com',
  phone = '+91 98765 43210',
  website = 'www.meera.dev',
  bio = 'Passionate designer and developer creating beautiful, accessible, and responsive digital experiences.',
  skills = ['Figma', 'React', 'JavaScript', 'Tailwind CSS', 'UI Design'],
  socials = [
    { name: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/meerashyamnair' },
    { name: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', url: 'https://linkedin.com/in/meerashyamnair' },
    { name: 'Instagram', icon: 'fa-brands fa-instagram', url: 'https://instagram.com/' }
  ],
  status = 'Available for work',
  isModal = false,
  isOpen = true,
  onClose,
  ...props
}) => {
  useEffect(() => {
    if (!isModal || !isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isModal, isOpen, onClose]);

  if (isModal && !isOpen) return null;

  const cardContent = (
    <div className="profile-card-glass" onClick={(e) => e.stopPropagation()}>
      {isModal && (
        <button className="profile-card-close-btn" onClick={onClose} aria-label="Close profile card">
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      )}

      <div className="profile-card-header">
        <div className="status-badge">
          <span className="status-dot"></span>
          <span className="status-text">{status}</span>
        </div>
      </div>

      <div className="profile-avatar-container">
        <img src={avatarUrl} alt={name} className="profile-avatar" />
        <span className="profile-verified-badge" title="Verified Profile">
          <i className="fa-solid fa-check" aria-hidden="true"></i>
        </span>
      </div>

      <div className="profile-card-body">
        <h2 className="profile-name">{name}</h2>
        <p className="profile-role">{role}</p>
        <p className="profile-location">
          <i className="fa-solid fa-location-dot" aria-hidden="true"></i> {location}
        </p>

        <p className="profile-bio">{bio}</p>

        <div className="profile-info-list">
          <a href={`mailto:${email}`} className="profile-info-item">
            <div className="info-icon"><i className="fa-solid fa-envelope" aria-hidden="true"></i></div>
            <div className="info-text">
              <span className="info-label">Email</span>
              <span className="info-val">{email}</span>
            </div>
          </a>
          <a href={`tel:${phone.replace(/\s+/g, '')}`} className="profile-info-item">
            <div class="info-icon"><i className="fa-solid fa-phone" aria-hidden="true"></i></div>
            <div className="info-text">
              <span className="info-label">Phone</span>
              <span className="info-val">{phone}</span>
            </div>
          </a>
          <a href={`https://${website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noopener noreferrer" className="profile-info-item">
            <div className="info-icon"><i className="fa-solid fa-globe" aria-hidden="true"></i></div>
            <div className="info-text">
              <span className="info-label">Website</span>
              <span className="info-val">{website}</span>
            </div>
          </a>
        </div>

        <div className="profile-section">
          <span className="profile-section-title">Skills</span>
          <div className="profile-skills-tags">
            {skills.map((skill, index) => (
              <span key={index} className="profile-skill-chip">{skill}</span>
            ))}
          </div>
        </div>

        <div className="profile-section">
          <span className="profile-section-title">Social Links</span>
          <div className="profile-social-links">
            {socials.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-social-btn"
                aria-label={social.name}
              >
                <i className={social.icon} aria-hidden="true"></i>
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="profile-card-modal-overlay active" onClick={onClose} role="dialog" aria-modal="true">
        <div className="profile-card-modal-backdrop" />
        <div className="profile-card-wrapper modal-mode" {...props}>
          {cardContent}
        </div>
      </div>
    );
  }

  return (
    <div className="profile-card-wrapper" {...props}>
      {cardContent}
    </div>
  );
};

export default ProfileCard;
