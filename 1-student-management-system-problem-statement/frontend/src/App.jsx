import { useEffect, useMemo, useState } from 'react';
import {
  createStudent,
  deleteStudent,
  getStudents,
  searchStudents,
  updateStudent
} from './api';

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  department: '',
  dateOfBirth: ''
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const isEditing = editingId !== null;

  const heading = useMemo(
    () => (isEditing ? `Update Student #${editingId}` : 'Add New Student'),
    [editingId, isEditing]
  );

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    setLoading(true);
    setError('');
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message || 'Unable to load students');
    } finally {
      setLoading(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: '' }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    setFieldErrors({});

    try {
      if (isEditing) {
        await updateStudent(editingId, form);
        setMessage('Student updated successfully.');
      } else {
        await createStudent(form);
        setMessage('Student added successfully.');
      }
      resetForm();
      await refreshCurrentView();
    } catch (err) {
      setError(err.message || 'Unable to save student');
      setFieldErrors(err.validationErrors || {});
    } finally {
      setSaving(false);
    }
  }

  async function handleSearch(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const query = searchQuery.trim();
      const data = query ? await searchStudents(query) : await getStudents();
      setStudents(data);
      if (query && data.length === 0) {
        setMessage('No matching students found.');
      }
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  }

  async function refreshCurrentView() {
    const query = searchQuery.trim();
    const data = query ? await searchStudents(query) : await getStudents();
    setStudents(data);
  }

  function startEdit(student) {
    setEditingId(student.id);
    setForm({
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      phone: student.phone || '',
      department: student.department,
      dateOfBirth: student.dateOfBirth
    });
    setFieldErrors({});
    setError('');
    setMessage('');
  }

  async function handleDelete(student) {
    const confirmed = window.confirm(
      `Delete ${student.firstName} ${student.lastName}'s record?`
    );
    if (!confirmed) {
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      await deleteStudent(student.id);
      if (editingId === student.id) {
        resetForm();
      }
      setMessage('Student deleted successfully.');
      await refreshCurrentView();
    } catch (err) {
      setError(err.message || 'Unable to delete student');
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setFieldErrors({});
  }

  return (
    <main className="app-shell">
      <section className="top-bar">
        <div>
          <p className="eyebrow">University Admin</p>
          <h1>Student Management System</h1>
        </div>
        <button className="secondary" onClick={loadStudents} disabled={loading}>
          Refresh
        </button>
      </section>

      <section className="layout">
        <form className="student-form" onSubmit={handleSubmit}>
          <h2>{heading}</h2>

          <div className="form-grid">
            <Field
              label="First Name"
              name="firstName"
              value={form.firstName}
              error={fieldErrors.firstName}
              onChange={handleChange}
            />
            <Field
              label="Last Name"
              name="lastName"
              value={form.lastName}
              error={fieldErrors.lastName}
              onChange={handleChange}
            />
            <Field
              label="Email"
              name="email"
              type="email"
              value={form.email}
              error={fieldErrors.email}
              onChange={handleChange}
            />
            <Field
              label="Phone"
              name="phone"
              value={form.phone}
              error={fieldErrors.phone}
              onChange={handleChange}
            />
            <Field
              label="Department"
              name="department"
              value={form.department}
              error={fieldErrors.department}
              onChange={handleChange}
            />
            <Field
              label="Date of Birth"
              name="dateOfBirth"
              type="date"
              value={form.dateOfBirth}
              error={fieldErrors.dateOfBirth}
              onChange={handleChange}
            />
          </div>

          <div className="actions">
            <button type="submit" disabled={saving}>
              {saving ? 'Saving...' : isEditing ? 'Update Student' : 'Add Student'}
            </button>
            {isEditing && (
              <button className="secondary" type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <section className="students-panel">
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              aria-label="Search by ID or name"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by ID or name"
            />
            <button type="submit" disabled={loading}>
              Search
            </button>
          </form>

          {(error || message) && (
            <div className={error ? 'alert error' : 'alert success'}>
              {error || message}
            </div>
          )}

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Date of Birth</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="empty">
                      Loading students...
                    </td>
                  </tr>
                ) : students.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="empty">
                      No students to display.
                    </td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.firstName} {student.lastName}</td>
                      <td>{student.email}</td>
                      <td>{student.phone || '-'}</td>
                      <td>{student.department}</td>
                      <td>{student.dateOfBirth}</td>
                      <td>
                        <div className="row-actions">
                          <button
                            className="secondary small"
                            type="button"
                            onClick={() => startEdit(student)}
                          >
                            Edit
                          </button>
                          <button
                            className="danger small"
                            type="button"
                            onClick={() => handleDelete(student)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  );
}

function Field({ label, name, value, onChange, error, type = 'text' }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={name !== 'phone'}
      />
      {error && <small>{error}</small>}
    </label>
  );
}

export default App;
