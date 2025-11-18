import '../../../styles/PersonalDetails.css';
import InputSection from '../../InputSection.jsx';

export default function PersonalDetails({
  onChange,
  email,
  fullName,
  phoneNumber,
  address,
}) {
  return (
    <form className="personal-details">
      <h2>Personal Details</h2>
      <InputSection
        type="text"
        id="full-name"
        labelText="Full Name"
        placeholder="First and last name"
        value={fullName}
        onChange={onChange}
        data-key="fullName"
        recommended
      />
      <InputSection
        type="email"
        id="email"
        labelText="Email"
        placeholder="Enter email"
        value={email}
        onChange={onChange}
        data-key="email"
        recommended
      />
      <InputSection
        type="tel"
        id="phone-number"
        labelText="Phone Number"
        placeholder="Enter phone number"
        value={phoneNumber}
        onChange={onChange}
        data-key="phoneNumber"
        recommended
      />
      <InputSection
        type="text"
        id="address"
        labelText="Address"
        placeholder="City, country"
        value={address}
        onChange={onChange}
        data-key="address"
        recommended
      />
    </form>
  );
}
