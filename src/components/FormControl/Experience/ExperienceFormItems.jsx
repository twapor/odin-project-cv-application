import ResumeItem from '../ResumeItem.jsx';
import DisplayFormItems from '../DisplayFormItems.jsx';
import '../../../styles/ExperienceFormItems.css';

export default function ExperienceFormItems({
  experiences,
  switchForm,
  openExperienceItem,
  deleteExperienceItem,
  experienceItemToEdit,
  addNewExperienceItem,
}) {
  return (
    <div className="experience-open-list">
      <button className="title-form-section" onClick={switchForm}>
        <h2>Experience</h2>
        <i className="fa-solid fa-chevron-up" />
      </button>
      {experiences && (
        <DisplayFormItems
          array={experiences}
          SectionItem={ResumeItem}
          getItemName={(item) => item.companyName}
          deleteItem={deleteExperienceItem}
          openItem={openExperienceItem}
        />
      )}
      <button className="add-item" onClick={addNewExperienceItem}>
        <i className="fa-solid fa-plus" />
        Add
      </button>
    </div>
  );
}
