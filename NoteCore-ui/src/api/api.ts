const API_URL = 'http://localhost:5002';

/* ================= AUTH ================= */

export async function loginRequest(username: string, password: string) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
        throw new Error('Login failed');
    }

    return response.json();
}

export async function registerRequest(username: string, password: string) {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
        throw new Error('Registration failed');
    }

    return response.json();
}

/* ================= NOTES ================= */

function getAuthHeaders() {
    const token = localStorage.getItem("token");

    if (!token) throw new Error("No auth token found");

    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };
}

export async function getNotesRequest() {
    const res = await fetch(`${API_URL}/notes`, {
        headers: getAuthHeaders()
    });

    if (!res.ok) throw new Error("Failed to fetch notes");

    return res.json();
}

export async function deleteNoteRequest(id: number) {
    const res = await fetch(`${API_URL}/notes/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });

    if (!res.ok) throw new Error("Failed to delete note");

    return res.json();
}

export async function searchNotesRequest(query: string) {
    const res = await fetch(
        `${API_URL}/notes/search?query=${encodeURIComponent(query)}`,
        {
            headers: getAuthHeaders()
        }
    );

    if (!res.ok) throw new Error("Search failed");

    return res.json();
}
/* ================= NOTE EDITOR ================= */

export async function getNoteByIdRequest(id: string) {
  const res = await fetch(`${API_URL}/notes/${id}`, {
    headers: getAuthHeaders()
  });

  if (!res.ok) throw new Error("Failed to fetch note");

  return res.json();
}

export async function createNoteRequest(title: string, content: string) {
  const res = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ title, content })
  });

  if (!res.ok) throw new Error("Failed to create note");

  return res.json();
}

export async function updateNoteRequest(
  id: string,
  title: string,
  content: string
) {
  const res = await fetch(`${API_URL}/notes/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify({ title, content })
  });

  if (!res.ok) throw new Error("Failed to update note");

  return res.json();
}

/* ================= TAGS ================= */

export async function getAllTagsRequest() {
  const res = await fetch(`${API_URL}/tags`, {
    headers: getAuthHeaders()
  });

  return res.json();
}

export async function getTagsForNoteRequest(noteId: string) {
  const res = await fetch(`${API_URL}/notes/${noteId}/tags`, {
    headers: getAuthHeaders()
  });

  return res.json();
}

export async function addTagToNoteRequest(noteId: string, tagId: number) {
  const res = await fetch(`${API_URL}/notes/${noteId}/tags`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ tagId })
  });

  return res.json();
}

export async function removeTagFromNoteRequest(noteId: string, tagId: number) {
  const res = await fetch(`${API_URL}/notes/${noteId}/tags/${tagId}`, {
    method: "DELETE",
    headers: getAuthHeaders()
  });

  return res.json();
}
// create a new tag
export async function createTagRequest(name: string) {
  const res = await fetch(`${API_URL}/tags`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ name }),
  });

  if (!res.ok) {
    throw new Error("Failed to create tag");
  }

  return res.json(); // returns { id, name }
}
