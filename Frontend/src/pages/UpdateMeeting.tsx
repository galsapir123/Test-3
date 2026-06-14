import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getMeeting, updateMeeting, getTeams } from '../api/api';
import type { Team, Notification } from '../types';

type FormData = {
  team_id: string;
  room_name: string;
  description: string;
  start_datetime: string;
  end_datetime: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

/** Convert MySQL datetime or ISO string → datetime-local input value */
function toInputDt(dt: string): string {
  if (!dt) return '';
  return String(dt).replace(' ', 'T').slice(0, 16);
}

const UpdateMeeting = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [teams, setTeams] = useState<Team[]>([]);
  const [form, setForm] = useState<FormData>({
    team_id: '',
    room_name: '',
    description: '',
    start_datetime: '',
    end_datetime: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loadingData, setLoadingData] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);

  useEffect(() => {
    if (!id) return;
    Promise.all([getMeeting(Number(id)), getTeams()])
      .then(([meetingRes, teamsRes]) => {
        const m = meetingRes.data;
        setTeams(teamsRes.data);
        setForm({
          team_id: String(m.team_id),
          room_name: m.room_name,
          description: m.description,
          start_datetime: toInputDt(m.start_datetime),
          end_datetime: toInputDt(m.end_datetime),
        });
      })
      .catch(() => showNotif('error', 'Failed to load meeting data'))
      .finally(() => setLoadingData(false));
  }, [id]);

  function showNotif(type: Notification['type'], message: string) {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  }

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!form.team_id) errs.team_id = 'Please select a team';
    if (!form.room_name.trim()) errs.room_name = 'Room name is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.start_datetime) errs.start_datetime = 'Start date & time is required';
    if (!form.end_datetime) {
      errs.end_datetime = 'End date & time is required';
    } else if (
      form.start_datetime &&
      new Date(form.end_datetime) <= new Date(form.start_datetime)
    ) {
      errs.end_datetime = 'End time must be after start time';
    }
    return errs;
  }

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    try {
      await updateMeeting(Number(id), {
        team_id: Number(form.team_id),
        room_name: form.room_name.trim(),
        description: form.description.trim(),
        start_datetime: form.start_datetime.replace('T', ' '),
        end_datetime: form.end_datetime.replace('T', ' '),
      });
      showNotif('success', 'Meeting updated successfully!');
      setTimeout(() => navigate('/meetings'), 1500);
    } catch {
      showNotif('error', 'Failed to update meeting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loadingData) {
    return (
      <div className="page-content">
        <div className="loading-container">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-header animate-in">
        <h1 className="page-title">Update Meeting</h1>
        <p className="page-subtitle">Edit the details of this meeting</p>
      </div>

      {notification && (
        <div
          className={`alert alert-${notification.type}`}
          style={{ maxWidth: 620, margin: '0 auto 24px' }}
        >
          {notification.type === 'success' ? '✅' : '❌'} {notification.message}
        </div>
      )}

      <div className="glass-card form-container animate-in">
        <form onSubmit={handleSubmit} noValidate>
          {/* Team */}
          <div className="form-group">
            <label className="form-label">Development Team *</label>
            <select
              name="team_id"
              className="form-control"
              value={form.team_id}
              onChange={handleChange}
            >
              <option value="">Select a team...</option>
              {teams.map((t) => (
                <option key={t.team_id} value={t.team_id}>
                  {t.team_name}
                </option>
              ))}
            </select>
            {errors.team_id && (
              <span className="form-error">⚠️ {errors.team_id}</span>
            )}
          </div>

          {/* Room */}
          <div className="form-group">
            <label className="form-label">Room Name *</label>
            <input
              name="room_name"
              type="text"
              className="form-control"
              placeholder="e.g. Conference Room A"
              value={form.room_name}
              onChange={handleChange}
            />
            {errors.room_name && (
              <span className="form-error">⚠️ {errors.room_name}</span>
            )}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              className="form-control"
              rows={3}
              placeholder="Meeting agenda or topic..."
              value={form.description}
              onChange={handleChange}
            />
            {errors.description && (
              <span className="form-error">⚠️ {errors.description}</span>
            )}
          </div>

          {/* Start */}
          <div className="form-group">
            <label className="form-label">Start Date & Time *</label>
            <input
              name="start_datetime"
              type="datetime-local"
              className="form-control"
              value={form.start_datetime}
              onChange={handleChange}
            />
            {errors.start_datetime && (
              <span className="form-error">⚠️ {errors.start_datetime}</span>
            )}
          </div>

          {/* End */}
          <div className="form-group">
            <label className="form-label">End Date & Time *</label>
            <input
              name="end_datetime"
              type="datetime-local"
              className="form-control"
              value={form.end_datetime}
              onChange={handleChange}
            />
            {errors.end_datetime && (
              <span className="form-error">⚠️ {errors.end_datetime}</span>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? '⏳ Saving...' : '💾 Save Changes'}
            </button>
            <Link to="/meetings" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateMeeting;
