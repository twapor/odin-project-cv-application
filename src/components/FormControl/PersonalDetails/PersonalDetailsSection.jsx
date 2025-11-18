import '../../../styles/PersonalDetailsSection.css';

export default function PersonalDetailsSection({
  email,
  fullName,
  phoneNumber,
  address,
}) {
  return (
    <div className="personal-info-cv-section">
      <h1 className="person-name">{fullName}</h1>
      <div className="contact-info">
        {email && (
          <div>
            <i className="fa-regular fa-envelope" />
            <span>{email}</span>
          </div>
        )}
        {phoneNumber && (
          <div>
            <i className="fa-solid fa-phone" />
            <span>{phoneNumber}</span>
          </div>
        )}
        {address && (
          <div>
            <i className="fa-regular fa-building" />
            <span>{address}</span>
          </div>
        )}
      </div>
    </div>
  );
}
