import '../../../styles/ExperienceItem.css';

export default function ExperienceItem({ info }) {
  const {
    companyName,
    positionTitle,
    startDate,
    endDate,
    location,
    description,
  } = info;

  return (
    <div className="experience-item">
      <div className="experience-date-and-location">
        <p className="date">
          {startDate}
          {startDate && endDate && <span> - </span>}
          {endDate}
        </p>
        <p>{location}</p>
      </div>
      <div className="company-name-title-description">
        <p className="resume-company-name">{companyName}</p>
        <p className="resume-position-title">{positionTitle}</p>
        <p className="resume-description">{description}</p>
      </div>
    </div>
  );
}
