import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:8080/api" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("hrms_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && !window.location.pathname.includes("/login")) {
      localStorage.removeItem("hrms_token");
      localStorage.removeItem("hrms_user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export function errMsg(err, fallback = "Something went wrong") {
  return err?.response?.data?.message || fallback;
}

export const authApi = {
  login: (email, password) => api.post("/auth/login", { email, password }).then((r) => r.data),
};

export const employeesApi = {
  list: (search) => api.get("/employees", { params: search ? { search } : {} }).then((r) => r.data),
  get: (id) => api.get(`/employees/${id}`).then((r) => r.data),
  create: (data) => api.post("/employees", data).then((r) => r.data),
  update: (id, data) => api.put(`/employees/${id}`, data).then((r) => r.data),
  delete: (id) => api.delete(`/employees/${id}`),
};

export const attendanceApi = {
  checkIn: () => api.post("/attendance/checkin").then((r) => r.data),
  checkOut: () => api.post("/attendance/checkout").then((r) => r.data),
  me: () => api.get("/attendance/me").then((r) => r.data),
  all: (employeeId, date) =>
    api
      .get("/attendance/all", { params: { ...(employeeId ? { employeeId } : {}), ...(date ? { date } : {}) } })
      .then((r) => r.data),
};

export const leavesApi = {
  apply: (data) => api.post("/leaves/apply", data).then((r) => r.data),
  me: () => api.get("/leaves/me").then((r) => r.data),
  all: () => api.get("/leaves/all").then((r) => r.data),
  approve: (id) => api.put(`/leaves/${id}/approve`).then((r) => r.data),
  reject: (id) => api.put(`/leaves/${id}/reject`).then((r) => r.data),
};

export const dashboardApi = {
  hr: () => api.get("/dashboard/hr").then((r) => r.data),
  employee: () => api.get("/dashboard/employee").then((r) => r.data),
};

export const profileApi = {
  get: () => api.get("/profile").then((r) => r.data),
  update: (data) => api.put("/profile", data).then((r) => r.data),
  changePassword: (data) => api.put("/profile/password", data).then((r) => r.data),
};

export default api;
