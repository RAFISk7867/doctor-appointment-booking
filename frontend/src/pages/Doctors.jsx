import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import doctorService from '../services/doctorService.js';
import { toast } from 'react-toastify';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      setDoctors(await doctorService.getDoctors());
    } catch (error) {
      toast.error('Unable to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const result = query ? await doctorService.searchDoctors(query) : await doctorService.getDoctors();
      setDoctors(result);
    } catch (error) {
      toast.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Doctors</h2>
        <form className="d-flex" onSubmit={handleSearch}>
          <input className="form-control me-2" placeholder="Search doctors" value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="btn btn-outline-primary" type="submit">Search</button>
        </form>
      </div>
      {loading ? <LoadingSpinner /> : (
        <div className="row gy-4">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5>{doctor.name}</h5>
                  <p className="mb-1"><strong>Specialization:</strong> {doctor.specialization}</p>
                  <p className="mb-1"><strong>Experience:</strong> {doctor.experience} years</p>
                  <p className="mb-1"><strong>Fee:</strong> ${doctor.consultationFee}</p>
                  <Link to={`/doctors/${doctor.id}`} className="btn btn-primary mt-2">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Doctors;
