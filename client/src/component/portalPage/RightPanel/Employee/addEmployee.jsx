// client/src/component/portalPage/RightPanel/Employee/addEmployee.jsx

import { useDispatch, useSelector } from "react-redux";
import { FaUserPlus, FaBriefcase } from "react-icons/fa";
import { useEffect, useState } from "react";
import { addEmployee } from "../../../../index/employeeIndex/employeeIndex";
import { fetchRoles } from "../../../../index/roleIndex/roleIndex";

const AddEmployee = () => {
  const dispatch = useDispatch();

  /* ================= LOCATION ================= */
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [country, setCountry] = useState("");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");

  const [pincode, setPincode] = useState("");
  const [loadingPin, setLoadingPin] = useState(false);

  /* ================= ROLE ================= */
  const roles = useSelector(state => state.role.list);
  const [roleId, setRoleId] = useState("");
  const [roleLevel, setRoleLevel] = useState(null);

  /* ================= SHIFT ================= */
  const [shiftStart, setShiftStart] = useState("09:00");
  const [shiftEnd, setShiftEnd] = useState("18:00");

  /* ================= VALIDATION ================= */
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [emailError, setEmailError] = useState("");
  const [mobileError, setMobileError] = useState("");

  /* ================= REQUIRED ================= */
  const [firstName, setFirstName] = useState("");
  const [gender, setGender] = useState("");
  const [address, setAddress] = useState("");
  const [joinDate, setJoinDate] = useState("");

    /* ================= LOAD ROLES ================= */
  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  /* ================= LOAD COUNTRIES ================= */
  useEffect(() => {
    fetch("https://countriesnow.space/api/v0.1/countries/positions")
      .then(res => res.json())
      .then(data => setCountries(data.data || []));
  }, []);

  /* ================= LOAD STATES ================= */
  const loadStates = async (countryName) => {
    setStates([]);
    setCities([]);
    setStateName("");
    setCity("");

    const res = await fetch(
      "https://countriesnow.space/api/v0.1/countries/states",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country: countryName }),
      }
    );
    const data = await res.json();
    setStates(data.data?.states || []);
  };

  /* ================= LOAD CITIES ================= */
  const loadCities = async (countryName, stateName) => {
    setCities([]);
    setCity("");

    const res = await fetch(
      "https://countriesnow.space/api/v0.1/countries/state/cities",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country: countryName, state: stateName }),
      }
    );
    const data = await res.json();
    setCities(data.data || []);
  };

  /* ================= EMAIL ================= */
  const handleEmailInput = (value) => {
    setEmail(value);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailError(!value || regex.test(value) ? "" : "Invalid email");
  };

  /* ================= MOBILE ================= */
  const handleMobileInput = (value) => {
    const num = value.replace(/\D/g, "");
    setMobile(num);
    setMobileError(num && num.length !== 10 ? "Must be 10 digits" : "");
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!firstName || !gender || emailError || mobileError || !roleId) return;

    const payload = {
      // EXISTING
      name: firstName,
      username: email.split("@")[0],
      email,
      password: "Temp@123",

      FirstName: firstName,
      MiddleName: "",
      LastName: "",
      Gender: gender,
      PrmAdd: address,
      PrmCity: city,
      PrmState: stateName,
      PrmCountry: country,
      PrmPin: pincode,
      Mobile: mobile,
      JoinDate: joinDate,

      // JOB DETAILS
      role_id: roleId,

      scope:
        roleLevel === 5
          ? null
          : {
            country_id: country || null,
            state_id: roleLevel >= 2 ? stateName : null,
            region_id: roleLevel >= 3 ? region : null,
            city_id: roleLevel >= 4 ? city : null,
          },

      shift: {
        shift_start: shiftStart,
        shift_end: shiftEnd,
      },
    };

    try {
      await dispatch(addEmployee(payload)).unwrap();
      dispatch({ type: "ui/hideAddEmployeeForm" });
    } catch (err) {
      console.error(err);
    }
  };

  const isFormInvalid = emailError || mobileError;

  return (
    <div className="space-y-10">



      {/* ================= FORM ================= */}
      <form className="grid grid-cols-12 gap-6" onSubmit={handleSubmit}>

        {/* ================= Personal DETAILS ================= */}
        <div className="flex items-center gap-3 col-span-12">
          <div className="h-11 w-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
            <FaUserPlus />
          </div>
          <h3 className="text-base font-semibold text-slate-800">
            Personal Details
          </h3>
          <p className="text-xs text-slate-500">

          </p>
        </div>

        {/* -------- Personal Info (UNCHANGED) -------- */}
        {/* First Name */}
        <div className="col-span-12 md:col-span-4">
          <label className="label">First Name *</label>
          <input className="input" value={firstName} onChange={e => setFirstName(e.target.value)} />
        </div>

        <div className="col-span-12 md:col-span-4">
          <label className="label">Middle Name</label>
          <input className="input" />
        </div>

        <div className="col-span-12 md:col-span-4">
          <label className="label">Last Name</label>
          <input className="input" />
        </div>

        {/* Gender */}
        <div className="col-span-12 md:col-span-4">
          <label className="label">Gender *</label>
          <select className="input" value={gender} onChange={e => setGender(e.target.value)}>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        {/* Mobile */}
        <div className="col-span-12 md:col-span-4">
          <label className="label">Mobile *</label>
          <input
            className={`input ${mobileError ? "border-red-400" : ""}`}
            value={mobile}
            maxLength={10}
            onInput={(e) => handleMobileInput(e.target.value)}
          />
          {mobileError && <p className="text-xs text-red-500 mt-1">{mobileError}</p>}
        </div>

        {/* Email */}
        <div className="col-span-12 md:col-span-4">
          <label className="label">Email *</label>
          <input
            className={`input ${emailError ? "border-red-400" : ""}`}
            value={email}
            onInput={(e) => handleEmailInput(e.target.value)}
          />
          {emailError && <p className="text-xs text-red-500 mt-1">{emailError}</p>}
        </div>

        {/* Address */}
        <div className="col-span-12">
          <label className="label">Permanent Address *</label>
          <textarea className="input resize-none" rows="3" value={address} onChange={e => setAddress(e.target.value)} />
        </div>

        {/* Location */}
        <div className="col-span-12 md:col-span-3">
          <label className="label">Country *</label>
          <select className="input" value={country} onChange={(e) => {
            setCountry(e.target.value);
            loadStates(e.target.value);
          }}>
            <option value="">Select Country</option>
            {countries.map(c => <option key={c.name}>{c.name}</option>)}
          </select>
        </div>

        <div className="col-span-12 md:col-span-3">
          <label className="label">State *</label>
          <select className="input" value={stateName} onChange={(e) => {
            setStateName(e.target.value);
            loadCities(country, e.target.value);
          }}>
            <option value="">Select State</option>
            {states.map(s => <option key={s.name}>{s.name}</option>)}
          </select>
        </div>

        <div className="col-span-12 md:col-span-3">
          <label className="label">City *</label>
          <select className="input" value={city} onChange={e => setCity(e.target.value)}>
            <option value="">Select City</option>
            {cities.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="col-span-12 md:col-span-3">
          <label className="label">Pincode *</label>
          <input className="input" value={pincode} onChange={e => handlePincodeChange(e.target.value)} />
        </div>

        <div className="col-span-12 md:col-span-4">
          <label className="label">Join Date *</label>
          <input type="date" className="input" value={joinDate} onChange={e => setJoinDate(e.target.value)} />
        </div>

        {/* ================= JOB DETAILS ================= */}
        <div className="flex items-center gap-3 col-span-12 border-t pt-6">
          <div className="h-11 w-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
            <FaBriefcase />
          </div>
          <h3 className="text-base font-semibold text-slate-800">
            Job Details
          </h3>
          <p className="text-xs text-slate-500">

          </p>
        </div>


        {/* Role */}
        <div className="col-span-12 md:col-span-4">
          <label className="label">Role *</label>
          <select
            className="input"
            value={roleId}
            onChange={(e) => {
              const r = roles.find(x => x.id === Number(e.target.value));
              setRoleId(r?.id || "");
              setRoleLevel(r?.level || null);
            }}
          >
            <option value="">Select Role</option>
            {roles.map(r => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Scope – Country */}
        {roleLevel <= 4 && (
          <div className="col-span-12 md:col-span-4">
            <label className="label">Country</label>
            <select
              className="input"
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                loadStates(e.target.value);
              }}
            >
              <option value="">Select</option>
              {countries.map(c => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        )}

        {/* Scope – State */}
        {roleLevel >= 2 && roleLevel <= 4 && (
          <div className="col-span-12 md:col-span-4">
            <label className="label">State</label>
            <select
              className="input"
              value={stateName}
              onChange={(e) => {
                setStateName(e.target.value);
                loadCities(country, e.target.value);
              }}
            >
              <option value="">Select</option>
              {states.map(s => (
                <option key={s.name}>{s.name}</option>
              ))}
            </select>
          </div>
        )}

        {/* Scope – Region */}
        {roleLevel === 3 && (
          <div className="col-span-12 md:col-span-4">
            <label className="label">Region</label>
            <input
              className="input"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
            />
          </div>
        )}

        {/* Scope – City */}
        {roleLevel === 4 && (
          <div className="col-span-12 md:col-span-4">
            <label className="label">City</label>
            <select
              className="input"
              value={city}
              onChange={e => setCity(e.target.value)}
            >
              <option value="">Select</option>
              {cities.map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        )}

        {/* Shift */}
        <div className="col-span-12 md:col-span-3">
          <label className="label">Shift Start</label>
          <input
            type="time"
            className="input"
            value={shiftStart}
            onChange={e => setShiftStart(e.target.value)}
          />
        </div>

        <div className="col-span-12 md:col-span-3">
          <label className="label">Shift End</label>
          <input
            type="time"
            className="input"
            value={shiftEnd}
            onChange={e => setShiftEnd(e.target.value)}
          />
        </div>

        {/* Footer */}
        <div className="col-span-12 flex justify-end pt-6 border-t">
          <button type="submit" disabled={isFormInvalid} className="btn-primary">
            Save Employee
          </button>
        </div>

      </form>
    </div>
  );
};

export default AddEmployee;
