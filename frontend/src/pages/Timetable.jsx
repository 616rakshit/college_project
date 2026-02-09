import React, { useState } from 'react';
import { SITE_DATA } from '../data/mock';

const Timetable = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const daysOfWeek = SITE_DATA.timetable.map(day => day.day);

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.container}>
          <h1 className="heading-1" style={styles.pageTitle}>
            CLASS TIMETABLE
          </h1>
          <p className="body-large" style={styles.heroText}>
            Find the perfect class that fits your schedule
          </p>
        </div>
      </section>

      {/* Timetable Section */}
      <section style={styles.timetableSection}>
        <div style={styles.container}>
          {/* Day Selector */}
          <div style={styles.daySelector}>
            {daysOfWeek.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                style={{
                  ...styles.dayButton,
                  ...(selectedDay === day ? styles.dayButtonActive : {})
                }}
                className="day-button"
              >
                {day}
              </button>
            ))}
          </div>

          {/* Classes for Selected Day */}
          <div style={styles.classesContainer}>
            {SITE_DATA.timetable
              .find((dayData) => dayData.day === selectedDay)
              ?.classes.map((classItem, index) => (
                <div key={index} style={styles.classCard} className="class-card">
                  <div style={styles.classTime}>
                    <span style={styles.timeText}>{classItem.time}</span>
                  </div>
                  <div style={styles.classInfo}>
                    <h3 className="heading-4" style={styles.className}>
                      {classItem.name}
                    </h3>
                    <p className="body-small" style={styles.classTrainer}>
                      With {classItem.trainer}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Full Weekly Schedule Table (Desktop) */}
      <section style={styles.fullScheduleSection}>
        <div style={styles.container}>
          <h2 className="heading-2" style={styles.sectionTitle}>
            FULL WEEKLY SCHEDULE
          </h2>
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeaderRow}>
                  <th style={styles.tableHeader}>TIME</th>
                  {daysOfWeek.map((day) => (
                    <th key={day} style={styles.tableHeader}>
                      {day.toUpperCase()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {['06:00 AM', '09:00 AM', '10:00 AM', '12:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '07:30 PM'].map((time) => (
                  <tr key={time} style={styles.tableRow}>
                    <td style={styles.tableCell}>{time}</td>
                    {daysOfWeek.map((day) => {
                      const dayData = SITE_DATA.timetable.find((d) => d.day === day);
                      const classAtTime = dayData?.classes.find((c) => c.time === time);
                      return (
                        <td key={`${day}-${time}`} style={styles.tableCell}>
                          {classAtTime ? (
                            <div style={styles.tableCellContent}>
                              <div style={styles.tableCellClass}>{classAtTime.name}</div>
                              <div style={styles.tableCellTrainer}>{classAtTime.trainer}</div>
                            </div>
                          ) : (
                            <span style={styles.emptyCell}>—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section style={styles.infoSection}>
        <div style={styles.container}>
          <h2 className="heading-2" style={styles.sectionTitle}>
            CLASS INFORMATION
          </h2>
          <div style={styles.infoGrid}>
            <div style={styles.infoCard}>
              <h3 className="heading-4" style={styles.infoTitle}>
                BOOKING REQUIRED
              </h3>
              <p className="body-small" style={styles.infoText}>
                Reserve your spot in advance through our reception or app
              </p>
            </div>
            <div style={styles.infoCard}>
              <h3 className="heading-4" style={styles.infoTitle}>
                ARRIVE EARLY
              </h3>
              <p className="body-small" style={styles.infoText}>
                Please arrive 10 minutes before class starts to set up
              </p>
            </div>
            <div style={styles.infoCard}>
              <h3 className="heading-4" style={styles.infoTitle}>
                ALL LEVELS WELCOME
              </h3>
              <p className="body-small" style={styles.infoText}>
                Our trainers adapt exercises for all fitness levels
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh'
  },
  hero: {
    padding: '120px 0 80px',
    backgroundColor: '#1a1c1b',
    textAlign: 'center'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 40px'
  },
  pageTitle: {
    marginBottom: '24px'
  },
  heroText: {
    color: '#888680',
    maxWidth: '700px',
    margin: '0 auto'
  },
  timetableSection: {
    padding: '96px 0',
    backgroundColor: '#302f2c'
  },
  daySelector: {
    display: 'flex',
    gap: '12px',
    marginBottom: '48px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  dayButton: {
    padding: '12px 24px',
    backgroundColor: '#1a1c1b',
    border: '2px solid rgba(63, 72, 22, 0.5)',
    borderRadius: '50px',
    color: '#dfddd6',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  dayButtonActive: {
    backgroundColor: '#d9fb06',
    borderColor: '#d9fb06',
    color: '#1a1c1b'
  },
  classesContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  classCard: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#1a1c1b',
    padding: '24px 32px',
    borderRadius: '8px',
    border: '1px solid rgba(63, 72, 22, 0.5)',
    gap: '32px',
    transition: 'transform 0.3s ease, border-color 0.3s ease'
  },
  classTime: {
    minWidth: '100px'
  },
  timeText: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#d9fb06'
  },
  classInfo: {
    flex: 1
  },
  className: {
    marginBottom: '8px',
    color: '#dfddd6'
  },
  classTrainer: {
    color: '#888680'
  },
  fullScheduleSection: {
    padding: '96px 0',
    backgroundColor: '#1a1c1b'
  },
  sectionTitle: {
    textAlign: 'center',
    marginBottom: '60px',
    color: '#d9fb06'
  },
  tableWrapper: {
    overflowX: 'auto',
    borderRadius: '8px',
    border: '1px solid rgba(63, 72, 22, 0.5)'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '800px'
  },
  tableHeaderRow: {
    backgroundColor: '#302f2c'
  },
  tableHeader: {
    padding: '20px 16px',
    textAlign: 'left',
    fontSize: '0.875rem',
    fontWeight: 700,
    color: '#d9fb06',
    letterSpacing: '0.1em',
    borderBottom: '2px solid rgba(63, 72, 22, 0.5)'
  },
  tableRow: {
    borderBottom: '1px solid rgba(63, 72, 22, 0.3)',
    transition: 'background-color 0.3s ease'
  },
  tableCell: {
    padding: '16px',
    color: '#dfddd6',
    fontSize: '0.9rem',
    verticalAlign: 'top'
  },
  tableCellContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  tableCellClass: {
    fontWeight: 600,
    color: '#dfddd6'
  },
  tableCellTrainer: {
    fontSize: '0.85rem',
    color: '#888680'
  },
  emptyCell: {
    color: '#888680',
    opacity: 0.5
  },
  infoSection: {
    padding: '96px 0',
    backgroundColor: '#302f2c'
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px'
  },
  infoCard: {
    padding: '40px 32px',
    backgroundColor: '#1a1c1b',
    borderRadius: '8px',
    border: '1px solid rgba(63, 72, 22, 0.5)',
    textAlign: 'center',
    transition: 'transform 0.3s ease, background-color 0.3s ease'
  },
  infoTitle: {
    marginBottom: '16px',
    color: '#d9fb06'
  },
  infoText: {
    color: '#888680',
    lineHeight: 1.6
  }
};

// Hover effects
if (typeof document !== 'undefined') {
  const hoverStyles = `
    .day-button:hover {
      background-color: #d9fb06;
      border-color: #d9fb06;
      color: #1a1c1b;
    }
    @media (min-width: 769px) {
      .class-card:hover {
        transform: translateX(8px);
        border-color: #d9fb06;
      }
      .info-card:hover {
        transform: translateY(-8px);
        background-color: #3f4816;
      }
      .table-row:hover {
        background-color: rgba(63, 72, 22, 0.3);
      }
    }
    @media (max-width: 768px) {
      .day-selector {
        flex-direction: column;
      }
      .day-button {
        width: 100%;
      }
      .class-card {
        flex-direction: column;
        align-items: flex-start !important;
        gap: 16px !important;
      }
      .info-grid {
        grid-template-columns: 1fr !important;
      }
    }
  `;
  const styleSheet = document.createElement('style');
  styleSheet.textContent = hoverStyles;
  document.head.appendChild(styleSheet);
}

// Apply classes
if (typeof document !== 'undefined') {
  setTimeout(() => {
    document.querySelectorAll('[style*="infoCard"]').forEach(el => el.classList.add('info-card'));
    document.querySelectorAll('[style*="tableRow"]').forEach(el => el.classList.add('table-row'));
    document.querySelectorAll('[style*="infoGrid"]').forEach(el => el.classList.add('info-grid'));
  }, 100);
}

export default Timetable;
