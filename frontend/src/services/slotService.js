import api from './axiosConfig.js';

const getSlots = async () => {
  const response = await api.get('/slots');
  return response.data;
};

const getSlotsByDoctor = async (doctorId) => {
  const response = await api.get(`/slots/doctor/${doctorId}`);
  return response.data;
};

const createSlot = async (data) => {
  const response = await api.post('/slots', data);
  return response.data;
};

const deleteSlot = async (id) => {
  await api.delete(`/slots/${id}`);
};

export default { getSlots, getSlotsByDoctor, createSlot, deleteSlot };
