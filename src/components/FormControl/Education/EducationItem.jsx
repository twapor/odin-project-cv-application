import '../../../styles/EducationItem.css';

export default function EducationItem({ info }) {
  const { school, degree, location, startDate, endDate } = info;

  return (
    <div className="education-item">
      <div className="education-date-and-location">
        <p className="date">
          {startDate}
          {startDate && endDate && <span> - </span>}
          {endDate}
        </p>
        <p>{location}</p>
      </div>
      <div className="resume-school-name-degree">
        <p className="resume-school-name">{school}</p>
        <p className="resume-degree">{degree}</p>
      </div>
    </div>
  );
}
