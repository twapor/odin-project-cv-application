import ResumeItem from '../ResumeItem.jsx';
import DisplayFormItems from '../DisplayFormItems.jsx';
import '../../../styles/EducationFormItems.css';

export default function EducationFormItems({
  educations,
  switchForm,
  deleteEducationItem,
  openEducationItem,
  addNewEducationItem,
}) {
  return (
    <div className="education-open-list">
      <button className="title-form-section" onClick={switchForm}>
        <h2>Education</h2>
        <i className="fa-solid fa-chevron-up" />
      </button>
      {educations && (
        <DisplayFormItems
          array={educations}
          SectionItem={ResumeItem}
          getItemName={(item) => item.school}
          deleteItem={deleteEducationItem}
          openItem={openEducationItem}
        />
      )}
      <button className="add-item" onClick={addNewEducationItem}>
        <i className="fa-solid fa-plus" />
        Add
      </button>
    </div>
  );
}
