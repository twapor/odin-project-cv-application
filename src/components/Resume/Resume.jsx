import PersonalDetailsSection from '../FormControl/PersonalDetails/PersonalDetailsSection.jsx';
import EducationResumeSection from '../FormControl/Education/EducationResumeSection.jsx';
import ExperienceResumeSection from '../FormControl/Experience/ExperienceResumeSection.jsx';
import '../../styles/Resume.css';

export default function Resume({
  personalDetails,
  educations,
  experiences,
  layout,
}) {
  return (
    <div className="resume-container">
      <div className={`resume-${layout} resume-theme`}>
        <PersonalDetailsSection
          fullName={personalDetails?.fullName}
          email={personalDetails?.email}
          phoneNumber={personalDetails?.phoneNumber}
          address={personalDetails?.address}
        />
        {educations && (
          <div>
            <EducationResumeSection educations={educations} />
            <ExperienceResumeSection experiences={experiences} />
          </div>
        )}
      </div>
    </div>
  );
}
