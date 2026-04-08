//client\src\component\pages\employee\addEmployee.jsx

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { addEmployee } from "../../../index/employeeIndex/employeeIndex";
import { fetchRoles } from "../../../index/roleIndex/roleIndex";
import { toast } from "react-toastify";
import { Country, State, City } from "country-state-city";


const FloatingInput = ({
  label,
  value,
  onChange,
  type = "text",
  error,
  col = "md:col-span-4",
  ...rest
}) => {

  const isActive = value && value !== "";

  return (
    <div className={`col-span-12 ${col} relative`}>

      <input
        type={type}
        value={value}
        onChange={onChange}
        className={`peer w-full px-4 pt-5 pb-2 text-sm bg-white border rounded-xl outline-none transition
          ${error ? "border-red-400" : "border-slate-300"}
          focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200`}
        {...rest}
      />

      <label
        className={`absolute left-3 px-1 bg-white transition-all duration-200
          ${(isActive || type === "date")
            ? "-top-2 text-xs text-indigo-600 font-medium"
            : "top-3.5 text-sm text-slate-400"}
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-indigo-600
          peer-focus:font-medium`}
      >
        {label}
      </label>

    </div>
  );
};


const FloatingSelect = ({
  label,
  value,
  onChange,
  options,
  col = "md:col-span-4"
}) => {

  const isActive = value && value !== "";

  return (
    <div className={`col-span-12 ${col} relative`}>

      <select
        value={value}
        onChange={onChange}
        className="peer w-full px-4 pt-5 pb-2 text-sm bg-white border border-slate-300 rounded-xl outline-none
                   focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 transition"
      >
        <option value="" disabled hidden></option>

        {options.map((opt, i) =>
          typeof opt === "object" ? (
            <option key={i} value={opt.value}>{opt.label}</option>
          ) : (
            <option key={i} value={opt}>{opt}</option>
          )
        )}
      </select>

      <label
        className={`absolute left-3 px-1 bg-white transition-all duration-200
          ${isActive
            ? "-top-2 text-xs text-indigo-600 font-medium"
            : "top-3.5 text-sm text-slate-400"}
          peer-focus:-top-2 peer-focus:text-xs peer-focus:text-indigo-600 peer-focus:font-medium`}
      >
        {label}
      </label>

    </div>
  );
};


const FloatingTextarea = ({
  label,
  value,
  onChange,
  col = "col-span-12"
}) => (
  <div className={`${col} relative`}>
    <textarea
      value={value}
      onChange={onChange}
      rows="3"
      placeholder=" "
      className="peer w-full px-4 pt-5 pb-2 text-sm bg-white border border-slate-300 rounded-xl outline-none resize-none
                 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200 transition"
    />
    <label
      className="absolute left-3 px-1 bg-white text-slate-500 
        transition-all duration-200
        peer-placeholder-shown:top-3.5
        peer-placeholder-shown:text-sm
        peer-placeholder-shown:text-slate-400
        peer-focus:-top-2
        peer-focus:text-xs
        peer-focus:text-indigo-600
        peer-focus:font-medium
        -top-2 text-xs"
    >
      {label}
    </label>
  </div>
);


