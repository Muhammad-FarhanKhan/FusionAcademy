import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './courses.css';

const Courses = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [courses, setCourses] = useState([]);
  
  const [newCourse, setNewCourse] = useState({
    title: '',
    category: '',
    image: '',
    level: 'Beginner',
    duration: '8 Weeks',
    videoLink: ''
  });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('academyCourses')) || [];
    setCourses(stored);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 400;
        const scaleSize = MAX_WIDTH / img.width;
        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scaleSize;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const optimizedBase64 = canvas.toDataURL('image/jpeg', 0.7);
        setNewCourse(prevState => ({ ...prevState, image: optimizedBase64 }));
      };
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newCourse.title || !newCourse.image || !newCourse.category) return;

    const createdTrack = {
      ...newCourse,
      id: 'custom-' + Date.now()
    };

    const updatedCatalog = [createdTrack, ...courses];
    setCourses(updatedCatalog);
    localStorage.setItem('academyCourses', JSON.stringify(updatedCatalog));

    setNewCourse({
      title: '',
      category: '',
      image: '',
      level: 'Beginner',
      duration: '8 Weeks',
      videoLink: ''
    });
    setIsModalOpen(false);
  };

  const handleDeleteCourse = (e, courseId, courseTitle) => {
    e.stopPropagation();
    const confirmVerification = window.confirm(`Warning: Are you absolutely sure you want to permanently delete "${courseTitle}" from the academy catalog?`);
    if (confirmVerification) {
      const remainingTracks = courses.filter(course => course.id !== courseId);
      setCourses(remainingTracks);
      localStorage.setItem('academyCourses', JSON.stringify(remainingTracks));
    }
  };

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="courses-page-wrapper">
      <header className="courses-header-section">
        <div className="header-text-block">
          <h1>Course Catalog Hub</h1>
          <p>Deploy and organize enterprise-grade customized learning modules seamlessly</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn-add-course-trigger">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Custom Track
        </button>
      </header>

      <div className="courses-control-panel">
        <div className="search-bar-wrapper">
          <span className="search-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search by keywords, course parameters, or specific fields..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="courses-grid-layout">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div 
              className="course-card-item" 
              key={course.id}
              onClick={() => navigate(`/courses/${course.id}`)}
            >
              <div className="course-card-graphic">
                <img src={course.image} alt={course.title} className="course-optimized-thumbnail" />
                <span className="course-category-badge">{course.category}</span>
                <button 
                  className="btn-card-delete-action"
                  onClick={(e) => handleDeleteCourse(e, course.id, course.title)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </div>
              
              <div className="course-card-body">
                <h3>{course.title}</h3>
              </div>
            </div>
          ))
        ) : (
          <div className="no-courses-found">
            <span className="no-results-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            <h3>No Course Modules Found</h3>
            <p>Your workspace environment catalog is empty. Click 'Add Custom Track' above to populate courses.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="modal-overlay-backdrop">
          <div className="modal-form-container">
            <div className="modal-form-header">
              <h2>Create Course Track</h2>
              <button onClick={() => setIsModalOpen(false)} className="btn-close-modal">✕</button>
            </div>
            
            <form onSubmit={handleFormSubmit} className="modal-interactive-form">
              <div className="modal-form-group">
                <label>Course Title</label>
                <input
                  type="text"
                  placeholder="e.g. Next.js Core Systems Architecture"
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                  required
                />
              </div>

              <div className="modal-form-grid-row">
                <div className="modal-form-group">
                  <label>Custom Field Category</label>
                  <input
                    type="text"
                    placeholder="e.g. Cybersecurity, DevOps, Web Dev"
                    value={newCourse.category}
                    onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                    required
                  />
                </div>

                <div className="modal-form-group">
                  <label>Duration Track</label>
                  <input
                    type="text"
                    placeholder="e.g. 12 Weeks"
                    value={newCourse.duration}
                    onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="modal-form-group">
                <label>Streaming Resource Link (Optional - YouTube / Media URL)</label>
                <input
                  type="url"
                  placeholder="https://youtube.com..."
                  value={newCourse.videoLink}
                  onChange={(e) => setNewCourse({ ...newCourse, videoLink: e.target.value })}
                />
              </div>

              <div className="modal-form-grid-row">
                <div className="modal-form-group">
                  <label>Difficulty Tier</label>
                  <select
                    value={newCourse.level}
                    onChange={(e) => setNewCourse({ ...newCourse, level: e.target.value })}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Beginner to Advanced">Beginner to Advanced</option>
                  </select>
                </div>

                <div className="modal-form-group">
                  <label>Thumbnail Capture</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    required
                    className="file-input-control"
                  />
                </div>
              </div>

              {newCourse.image && (
                <div className="form-image-preview-box">
                  <p>Web Speed Processing Guard Active</p>
                  <img src={newCourse.image} alt="Preview" />
                </div>
              )}

              <button type="submit" className="btn-submit-new-course">Publish Course Module</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
