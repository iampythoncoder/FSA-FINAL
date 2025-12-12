const API_BASE = "/api";

export interface Project {
  id: string;
  title: string;
  description: string;
  goal_amount: number;
  current_amount: number;
  category: string;
  status: string;
  school_name: string | null;
  student_count: number | null;
  image_url: string | null;
  creator_id: string | null;
  gofundme_link: string | null;
  contact_name: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  submitted_at: string | null;
  reviewed_at: string | null;
  rejection_reason: string | null;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
  bio: string | null;
  isTeacher: boolean;
  schoolName: string | null;
  createdAt: string;
  updatedAt: string;
}

function transformProject(p: any): Project {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    goal_amount: parseFloat(p.goalAmount) || 0,
    current_amount: parseFloat(p.currentAmount) || 0,
    category: p.category,
    status: p.status,
    school_name: p.schoolName,
    student_count: p.studentCount,
    image_url: p.imageUrl,
    creator_id: p.creatorId,
    gofundme_link: p.gofundmeLink,
    contact_name: p.contactName,
    contact_email: p.contactEmail,
    contact_phone: p.contactPhone,
    submitted_at: p.submittedAt,
    reviewed_at: p.reviewedAt,
    rejection_reason: p.rejectionReason,
    created_at: p.createdAt,
    updated_at: p.updatedAt,
  };
}

export async function fetchProjects(status: string = "active"): Promise<Project[]> {
  const res = await fetch(`${API_BASE}/projects?status=${status}`);
  if (!res.ok) throw new Error("Failed to fetch projects");
  const data = await res.json();
  return data.map(transformProject);
}

export async function fetchProject(id: string): Promise<Project> {
  const res = await fetch(`${API_BASE}/projects/${id}`);
  if (!res.ok) throw new Error("Failed to fetch project");
  const data = await res.json();
  return transformProject(data);
}

export async function createProject(project: {
  title: string;
  description: string;
  category: string;
  goal_amount: number;
  image_url?: string;
  gofundme_link?: string;
  contact_name?: string;
  contact_email?: string;
  contact_phone?: string;
  creator_id?: string;
}): Promise<Project> {
  const res = await fetch(`${API_BASE}/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  });
  if (!res.ok) throw new Error("Failed to create project");
  const data = await res.json();
  return transformProject(data);
}

export async function updateProject(id: string, updates: {
  status?: string;
  rejection_reason?: string;
}): Promise<Project> {
  const res = await fetch(`${API_BASE}/projects/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error("Failed to update project");
  const data = await res.json();
  return transformProject(data);
}

export async function login(email: string, password: string): Promise<{ user: User; isAdmin: boolean }> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Login failed");
  }
  return res.json();
}

export async function signup(email: string, password: string, fullName: string): Promise<{ user: User }> {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, fullName }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Signup failed");
  }
  return res.json();
}

export async function checkAdmin(userId: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/auth/check-admin/${userId}`);
  if (!res.ok) return false;
  const data = await res.json();
  return data.isAdmin;
}
