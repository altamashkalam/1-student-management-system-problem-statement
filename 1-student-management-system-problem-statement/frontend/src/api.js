const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  if (!response.ok) {
    let errorBody = {};
    try {
      errorBody = await response.json();
    } catch {
      errorBody = { message: 'Request failed' };
    }

    const message = errorBody.message || 'Request failed';
    const validationErrors = errorBody.validationErrors || {};
    throw { message, validationErrors, status: response.status };
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function getStudents() {
  return request('/students');
}

export function searchStudents(query) {
  return request(`/students/search?query=${encodeURIComponent(query)}`);
}

export function createStudent(student) {
  return request('/students', {
    method: 'POST',
    body: JSON.stringify(student)
  });
}

export function updateStudent(id, student) {
  return request(`/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(student)
  });
}

export function deleteStudent(id) {
  return request(`/students/${id}`, {
    method: 'DELETE'
  });
}
