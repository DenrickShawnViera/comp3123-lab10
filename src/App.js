import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    email: "",
    fullName: "",
    address: "",
    address2: "",
    city: "",
    province: "",
    postalCode: "",
    terms: false,
  });

  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(form);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Data Entry Form</h2>

      <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-white">
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="fullName"
              className="form-control"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Address</label>
          <input
            type="text"
            name="address"
            className="form-control"
            placeholder="1234 Main St"
            value={form.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Address 2</label>
          <input
            type="text"
            name="address2"
            className="form-control"
            placeholder="Apartment, studio, or floor"
            value={form.address2}
            onChange={handleChange}
          />
        </div>

        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">City</label>
            <input
              type="text"
              name="city"
              className="form-control"
              placeholder="Toronto"
              value={form.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Province</label>
            <select
              name="province"
              className="form-select"
              value={form.province}
              onChange={handleChange}
              required
            >
              <option value="">Choose...</option>
              <option>Ontario</option>
              <option>Quebec</option>
              <option>British Columbia</option>
              <option>Alberta</option>
              <option>Manitoba</option>
              <option>Saskatchewan</option>
              <option>Nova Scotia</option>
              <option>New Brunswick</option>
              <option>Newfoundland and Labrador</option>
              <option>Prince Edward Island</option>
              <option>Nunavut</option>
              <option>Northwest Territories</option>
              <option>Yukon</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label">Postal Code</label>
            <input
              type="text"
              name="postalCode"
              className="form-control"
              placeholder="M5R 1M3"
              value={form.postalCode}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-check mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            name="terms"
            checked={form.terms}
            onChange={handleChange}
            required
          />
          <label className="form-check-label">Agree Terms & Condition?</label>
        </div>

        <button type="submit" className="btn btn-success w-100">
          Submit
        </button>
      </form>

      {submitted && (
        <div className="mt-4 p-3 border rounded bg-light">
          <h4>Submitted Information</h4>
          <p><strong>Email:</strong> {submitted.email}</p>
          <p><strong>Full Name:</strong> {submitted.fullName}</p>
          <p><strong>Address:</strong> {submitted.address}</p>
          <p><strong>Address 2:</strong> {submitted.address2}</p>
          <p><strong>City:</strong> {submitted.city}</p>
          <p><strong>Province:</strong> {submitted.province}</p>
          <p><strong>Postal Code:</strong> {submitted.postalCode}</p>
          <p><strong>Agreed Terms:</strong> {submitted.terms ? "Yes" : "No"}</p>
        </div>
      )}
    </div>
  );
}
