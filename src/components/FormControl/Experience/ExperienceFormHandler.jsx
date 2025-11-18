import ExperienceForm from './ExperienceForm.jsx';
import ExperienceFormClosed from './ExperienceFormClosed.jsx';
import ExperienceFormItems from './ExperienceFormItems.jsx';

export default function ExperienceFormHandler({
  currentExperienceFormState,
  clickHandler,
  currentExperienceItems,
  deleteExperienceItem,
  openExperienceItem,
  experienceItemToEdit,
  onChange,
  experienceSave,
  addNewExperienceItem,
}) {
  if (currentExperienceFormState) {
    if (experienceItemToEdit) {
      return (
        <ExperienceForm
          experienceItem={experienceItemToEdit}
          onChange={onChange}
          deleteExperienceItem={deleteExperienceItem}
          saveExperienceItem={experienceSave}
          closeForm={clickHandler}
        />
      );
    } else {
      return (
        <ExperienceFormItems
          experiences={currentExperienceItems}
          switchForm={clickHandler}
          deleteExperienceItem={deleteExperienceItem}
          openExperienceItem={openExperienceItem}
          addNewExperienceItem={addNewExperienceItem}
        />
      );
    }
  } else {
    return <ExperienceFormClosed switchForm={clickHandler} />;
  }
}
