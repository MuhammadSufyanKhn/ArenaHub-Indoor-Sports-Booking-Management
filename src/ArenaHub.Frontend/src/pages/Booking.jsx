import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllTurfs } from '../services/turfService';
import { getTurfAvailability } from '../services/availabilityService';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Users,
  Mail,
  Phone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  Trophy,
  Info,
} from 'lucide-react';

export const Booking = () => {
  const [searchParams] = useSearchParams();


  // Step state (1: Pitch & Time, 2: Customer & Team Details, 3: Booking Review)
  const [activeStep, setActiveStep] = useState(1);

  // Turfs list & selection state
  const [turfs, setTurfs] = useState([]);
  const [selectedTurfId, setSelectedTurfId] = useState('');
  const [selectedTurf, setSelectedTurf] = useState(null);
  const [turfsLoading, setTurfsLoading] = useState(true);

  // Date & Duration selection
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [selectedDuration, setSelectedDuration] = useState(1);

  // Availability state from backend
  const [availability, setAvailability] = useState(null);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Customer Form State
  const [customer, setCustomer] = useState({
    fullName: '',
    email: '',
    phone: '',
  });

  // Team Form State
  const [isTeamMatch, setIsTeamMatch] = useState(false);
  const [team, setTeam] = useState({
    teamName: '',
    captainName: '',
    contactPhone: '',
  });

  // Form Validation Errors
  const [errors, setErrors] = useState({});

  // 1. Fetch Turfs list on mount & pre-select turf from URL query param `?turfId=X`
  useEffect(() => {
    let isMounted = true;
    const loadTurfs = async () => {
      setTurfsLoading(true);
      try {
        const data = await getAllTurfs();
        if (isMounted) {
          setTurfs(data || []);
          
          const paramTurfId = searchParams.get('turfId');
          if (paramTurfId && data.some((t) => t.id === Number(paramTurfId))) {
            setSelectedTurfId(paramTurfId);
          } else if (data.length > 0) {
            setSelectedTurfId(String(data[0].id));
          }
        }
      } catch (err) {
        console.error('Failed to load turfs list:', err);
      } finally {
        if (isMounted) setTurfsLoading(false);
      }
    };

    loadTurfs();
    return () => {
      isMounted = false;
    };
  }, [searchParams]);

  // 2. Update selectedTurf object when selectedTurfId changes
  useEffect(() => {
    if (selectedTurfId && turfs.length > 0) {
      const turfObj = turfs.find((t) => t.id === Number(selectedTurfId));
      setSelectedTurf(turfObj || turfs[0]);
    }
  }, [selectedTurfId, turfs]);

  // 3. Fetch availability from Authoritative Backend API whenever turfId, date, or duration changes
  useEffect(() => {
    if (!selectedTurfId || !selectedDate) return;

    let isMounted = true;
    const fetchAvailability = async () => {
      setAvailabilityLoading(true);
      setAvailabilityError(null);
      setSelectedSlot(null); // Reset selected slot when date/turf/duration changes

      try {
        const data = await getTurfAvailability(selectedTurfId, selectedDate, selectedDuration);
        if (isMounted) {
          if (data && data.timeSlots) {
            setAvailability(data);
          } else {
            setAvailabilityError('No availability data returned for selected date.');
          }
        }
      } catch (err) {
        if (isMounted) {
          setAvailabilityError(err.message || 'Failed to fetch slot availability from server.');
        }
      } finally {
        if (isMounted) setAvailabilityLoading(false);
      }
    };

    fetchAvailability();
    return () => {
      isMounted = false;
    };
  }, [selectedTurfId, selectedDate, selectedDuration]);

  // Form Input Change Handlers
  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleTeamChange = (e) => {
    const { name, value } = e.target;
    setTeam((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  // Step 1 -> Step 2 Validation
  const validateStep1 = () => {
    const newErrors = {};
    if (!selectedTurfId) newErrors.turf = 'Please select a turf facility.';
    if (!selectedDate) newErrors.date = 'Please select a booking date.';
    if (!selectedSlot) newErrors.slot = 'Please select an available time slot.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Step 2 -> Step 3 Validation
  const validateStep2 = () => {
    const newErrors = {};

    if (!customer.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    } else if (customer.fullName.trim().length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters.';
    }

    if (!customer.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(customer.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!customer.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (customer.phone.trim().length < 10) {
      newErrors.phone = 'Please enter a valid phone number (min 10 digits).';
    }

    if (isTeamMatch) {
      if (!team.teamName.trim()) newErrors.teamName = 'Team name is required for team bookings.';
      if (!team.captainName.trim()) newErrors.captainName = 'Captain name is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextToStep2 = () => {
    if (validateStep1()) {
      setActiveStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextToStep3 = () => {
    if (validateStep2()) {
      setActiveStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Calculations for Financial Summary
  const hourlyRate = selectedTurf ? selectedTurf.hourlyRate : 1500;
  const totalAmount = hourlyRate * selectedDuration;
  const advanceAmount = totalAmount * 0.5; // 50% advance requirement
  const remainingAmount = totalAmount - advanceAmount;

  return (
    <div className="booking-page-container">
      <div className="container section-padding">
        {/* Page Header */}
        <div className="section-header">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Authoritative Availability Engine</span>
          </div>
          <h1 className="section-title">Reserve Your Pitch</h1>
          <p className="section-subtitle">
            Real-time database slot verification, instant anti-overlap protection, and flexible duration booking for Cricket & Football arenas.
          </p>
        </div>

        {/* Stepper Header Navigation */}
        <div className="booking-stepper">
          <div className={`step-item ${activeStep >= 1 ? 'active' : ''} ${activeStep > 1 ? 'completed' : ''}`}>
            <div className="step-circle">{activeStep > 1 ? <CheckCircle2 size={18} /> : '1'}</div>
            <span className="step-title">Pitch & Slot Selection</span>
          </div>
          <div className="step-connector"></div>
          <div className={`step-item ${activeStep >= 2 ? 'active' : ''} ${activeStep > 2 ? 'completed' : ''}`}>
            <div className="step-circle">{activeStep > 2 ? <CheckCircle2 size={18} /> : '2'}</div>
            <span className="step-title">Customer & Team Info</span>
          </div>
          <div className="step-connector"></div>
          <div className={`step-item ${activeStep >= 3 ? 'active' : ''}`}>
            <div className="step-circle">3</div>
            <span className="step-title">Review & Financial Summary</span>
          </div>
        </div>

        {/* ================= STEP 1: PITCH & SLOT SELECTION ================= */}
        {activeStep === 1 && (
          <div className="booking-step-content">
            <div className="booking-layout-grid">
              {/* Left Column: Selectors */}
              <div className="booking-controls-card">
                <h3 className="card-heading">
                  <Trophy size={20} className="icon-emerald" />
                  <span>1. Select Turf & Schedule</span>
                </h3>

                {turfsLoading ? (
                  <div className="loading-inline">
                    <Loader2 size={24} className="spinner" />
                    <span>Loading available turfs...</span>
                  </div>
                ) : (
                  <div className="form-group">
                    <label className="form-label">Select Facility / Pitch</label>
                    <select
                      className="form-control-select"
                      value={selectedTurfId}
                      onChange={(e) => setSelectedTurfId(e.target.value)}
                    >
                      {turfs.map((turf) => (
                        <option key={turf.id} value={turf.id}>
                          {turf.name} — ({turf.sportName || 'Sports'}, PKR {turf.hourlyRate?.toLocaleString()}/hr)
                        </option>
                      ))}
                    </select>
                    {errors.turf && <span className="field-error">{errors.turf}</span>}
                  </div>
                )}

                {/* Selected Turf Highlights */}
                {selectedTurf && (
                  <div className="selected-turf-preview">
                    <div className="preview-top">
                      <span className="preview-sport-badge">{selectedTurf.sportName}</span>
                      <span className="preview-type-badge">{selectedTurf.turfTypeName}</span>
                    </div>
                    <h4 className="preview-title">{selectedTurf.name}</h4>
                    <p className="preview-location">
                      <MapPin size={14} className="icon-emerald" />
                      <span>{selectedTurf.location}</span>
                    </p>
                    <div className="preview-rate">
                      <strong>PKR {selectedTurf.hourlyRate?.toLocaleString()}</strong>
                      <span> / hour</span>
                    </div>
                  </div>
                )}

                {/* Date Picker */}
                <div className="form-group">
                  <label className="form-label">Select Match Date</label>
                  <div className="input-with-icon">
                    <Calendar size={18} className="input-icon" />
                    <input
                      type="date"
                      className="form-control-input"
                      value={selectedDate}
                      min={todayStr}
                      onChange={(e) => setSelectedDate(e.target.value)}
                    />
                  </div>
                  {errors.date && <span className="field-error">{errors.date}</span>}
                </div>

                {/* Duration Selector */}
                <div className="form-group">
                  <label className="form-label">Select Booking Duration</label>
                  <div className="duration-pill-group">
                    {[1, 2, 3, 4].map((duration) => (
                      <button
                        key={duration}
                        type="button"
                        className={`duration-pill ${selectedDuration === duration ? 'active' : ''}`}
                        onClick={() => setSelectedDuration(duration)}
                      >
                        {duration} {duration === 1 ? 'Hour' : 'Hours'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Dynamic Availability Grid */}
              <div className="availability-grid-card">
                <div className="availability-card-header">
                  <div>
                    <h3 className="card-heading">
                      <Clock size={20} className="icon-cyan" />
                      <span>2. Real-Time Slot Availability</span>
                    </h3>
                    <p className="card-subtext">
                      Calculated from SQL Server for <strong>{selectedDate}</strong> ({selectedDuration} {selectedDuration === 1 ? 'Hour' : 'Hours'} duration)
                    </p>
                  </div>

                  {availability && (
                    <div className="availability-summary-pill">
                      <span className="avail-count">{availability.availableSlotsCount}</span>
                      <span> / {availability.totalSlots} Slots Available</span>
                    </div>
                  )}
                </div>

                {/* Slot Status Legend */}
                <div className="slot-legend">
                  <div className="legend-item">
                    <span className="legend-dot dot-available"></span>
                    <span>Available</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot dot-selected"></span>
                    <span>Selected</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot dot-booked"></span>
                    <span>Booked</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot dot-blocked"></span>
                    <span>Blocked / Past</span>
                  </div>
                </div>

                {/* Availability State Handling */}
                {availabilityLoading ? (
                  <div className="slots-loading-state">
                    <Loader2 size={36} className="spinner" />
                    <p>Connecting to ASP.NET Core Availability Engine...</p>
                  </div>
                ) : availabilityError ? (
                  <div className="slots-error-state">
                    <AlertCircle size={32} />
                    <p>{availabilityError}</p>
                  </div>
                ) : availability && availability.timeSlots && availability.timeSlots.length > 0 ? (
                  <div className="time-slots-grid">
                    {availability.timeSlots.map((slot, index) => {
                      const isSelected = selectedSlot?.startTime === slot.startTime;
                      let slotClass = 'slot-btn';

                      if (isSelected) {
                        slotClass += ' slot-selected';
                      } else if (slot.status === 'Available') {
                        slotClass += ' slot-available';
                      } else if (slot.status === 'Booked') {
                        slotClass += ' slot-booked';
                      } else if (slot.status === 'Blocked') {
                        slotClass += ' slot-blocked';
                      } else {
                        slotClass += ' slot-past';
                      }

                      return (
                        <button
                          key={index}
                          type="button"
                          className={slotClass}
                          disabled={!slot.isAvailable}
                          onClick={() => {
                            if (slot.isAvailable) {
                              setSelectedSlot(slot);
                              if (errors.slot) setErrors((prev) => ({ ...prev, slot: null }));
                            }
                          }}
                        >
                          <span className="slot-time">{slot.timeSlotDisplay}</span>
                          <span className="slot-badge">
                            {isSelected
                              ? 'Selected'
                              : slot.status === 'Available'
                              ? 'Book Slot'
                              : slot.status}
                          </span>
                          {slot.reason && !slot.isAvailable && (
                            <span className="slot-reason-tooltip">{slot.reason}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="slots-empty-state">
                    <Info size={32} />
                    <p>No available time slots found for the selected date or duration.</p>
                  </div>
                )}

                {errors.slot && <div className="slot-error-banner">{errors.slot}</div>}

                {/* Step 1 Next Action */}
                <div className="step-actions-right">
                  <button
                    type="button"
                    className="btn-book-now"
                    onClick={handleNextToStep2}
                    disabled={!selectedSlot}
                  >
                    <span>Continue to Player Details</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2: CUSTOMER & TEAM DETAILS ================= */}
        {activeStep === 2 && (
          <div className="booking-step-content">
            <div className="booking-layout-grid-step2">
              <div className="form-card">
                <h3 className="card-heading">
                  <User size={20} className="icon-emerald" />
                  <span>Customer Contact Details</span>
                </h3>

                <div className="form-grid-two">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <div className="input-with-icon">
                      <User size={18} className="input-icon" />
                      <input
                        type="text"
                        name="fullName"
                        className="form-control-input"
                        placeholder="e.g. Ali Raza"
                        value={customer.fullName}
                        onChange={handleCustomerChange}
                      />
                    </div>
                    {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <div className="input-with-icon">
                      <Mail size={18} className="input-icon" />
                      <input
                        type="email"
                        name="email"
                        className="form-control-input"
                        placeholder="e.g. ali.raza@example.com"
                        value={customer.email}
                        onChange={handleCustomerChange}
                      />
                    </div>
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <div className="input-with-icon">
                    <Phone size={18} className="input-icon" />
                    <input
                      type="tel"
                      name="phone"
                      className="form-control-input"
                      placeholder="e.g. 0300 1234567"
                      value={customer.phone}
                      onChange={handleCustomerChange}
                    />
                  </div>
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                {/* Team Match Toggle */}
                <div className="team-toggle-box">
                  <label className="checkbox-container">
                    <input
                      type="checkbox"
                      checked={isTeamMatch}
                      onChange={(e) => setIsTeamMatch(e.target.checked)}
                    />
                    <span className="checkbox-checkmark"></span>
                    <span className="checkbox-label">This is a Team Match / Squad Booking</span>
                  </label>
                </div>

                {/* Optional Team Details Form */}
                {isTeamMatch && (
                  <div className="team-form-section">
                    <h4 className="sub-heading">
                      <Users size={18} className="icon-cyan" />
                      <span>Team & Captain Information</span>
                    </h4>

                    <div className="form-grid-two">
                      <div className="form-group">
                        <label className="form-label">Team Name *</label>
                        <input
                          type="text"
                          name="teamName"
                          className="form-control-input"
                          placeholder="e.g. Thunder Strikers FC"
                          value={team.teamName}
                          onChange={handleTeamChange}
                        />
                        {errors.teamName && <span className="field-error">{errors.teamName}</span>}
                      </div>

                      <div className="form-group">
                        <label className="form-label">Captain Name *</label>
                        <input
                          type="text"
                          name="captainName"
                          className="form-control-input"
                          placeholder="e.g. Hamza Khan"
                          value={team.captainName}
                          onChange={handleTeamChange}
                        />
                        {errors.captainName && <span className="field-error">{errors.captainName}</span>}
                      </div>
                    </div>
                  </div>
                )}

                <div className="step-actions-flex">
                  <button type="button" className="btn-secondary" onClick={() => setActiveStep(1)}>
                    <ArrowLeft size={18} />
                    <span>Back to Pitch Selection</span>
                  </button>

                  <button type="button" className="btn-book-now" onClick={handleNextToStep3}>
                    <span>Proceed to Review</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              {/* Sidebar Summary Card */}
              <div className="booking-summary-sidebar">
                <div className="summary-card">
                  <h4 className="summary-title">Selected Pitch Summary</h4>
                  <div className="summary-row">
                    <span>Venue:</span>
                    <strong>{selectedTurf?.name}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Sport:</span>
                    <strong>{selectedTurf?.sportName}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Format:</span>
                    <strong>{selectedTurf?.turfTypeName}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Date:</span>
                    <strong>{selectedDate}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Time Slot:</span>
                    <strong className="text-emerald">{selectedSlot?.timeSlotDisplay}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Duration:</span>
                    <strong>{selectedDuration} Hour(s)</strong>
                  </div>

                  <div className="summary-divider"></div>

                  <div className="summary-row">
                    <span>Rate / Hour:</span>
                    <span>PKR {hourlyRate.toLocaleString()}</span>
                  </div>
                  <div className="summary-row total-row">
                    <span>Total Amount:</span>
                    <strong>PKR {totalAmount.toLocaleString()}</strong>
                  </div>
                  <div className="summary-row advance-row">
                    <span>Advance Deposit (50%):</span>
                    <strong className="text-emerald">PKR {advanceAmount.toLocaleString()}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 3: REVIEW & FINANCIAL SUMMARY ================= */}
        {activeStep === 3 && (
          <div className="booking-step-content">
            <div className="review-card-container">
              <div className="review-card">
                <div className="review-header">
                  <div className="review-badge">
                    <ShieldCheck size={18} />
                    <span>Review & Verify Booking Details</span>
                  </div>
                  <h2>Match Reservation Breakdown</h2>
                  <p>Please review your booking details before proceeding to payment verification.</p>
                </div>

                <div className="review-sections-grid">
                  {/* Section A: Turf & Schedule */}
                  <div className="review-section-box">
                    <h4>Venue & Schedule Details</h4>
                    <div className="review-item">
                      <span>Turf Facility:</span>
                      <strong>{selectedTurf?.name}</strong>
                    </div>
                    <div className="review-item">
                      <span>Location:</span>
                      <span>{selectedTurf?.location}</span>
                    </div>
                    <div className="review-item">
                      <span>Sport & Format:</span>
                      <span>{selectedTurf?.sportName} ({selectedTurf?.turfTypeName})</span>
                    </div>
                    <div className="review-item">
                      <span>Reserved Date:</span>
                      <strong>{selectedDate}</strong>
                    </div>
                    <div className="review-item">
                      <span>Slot Time:</span>
                      <strong className="text-emerald">{selectedSlot?.timeSlotDisplay}</strong>
                    </div>
                    <div className="review-item">
                      <span>Duration:</span>
                      <span>{selectedDuration} Hour(s)</span>
                    </div>
                  </div>

                  {/* Section B: Customer Contact */}
                  <div className="review-section-box">
                    <h4>Customer & Contact Info</h4>
                    <div className="review-item">
                      <span>Full Name:</span>
                      <strong>{customer.fullName}</strong>
                    </div>
                    <div className="review-item">
                      <span>Email Address:</span>
                      <span>{customer.email}</span>
                    </div>
                    <div className="review-item">
                      <span>Phone Number:</span>
                      <span>{customer.phone}</span>
                    </div>
                    {isTeamMatch && (
                      <>
                        <div className="review-item">
                          <span>Team Name:</span>
                          <strong className="text-cyan">{team.teamName}</strong>
                        </div>
                        <div className="review-item">
                          <span>Captain Name:</span>
                          <span>{team.captainName}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Section C: Financial Calculation Card */}
                <div className="financial-review-card">
                  <h4 className="financial-heading">Financial Summary & Payment Breakdown</h4>

                  <div className="financial-grid">
                    <div className="fin-item">
                      <span className="fin-label">Total Pitch Fee</span>
                      <strong className="fin-value">PKR {totalAmount.toLocaleString()}</strong>
                      <span className="fin-sub">({selectedDuration} hr × PKR {hourlyRate.toLocaleString()})</span>
                    </div>

                    <div className="fin-item highlight-advance">
                      <span className="fin-label">Required Advance Deposit (50%)</span>
                      <strong className="fin-value text-emerald">PKR {advanceAmount.toLocaleString()}</strong>
                      <span className="fin-sub">Mandatory to lock slot</span>
                    </div>

                    <div className="fin-item">
                      <span className="fin-label">Remaining Balance at Venue</span>
                      <strong className="fin-value">PKR {remainingAmount.toLocaleString()}</strong>
                      <span className="fin-sub">Payable upon arrival</span>
                    </div>
                  </div>
                </div>

                <div className="review-notice-banner">
                  <Info size={18} className="icon-emerald" />
                  <span>
                    Day 10 complete. Slot availability verified by authoritative backend engine. Advance payment receipt upload & confirmation workflow will occur in Day 11/12.
                  </span>
                </div>

                <div className="step-actions-flex">
                  <button type="button" className="btn-secondary" onClick={() => setActiveStep(2)}>
                    <ArrowLeft size={18} />
                    <span>Back to Customer Form</span>
                  </button>

                  <button
                    type="button"
                    className="btn-book-now"
                    onClick={() => {
                      alert('Day 10 booking flow review completed! Next milestone: Payment submission & advance receipt verification.');
                    }}
                  >
                    <CheckCircle2 size={18} />
                    <span>Confirm & Proceed to Payment Proof</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
