import { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import doctorService from '../services/doctorService.js';
import slotService from '../services/slotService.js';
import appointmentService from '../services/appointmentService.js';
import { AuthContext } from '../context/AuthContext.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const BookAppointment = () => {
  const { doctorId } = useParams();
  const { user } = useContext(AuthContext);
  const [doctor, setDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [slotId, setSlotId] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.slotId) {
      setSlotId(location.state.slotId);
    }
    fetchDetails();
  }, [doctorId]);

  const fetchDetails = async () => {
    setLoading(true);
    try {
      setDoctor(await doctorService.getDoctorById(doctorId));
      setSlots(await slotService.getSlotsByDoctor(doctorId));
    } catch (error) {
      toast.error('Unable to load booking details');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!slotId || !appointmentDate) {
      toast.error('Please select a slot and appointment date');
      return;
    }
    try {
      const patientId = 1;
      await appointmentService.createAppointment({ patientId, doctorId: Number(doctorId), slotId, appointmentDate });
      toast.success('Appointment booked successfully');
      navigate('/appointments');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="card-title mb-4">Book Appointment</h3>
            {doctor && (
              <div className="mb-4">
                <h5>{doctor.name}</h5>
                <p>{doctor.specialization}</p>
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Appointment Date</label>
                <input type="date" className="form-control" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Available Slot</label>
                <select className="form-select" value={slotId ?? ''} onChange={(e) => setSlotId(Number(e.target.value))} required>
                  <option value="">Select slot</option>
                  {slots.map((slot) => (
                    <option key={slot.id} value={slot.id}>
                      {slot.availableDate} • {slot.startTime} - {slot.endTime}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn btn-primary">Confirm Booking</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
