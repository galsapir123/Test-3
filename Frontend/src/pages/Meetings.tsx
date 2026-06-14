import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTeams, getMeetingsByTeam, deleteMeeting } from '../api/api';
import type { Team, Meeting, Notification } from '../types';

/* ── helpers ─────────────────────────────── */

function formatDateTime(dt: string): string {
  return new Date(dt).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDuration(start: string, end: string): string {
  const diffMs = new Date(end).getTime() - new Date(start).getTime();
  if (diffMs <= 0) return 'N/A';
  const totalMin = Math.floor(diffMs / 60000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}

function isFuture(dt: string): boolean {
  return new Date(dt) > new Date();
}

/* ── component ───────────────────────────── */

const Meetings = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [selectedTeamId, setSelectedTeamId] = useState<string>('');
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loadingTeams, setLoadingTeams] = useState(true);
  const [loadingMeetings, setLoadingMeetings] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);
  const navigate = useNavigate();

  /* load teams on mount */
  useEffect(() => {
    getTeams()
      .then((res) => setTeams(res.data))
      .catch(() => showNotif('error', 'Failed to load teams'))
      .finally(() => setLoadingTeams(false));
  }, []);

  /* load meetings when team changes */
  useEffect(() => {
    if (!selectedTeamId) {
      setMeetings([]);
      return;
    }
    setLoadingMeetings(true);
    getMeetingsByTeam(Number(selectedTeamId))
      .then((res) => setMeetings(res.data))
      .catch(() => showNotif('error', 'Failed to load meetings'))
      .finally(() => setLoadingMeetings(false));
  }, [selectedTeamId]);

  function showNotif(type: Notification['type'], message: string) {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  }

  async function handleDelete(meetingId: number) {
    if (!window.confirm('Delete this meeting? This action cannot be undone.')) return;
    try {
      await deleteMeeting(meetingId);
      setMeetings((prev) => prev.filter((m) => m.meeting_id !== meetingId));
      showNotif('success', 'Meeting deleted successfully');
    } catch {
      showNotif('error', 'Failed to delete meeting');
    }
  }

  return (
    <div className="page-content">
      <div className="page-header animate-in">
        <h1 className="page-title">Team Meetings</h1>
        <p className="page-subtitle">
          Select a development team to view their meetings
        </p>
      </div>

      {/* Notification */}
      {notification && (
        <div className={`alert alert-${notification.type}`}>
          {notification.type === 'success' ? '✅' : '❌'} {notification.message}
        </div>
      )}

      {/* Team selector */}
      {loadingTeams ? (
        <div className="loading-container">
          <div className="spinner" />
        </div>
      ) : (
        <>
          <div className="team-selector glass-card animate-in">
            <label className="form-label">Development Team</label>
            <select
              className="form-control"
              value={selectedTeamId}
              onChange={(e) => setSelectedTeamId(e.target.value)}
            >
              <option value="">— Choose a team to view meetings —</option>
              {teams.map((team) => (
                <option key={team.team_id} value={team.team_id}>
                  {team.team_name}
                </option>
              ))}
            </select>
          </div>

          {/* Meetings */}
          {loadingMeetings ? (
            <div className="loading-container">
              <div className="spinner" />
            </div>
          ) : !selectedTeamId ? null : meetings.length === 0 ? (
            <div className="empty-state glass-card animate-in">
              <span className="empty-icon">📭</span>
              <p className="empty-text">No meetings found for this team.</p>
              <p className="empty-subtext">
                Use the "Add Meeting" page to schedule the first one.
              </p>
            </div>
          ) : (
            <div className="meetings-grid">
              {meetings.map((meeting, idx) => {
                const future = isFuture(meeting.start_datetime);
                return (
                  <div
                    key={meeting.meeting_id}
                    className={`meeting-card glass-card ${future ? 'future' : 'past'}`}
                    style={{ animationDelay: `${idx * 0.06}s` }}
                  >
                    {/* Header */}
                    <div className="meeting-card-header">
                      <span className="meeting-room">🏢 {meeting.room_name}</span>
                      <span className="meeting-status">
                        {future ? '⏰ Upcoming' : '✅ Done'}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="meeting-description">{meeting.description}</p>

                    {/* Times */}
                    <div className="meeting-times">
                      <div className="time-row">
                        <span className="time-icon">🕐</span>
                        <span>Start: {formatDateTime(meeting.start_datetime)}</span>
                      </div>
                      <div className="time-row">
                        <span className="time-icon">🕔</span>
                        <span>End:&nbsp;&nbsp; {formatDateTime(meeting.end_datetime)}</span>
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="duration-pill">
                      ⏱ Duration: {formatDuration(meeting.start_datetime, meeting.end_datetime)}
                    </div>

                    {/* Actions */}
                    <div className="meeting-actions">
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => navigate(`/update-meeting/${meeting.meeting_id}`)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(meeting.meeting_id)}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Meetings;