const AddEmployee = () => {
  const dispatch = useDispatch();

  /* ================= LOCATION ================= */
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [countryCode, setCountryCode] = useState("");
  const [stateCode, setStateCode] = useState("");
  const [cityName, setCityName] = useState("");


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
  const [pincode, setPincode] = useState("");
  const [emailError, setEmailError] = useState("");
  const [mobileError, setMobileError] = useState("");
  const [pincodeError, setPincodeError] = useState("");


  /* ================= REQUIRED ================= */
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [address, setAddress] = useState("");
  const [joinDate, setJoinDate] = useState("");

  /* ================= LOAD ROLES ================= */
  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  /* ================= LOAD COUNTRIES ================= */
  useEffect(() => {
    const allCountries = Country.getAllCountries();

    setCountries(
      allCountries.map((c) => ({
        label: c.name,
        value: c.isoCode,
      }))
    );
  }, []);

  /* ================= LOAD STATES ================= */
  useEffect(() => {
    if (!countryCode) {
      setStates([]);
      return;
    }

    const stateList = State.getStatesOfCountry(countryCode);

    setStates(
      stateList.map((s) => ({
        label: s.name,
        value: s.isoCode,
      }))
    );

    setStateCode("");
    setCityName("");
  }, [countryCode]);

  /* ================= LOAD CITIES ================= */
  useEffect(() => {
    if (!countryCode || !stateCode) {
      setCities([]);
      return;
    }

    const cityList = City.getCitiesOfState(countryCode, stateCode);

    setCities(
      cityList.map((c) => ({
        label: c.name,
        value: c.name,
      }))
    );

    setCityName("");
  }, [stateCode, countryCode]);

  const handleEmailInput = (value) => {
    setEmail(value);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmailError(!value || regex.test(value) ? "" : "Invalid email");
  };

  const handleMobileInput = (value) => {
    const num = value.replace(/\D/g, "");
    setMobile(num);
    setMobileError(num && num.length !== 10 ? "Must be 10 digits" : "");
  };

  const handlePincodeChange = (value) => {
    const num = value.replace(/\D/g, "");
    setPincode(num);
    setPincodeError(num && num.length !== 6 ? "Must be 6 digits" : "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!firstName || !gender) {
      toast.warning("Please fill all required fields.");
      return;
    }

    if (emailError || mobileError || pincodeError) {
      toast.error("Please fix validation errors before submitting.");
      return;
    }

    const payload = {
      name: firstName,
      username: email.split("@")[0],
      email,
      password: "Temp@123",

      FirstName: firstName,
      MiddleName: middleName,
      LastName: lastName,
      Gender: gender,
      PrmAdd: address,
      PrmCity: cityName,
      PrmState: stateCode,
      PrmCountry: countryCode,
      PrmPin: pincode,
      Mobile: mobile,
      JoinDate: joinDate,

      // role_id: roleId,
    };

    try {
      await toast.promise(
        dispatch(addEmployee(payload)).unwrap(),
        {
          pending: "Creating employee...",
          success: "Employee created successfully 🎉",
          error: "Failed to create employee",
        }
      );

      dispatch({ type: "ui/hideAddEmployeeForm" });

    } catch (err) {
      console.error(err);
    }
  };



  const isFormInvalid = emailError || mobileError || pincodeError;

  return (
    <div className="space-y-10">

      <form className="grid grid-cols-12 gap-6" onSubmit={handleSubmit}>

        {/* ================= First Name ================= */}
        <FloatingInput
          col="md:col-span-4"
          label="First Name *"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />

        {/* ================= Middle Name ================= */}
        <FloatingInput
          col="md:col-span-4"
          label="Middle Name"
          value={middleName}
          onChange={(e) => setMiddleName(e.target.value)}
        />

        {/* ================= Last Name ================= */}
        <FloatingInput
          col="md:col-span-4"
          label="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />

        {/* ================= Gender ================= */}
        <FloatingSelect
          col="md:col-span-4"
          label="Gender *"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          options={["Male", "Female", "Other"]}
        />

        {/* ================= Mobile ================= */}
        <FloatingInput
          col="md:col-span-4"
          label="Mobile *"
          value={mobile}
          maxLength={10}
          onChange={(e) => handleMobileInput(e.target.value)}
          error={mobileError}
        />

        {/* ================= Email ================= */}
        <FloatingInput
          col="md:col-span-4"
          label="Email *"
          value={email}
          onChange={(e) => handleEmailInput(e.target.value)}
          error={emailError}
        />

        {/* ================= Address ================= */}
        <FloatingTextarea
          col="col-span-12"
          label="Permanent Address *"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        {/* ================= Country ================= */}
        <FloatingSelect
          col="md:col-span-3"
          label="Country *"
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          options={countries}
        />

        {/* ================= State ================= */}
        <FloatingSelect
          col="md:col-span-3"
          label="State *"
          value={stateCode}
          onChange={(e) => setStateCode(e.target.value)}
          options={states}
        />

        {/* ================= City ================= */}
        <FloatingSelect
          col="md:col-span-3"
          label="City *"
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
          options={cities}
        />

        {/* ================= Pincode ================= */}
        <FloatingInput
          col="md:col-span-3"
          label="Pincode *"
          value={pincode}
          onChange={(e) => handlePincodeChange(e.target.value)}
          error={pincodeError}
        />

        {/* ================= Join Date ================= */}
        <FloatingInput
          col="md:col-span-4"
          label="Join Date *"
          type="date"
          value={joinDate}
          onChange={(e) => setJoinDate(e.target.value)}
        />

        {/* ================= Role ================= */}
        {/* <FloatingSelect
          col="md:col-span-4"
          label="Role *"
          value={roleId}
          onChange={(e) => {
            const r = roles.find(x => x.id === Number(e.target.value));
            setRoleId(r?.id || "");
            setRoleLevel(r?.level || null);
          }}
          options={roles.map(r => ({ label: r.name, value: r.id }))}
        /> */}

        {/* Advanced Toggle */}
        {/* <div className="col-span-12">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-indigo-600 text-sm font-medium hover:underline"
          >
            {showAdvanced
              ? "Hide Advanced Job Configuration"
              : "Show Advanced Job Configuration"}
          </button>
        </div> */}

        {/* ================= Advanced Section ================= */}
        {/* {showAdvanced && (
          <>
            <FloatingInput
              col="md:col-span-3"
              label="Shift Start"
              type="time"
              value={shiftStart}
              onChange={(e) => setShiftStart(e.target.value)}
            />

            <FloatingInput
              col="md:col-span-3"
              label="Shift End"
              type="time"
              value={shiftEnd}
              onChange={(e) => setShiftEnd(e.target.value)}
            />
          </>
        )} */}

        {/* Footer */}
        <div className="col-span-12 flex justify-end pt-6 border-t">
          <button type="submit" className="btn-primary">
            Save Employee
          </button>
        </div>

      </form>

    </div>
  );
};

export default AddEmployee;
