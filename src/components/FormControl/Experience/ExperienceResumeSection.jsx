import DisplaySectionItems from '../../DisplaySectionItems.jsx';
import ExperienceItem from './ExperienceItem.jsx';

export default function ExperienceResumeSection({ experiences }) {
  return (
    <div className="education-info-section resume-section">
      <DisplaySectionItems
        array={experiences}
        SectionItem={ExperienceItem}
        title="Experiences"
      />
    </div>
  );
}
