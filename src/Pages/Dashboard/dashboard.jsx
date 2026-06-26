import React, { useEffect, useState } from 'react';
import './dashboard.css';

const Dashboard = () => {
  const [student, setStudent] = useState(null);
  const [catalogCourses, setCatalogCourses] = useState([]);
  const [currentDayName, setCurrentDayName] = useState('');
  const [weeklyHours, setWeeklyHours] = useState([]);

  useEffect(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const currentDay = days[new Date().getDay()];
    setCurrentDayName(currentDay);

    const initializeAnalyticsData = () => {
      let storedUser = JSON.parse(localStorage.getItem('currentUser'));
      const storedCatalog = JSON.parse(localStorage.getItem('academyCourses')) || [];
      
      if (!storedUser) {
        storedUser = {
          fullName: 'Developer Academic Guest',
          email: 'guest.workspace@fusion.edu',
          phone: '+92 300 0000000',
          id: 'usr_dev_sandbox',
          dashboardData: {
            profileSummary: 'Core Engineering Infrastructure Active Sandboxed Workspace Environment',
            recentActivity: [
              { text: "System catalog memory initialized successfully.", timestamp: Date.now() },
              { text: "Logged into dynamic workspace layer.", timestamp: Date.now() }
            ]
          }
        };
        localStorage.setItem('currentUser', JSON.stringify(storedUser));
      }

      const lastResetTime = localStorage.getItem('graphLastResetTimestamp');
      const now = Date.now();
      const oneWeekInMs = 7 * 24 * 60 * 60 * 1000;

      let defaultWeeklyHours = [
        { day: 'Mon', hours: 0, percentage: '0%' },
        { day: 'Tue', hours: 0, percentage: '0%' },
        { day: 'Wed', hours: 0, percentage: '0%' },
        { day: 'Thu', hours: 0, percentage: '0%' },
        { day: 'Fri', hours: 0, percentage: '0%' },
        { day: 'Sat', hours: 0, percentage: '0%' },
        { day: 'Sun', hours: 0, percentage: '0%' }
      ];

      if (!lastResetTime || (now - parseInt(lastResetTime)) >= oneWeekInMs) {
        localStorage.setItem('graphLastResetTimestamp', now.toString());
        localStorage.setItem('weeklyStudyAnalytics', JSON.stringify(defaultWeeklyHours));
      }

      const activeAnalytics = JSON.parse(localStorage.getItem('weeklyStudyAnalytics')) || defaultWeeklyHours;

      if (storedUser.dashboardData?.recentActivity) {
        const validActivities = storedUser.dashboardData.recentActivity.filter(activity => {
          if (typeof activity === 'string') return true;
          return (now - activity.timestamp) < oneWeekInMs;
        });
        if (validActivities.length !== storedUser.dashboardData.recentActivity.length) {
          storedUser.dashboardData.recentActivity = validActivities;
          localStorage.setItem('currentUser', JSON.stringify(storedUser));
        }
      }

      setStudent(storedUser);
      setCatalogCourses(storedCatalog);
      setWeeklyHours(activeAnalytics);
    };

    initializeAnalyticsData();

    const trackTimeInterval = setInterval(() => {
      const activeAnalytics = JSON.parse(localStorage.getItem('weeklyStudyAnalytics')) || [];
      if (activeAnalytics.length === 0) return;

      const updatedAnalytics = activeAnalytics.map(item => {
        if (item.day === currentDay) {
          const addedHours = 1 / 3600;
          const updatedHours = item.hours + addedHours;
          const maxExpectedHours = 2; 
          const computedPercentage = Math.min((updatedHours / maxExpectedHours) * 100, 100);
          
          return {
            ...item,
            hours: updatedHours,
            percentage: `${computedPercentage}%`
          };
        }
        return item;
      });

      localStorage.setItem('weeklyStudyAnalytics', JSON.stringify(updatedAnalytics));
      setWeeklyHours(updatedAnalytics);
    }, 1000);

    return () => clearInterval(trackTimeInterval);
  }, [currentDayName]);

  if (!student) {
    return (
      <div className="dashboard-loader-frame">
        <div className="spinner-accent-ring"></div>
        <h2>Synchronizing Profile Parameters...</h2>
      </div>
    );
  }

  const formatActivityText = (activity) => {
    if (typeof activity === 'string') return activity;
    return activity.text;
  };

  const displayTimeFriendly = (hoursValue) => {
    const totalSeconds = Math.floor(hoursValue * 3600);
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    return `${hrs}h ${mins}m ${secs}s`;
  };

  return (
    <div className="dashboard-content-wrapper">
      <header className="dashboard-welcome-section">
        <div className="welcome-text-meta">
          <h1>Welcome, {student.fullName}</h1>
          <p className="profile-summary-text">
            {student.dashboardData?.profileSummary || 'Core Engineering Track Framework Account'}
          </p>
        </div>
      </header>

      <div className="dashboard-grid-layout">
        <div className="dashboard-card chart-card">
          <div className="card-header-meta">
            <h3>Weekly Learning Allocation</h3>
            <p className="card-subtitle">Live system action runtime counter (Auto Resets Sunday Midnight)</p>
          </div>
          <div className="custom-chart-container">
            {weeklyHours.map((item, index) => (
              <div className="chart-bar-wrapper" key={index}>
                <div className="chart-bar-fill-area">
                  <div 
                    className={`chart-bar-actual-fill ${item.day === currentDayName ? 'active-today-highlight' : ''}`} 
                    style={{ height: item.percentage === '0%' ? '4px' : item.percentage }}
                  >
                    <span className="bar-tooltip-value">
                      {item.day === currentDayName ? `Active Session: ${displayTimeFriendly(item.hours)}` : `${displayTimeFriendly(item.hours)} spent`}
                    </span>
                  </div>
                </div>
                <span className={`chart-day-label ${item.day === currentDayName ? 'active-day-text' : ''}`}>{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card student-info-card">
          <h3>Identity Cryptometrics</h3>
          <p className="card-subtitle">System core verification addresses</p>
          <div className="info-list-group">
            <div className="info-item-row">
              <span className="info-label">User Principal Email</span>
              <span className="info-value">{student.email}</span>
            </div>
            <div className="info-item-row">
              <span className="info-label">Contact Endpoint Link</span>
              <span className="info-value">{student.phone}</span>
            </div>
            <div className="info-item-row">
              <span className="info-label">Cryptographic Account ID</span>
              <span className="info-value-accent">{student.id}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid-layout secondary-grid">
        <div className="dashboard-card activity-card">
          <h3>Realtime Audit Activities</h3>
          <p className="card-subtitle">Live system action logs stream (7-Days Reset Guard Active)</p>
          <div className="activity-timeline-list scrollable-dashboard-list">
            {student.dashboardData?.recentActivity && student.dashboardData.recentActivity.length > 0 ? (
              student.dashboardData.recentActivity.map((activity, idx) => (
                <div className="timeline-item" key={idx}>
                  <span className="timeline-icon-dot">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                    </svg>
                  </span>
                  <p className="timeline-text-content">{formatActivityText(activity)}</p>
                </div>
              ))
            ) : (
              <p className="empty-state-msg">Telemetry logger pipeline is empty.</p>
            )}
          </div>
        </div>

        <div className="dashboard-card ongoing-courses-card">
          <h3>Active Deployed Tracks ({catalogCourses.length})</h3>
          <p className="card-subtitle">Current enterprise courses populated in catalog system</p>
          <div className="ongoing-courses-list scrollable-dashboard-list">
            {catalogCourses.length > 0 ? (
              catalogCourses.map((course, idx) => (
                <div className="ongoing-course-row-item" key={idx}>
                  <div className="course-meta-block">
                    <h4>{course.title}</h4>
                    <span className="modules-completed-status">{course.category || 'Core Field'}</span>
                  </div>
                  <div className="course-progress-bar-bg">
                    <div className="course-progress-bar-fill" style={{ width: '35%' }}></div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-courses-wrapper">
                <span className="empty-icon-graphic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                  </svg>
                </span>
                <p>No tracks deployed inside repository database yet. Add custom courses from the catalog page.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
