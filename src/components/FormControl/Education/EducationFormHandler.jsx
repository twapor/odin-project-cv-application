import EducationForm from './EducationForm.jsx';
import EducationFormClosed from './EducationFormClosed.jsx';
import EducationFormItems from './EducationFormItems.jsx';

export default function EducationFormHandler({
  currentEducationFormState,
  clickHandler,
  currentEducationItems,
  deleteEducationItem,
  openEducationItem,
  educationItemToEdit,
  onChange,
  educationSave,
  addNewEducationItem,
}) {
  if (currentEducationFormState) {
    if (educationItemToEdit) {
      return (
        <EducationForm
          educationItem={educationItemToEdit}
          onChange={onChange}
          deleteEducationItem={deleteEducationItem}
          saveEducationItem={educationSave}
        />
      );
    } else {
      return (
        <EducationFormItems
          educations={currentEducationItems}
          switchForm={clickHandler}
          deleteEducationItem={deleteEducationItem}
          openEducationItem={openEducationItem}
          addNewEducationItem={addNewEducationItem}
        />
      );
    }
  } else {
    return <EducationFormClosed switchForm={clickHandler} />;
  }
}
