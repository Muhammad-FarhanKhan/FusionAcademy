import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './courseDetails.css';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    const storedCourses = JSON.parse(localStorage.getItem('academyCourses')) || [];
    const selectedCourse = storedCourses.find(c => c.id === id);
    
    if (selectedCourse) {
      setCourse(selectedCourse);
    } else {
      setCourse({
        title: 'Specialized Engineering Track',
        category: 'Custom Core',
        duration: 'Self-Paced',
        level: 'General Track',
        image: '',
        videoLink: ''
      });
    }

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser && currentUser.dashboardData?.ongoingCourses) {
      const alreadyAdded = currentUser.dashboardData.ongoingCourses.some(c => c.id === id);
      setIsEnrolled(alreadyAdded);
    }
  }, [id]);

  const handleEnrollment = () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    if (!currentUser) {
      navigate('/login');
      return;
    }

    if (!currentUser.dashboardData) {
      currentUser.dashboardData = { ongoingCourses: [], recentActivity: [] };
    }
    if (!currentUser.dashboardData.ongoingCourses) {
      currentUser.dashboardData.ongoingCourses = [];
    }
    if (!currentUser.dashboardData.recentActivity) {
      currentUser.dashboardData.recentActivity = [];
    }

    const isAlreadyEnrolled = currentUser.dashboardData.ongoingCourses.some(c => c.id === id);
    if (isAlreadyEnrolled) return;

    const targetCourseInstance = {
      id: id,
      title: course.title,
      category: course.category,
      duration: course.duration,
      progressPercentage: '10%',
      completedModules: 0,
      totalModules: 5
    };

    currentUser.dashboardData.ongoingCourses.push(targetCourseInstance);
    currentUser.dashboardData.recentActivity.unshift(`Successfully enrolled in ${course.title}!`);

    const updatedUsersList = registeredUsers.map(user => {
      if (user.email === currentUser.email) {
        return { ...user, dashboardData: currentUser.dashboardData };
      }
      return user;
    });

    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsersList));
    
    setIsEnrolled(true);
  };

  const getEmbedUrl = (url) => {
    if (!url) return null;
    let videoId = '';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      videoId = match[2];
      return `https://youtube.com{videoId}`;
    }
    return null;
  };

  if (!course) return <div className="details-loader">Parsing System Parameters...</div>;

  const embedVideoUrl = getEmbedUrl(course.videoLink);

  return (
    <div className="details-page-grid">
      <div className="details-main-content-column">
        <button onClick={() => navigate('/courses')} className="btn-back-navigation">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Course Catalog
        </button>

        <header className="course-detail-hero">
          <div className="hero-top-meta">
            <span className="detail-category-badge">{course.category}</span>
          </div>
          <h1>{course.title}</h1>
          
          <div className="action-control-banner">
            {isEnrolled ? (
              <div className="enrollment-status-badge">
                <span className="badge-pulse-dot"></span>
                Active Track Enrolled
              </div>
            ) : (
              <button onClick={handleEnrollment} className="btn-enroll-action">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Enroll In Course Architecture
              </button>
            )}
          </div>
        </header>

        <section className="video-streaming-workspace">
          <div className="workspace-header-row">
            <h3>Interactive Learning Interface</h3>
            {course.videoLink && (
              <a 
                href={course.videoLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-external-redirect-link"
              >
                Launch Learning Resource
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            )}
          </div>

          <div className="player-aspect-container">
            {embedVideoUrl ? (
              <iframe
                src={embedVideoUrl}
                title={course.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="embedded-video-iframe"
              ></iframe>
            ) : (
              <div className="empty-stream-canvas-placeholder">
                <div className="placeholder-graphic-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polygon points="23 7 16 12 23 17 23 7"></polygon>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                  </svg>
                </div>
                <h4>No Embedded Preview Stream Available</h4>
                <p>Use the 'Launch Learning Resource' button above if a link is attached, or read manual module configurations.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <aside className="metadata-metrics-sidebar-column">
        <h3>Track Overview Metrics</h3>
        <p className="sidebar-meta-desc">Core logistical parameters for this learning sequence</p>
        
        <div className="metrics-vertical-list">
          {course.image && (
            <div className="sidebar-thumbnail-preview-card">
              <img src={course.image} alt={course.title} />
            </div>
          )}

          <div className="metric-specification-card">
            <div className="metric-meta-row">
              <div className="metric-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div className="metric-text-box">
                <span className="metric-label">Duration Track</span>
                <h4 className="metric-value">{course.duration}</h4>
              </div>
            </div>
          </div>

          <div className="metric-specification-card">
            <div className="metric-meta-row">
              <div className="metric-icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <div className="metric-text-box">
                <span className="metric-label">Difficulty Tier</span>
                <h4 className="metric-value">{course.level}</h4>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default CourseDetails;
