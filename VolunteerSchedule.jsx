import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './VolunteerSchedule.css';

const VolunteerSchedule = () => {
  const [volunteers] = useState([
    {
      id: 1,
      name: 'LISA VERMEER',
      category: 'bar',
      time: '13:00-18:30',
      status: 'confirmed',
    },
    {
      id: 2,
      name: 'TOM BAKKER',
      category: 'bar',
      time: '13:00-18:30',
      status: 'confirmed',
    },
    {
      id: 3,
      name: 'KARIN WOLTERS',
      category: 'bar',
      time: null,
      status: 'notAssigned',
      message: 'niet aangemeld',
    },
    {
      id: 4,
      name: 'OPEN PLEK',
      category: 'bar',
      time: '13:00-18:30',
      status: 'open',
    },
    {
      id: 5,
      name: 'OPEN PLEK',
      category: 'bar',
      time: '13:00-18:30',
      status: 'open',
    },
  ]);

  const [tappers] = useState([
    {
      id: 6,
      name: 'PIET VAN DAM',
      time: '10:30-18:30',
      status: 'confirmed',
    },
    {
      id: 7,
      name: 'MARIE HENDRIKS',
      time: '10:30-18:30',
      status: 'confirmed',
    },
    {
      id: 8,
      name: 'HENK BROUWER',
      time: '10:30-18:30',
      status: 'confirmed',
    },
    {
      id: 9,
      name: 'ANNA VISSER',
      time: '10:30-18:30',
      status: 'confirmed',
    },
    {
      id: 10,
      name: 'OPEN PLEK',
      time: '10:30-18:30',
      status: 'open',
    },
    {
      id: 11,
      name: 'OPEN PLEK',
      time: '10:30-18:30',
      status: 'open',
    },
  ]);

  const [outfits] = useState([
    {
      id: 12,
      name: 'WIM JACOBS',
      time: '13:00-18:30',
      status: 'confirmed',
    },
    {
      id: 13,
      name: 'ELS DE GROOT',
      time: '13:00-18:30',
      status: 'confirmed',
    },
    {
      id: 14,
      name: 'OPEN PLEK',
      time: '13:00-18:30',
      status: 'open',
    },
  ]);

  const getStatusBadge = (status, message) => {
    switch (status) {
      case 'confirmed':
        return <span className="status-badge confirmed">✓</span>;
      case 'notAssigned':
        return <span className="status-badge not-assigned">⚠</span>;
      case 'open':
        return <span className="status-badge open"></span>;
      default:
        return null;
    }
  };

  const getTimeSlotClass = (status) => {
    switch (status) {
      case 'confirmed':
        return 'time-slot confirmed';
      case 'notAssigned':
        return 'time-slot not-assigned';
      case 'open':
        return 'time-slot open';
      default:
        return 'time-slot';
    }
  };

  const renderVolunteerRow = (volunteer) => (
    <div key={volunteer.id} className="row volunteer-row">
      <div className="col-md-4 volunteer-name">
        {getStatusBadge(volunteer.status, volunteer.message)}
        <span className="ms-2">{volunteer.name}</span>
      </div>
      <div className="col-md-8">
        {volunteer.time && volunteer.status === 'confirmed' && (
          <div className={getTimeSlotClass(volunteer.status)}>
            {volunteer.name.split(' ')[0]} — {volunteer.time}
          </div>
        )}
        {volunteer.status === 'notAssigned' && (
          <div className={getTimeSlotClass(volunteer.status)}>
            {volunteer.message}
          </div>
        )}
        {volunteer.status === 'open' && (
          <div className={getTimeSlotClass(volunteer.status)}>
            Niet bezet - {volunteer.time}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="volunteer-schedule">
      <div className="container-fluid p-4">
        {/* Bar Buiten Section */}
        <div className="schedule-section mb-4">
          <div className="section-header">
            <div className="header-title">
              <span className="icon">🍺</span>
              <h3>Bar Buiten</h3>
            </div>
            <div className="header-meta">
              <p className="text-muted">Zondag - 10:30 – 18:30</p>
              <p className="text-muted">HOOFD: Jan de Vries</p>
            </div>
            <div className="badges">
              <span className="badge bg-warning">Tappers 4/5</span>
              <span className="badge bg-warning">Uitgifte 2/4</span>
            </div>
          </div>

          <div className="timeline mt-3 mb-4">
            <div className="time-markers">
              {['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'].map(
                (time) => (
                  <div key={time} className="time-marker">
                    {time}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="volunteers-list">
            {volunteers.map((volunteer) => renderVolunteerRow(volunteer))}
          </div>
        </div>

        {/* Tappers Section */}
        <div className="schedule-section mb-4">
          <div className="section-title">
            <span className="icon">🍹</span>
            <h4>TAPPERS</h4>
          </div>

          <div className="volunteers-list">
            {tappers.map((volunteer) => renderVolunteerRow(volunteer))}
          </div>
        </div>

        {/* Uitgifte Section */}
        <div className="schedule-section mb-4">
          <div className="section-title">
            <span className="icon">📦</span>
            <h4>UITGIFTE</h4>
          </div>

          <div className="volunteers-list">
            {outfits.map((volunteer) => renderVolunteerRow(volunteer))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerSchedule;