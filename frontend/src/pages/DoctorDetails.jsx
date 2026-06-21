import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import doctorService from '../services/doctorService.js';
import slotService from '../services/slotService.js';
import { toast } from 'react-toastify';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const DoctorDetails = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctor();
  }, [id]);

  const fetchDoctor = async () => {
    setLoading(true);
    try {
      const doctorResponse = await doctorService.getDoctorById(id);
      setDoctor(doctorResponse);
      setSlots(await slotService.getSlotsByDoctor(id));
    } catch (error) {
      toast.error('Unable to load doctor details');
    } finally {
      setLoading(false);
    }
  };

  const handleBook = (slotId) => {
    navigate(`/book/${doctor.id}`, { state: { slotId } });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      {doctor ? (
        <>
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h2>{doctor.name}</h2>
              <p><strong>Specialization:</strong> {doctor.specialization}</p>
              <p><strong>Experience:</strong> {doctor.experience} years</p>
              <p><strong>Qualification:</strong> {doctor.qualification}</p>
              <p><strong>Consultation Fee:</strong> ${doctor.consultationFee}</p>
              <p><strong>Contact:</strong> {doctor.phone}</p>
            </div>
          </div>
          <div className="mb-3">
            <h4>Available Slots</h4>
          </div>
          <div className="row gy-3">
            {slots.length ? slots.map((slot) => (
              <div key={slot.id} className="col-md-6">
                <div className="card border-primary h-100">
                  <div className="card-body">
                    <p><strong>Date:</strong> {slot.availableDate}</p>
                    <p><strong>Time:</strong> {slot.startTime} - {slot.endTime}</p>
                    <p><strong>Status:</strong> {slot.status}</p>
                    <button className="btn btn-success" onClick={() => handleBook(slot.id)}>Book Appointment</button>
                  </div>
                </div>
              </div>
            )) : <p>No available slots found.</p>}
          </div>
        </>
      ) : (
        <p>Doctor not found.</p>
      )}
    </div>
  );
};

export default DoctorDetails;
