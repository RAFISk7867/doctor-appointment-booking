import api from './axiosConfig.js';

const getDoctors = async () => {
  const response = await api.get('/doctors');
  return response.data;
};

const getDoctorById = async (id) => {
  const response = await api.get(`/doctors/${id}`);
  return response.data;
};

const searchDoctors = async (query) => {
  const response = await api.get(`/doctors/search?query=${encodeURIComponent(query)}`);
  return response.data;
};

const createDoctor = async (data) => {
  const response = await api.post('/doctors', data);
  return response.data;
};

const updateDoctor = async (id, data) => {
  const response = await api.put(`/doctors/${id}`, data);
  return response.data;
};

const deleteDoctor = async (id) => {
  await api.delete(`/doctors/${id}`);
};

export default { getDoctors, getDoctorById, searchDoctors, createDoctor, updateDoctor, deleteDoctor };
