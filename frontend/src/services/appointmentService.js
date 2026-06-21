import api from './axiosConfig.js';

const createAppointment = async (data) => {
  const response = await api.post('/appointments', data);
  return response.data;
};

const getAllAppointments = async () => {
  const response = await api.get('/appointments');
  return response.data;
};

const getAppointmentsByPatient = async (patientId) => {
  const response = await api.get(`/appointments/patient/${patientId}`);
  return response.data;
};

const getAppointmentsByDoctor = async (doctorId) => {
  const response = await api.get(`/appointments/doctor/${doctorId}`);
  return response.data;
};

const approveAppointment = async (id) => {
  const response = await api.put(`/appointments/${id}/approve`);
  return response.data;
};

const rejectAppointment = async (id) => {
  const response = await api.put(`/appointments/${id}/reject`);
  return response.data;
};

const completeAppointment = async (id) => {
  const response = await api.put(`/appointments/${id}/complete`);
  return response.data;
};

const cancelAppointment = async (id) => {
  const response = await api.put(`/appointments/${id}/cancel`);
  return response.data;
};

export default {
  createAppointment,
  getAllAppointments,
  getAppointmentsByPatient,
  getAppointmentsByDoctor,
  approveAppointment,
  rejectAppointment,
  completeAppointment,
  cancelAppointment,
};
