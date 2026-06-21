import { Link } from 'react-router-dom';

const Home = () => (
  <div>
    <div className="text-center py-5">
      <h1>Welcome to Doctor Appointment Booking System</h1>
      <p className="lead">Find the best doctors, book appointments, and manage your healthcare schedule.</p>
      <Link className="btn btn-primary" to="/doctors">Browse Doctors</Link>
    </div>
    <div className="row g-4">
      <div className="col-md-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Fast Booking</h5>
            <p className="card-text">Search and book appointments with trusted doctors in minutes.</p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Patient History</h5>
            <p className="card-text">View appointment history and keep track of previous visits.</p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Doctor Dashboard</h5>
            <p className="card-text">Doctors can manage slots and appointments efficiently.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Home;
