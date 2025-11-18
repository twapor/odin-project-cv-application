import EducationItem from './EducationItem.jsx';
import DisplaySectionItems from '../../DisplaySectionItems.jsx';

export default function EducationResumeSection({ educations }) {
  return (
    <div className="education-info-section resume-section">
      <DisplaySectionItems
        array={educations}
        SectionItem={EducationItem}
        title="Education"
      />
    </div>
  );
}
