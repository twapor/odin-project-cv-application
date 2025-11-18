import '../../styles/FormControl.css';
import ResumeControl from './ResumeControl.jsx';
import PersonalDetails from './PersonalDetails/PersonalDetails.jsx';
import EducationFormHandler from './Education/EducationFormHandler.jsx';
import ExperienceFormHandler from './Experience/ExperienceFormHandler.jsx';
import ExperienceForm from './Experience/ExperienceForm.jsx';

export default function FormControl({
  onClear,
  onTemplateLoad,
  onChange,
  deleteEducationItem,
  educationItemToEdit,
  switchEducation,
  switchExperience,
  personalDetails,
  educationFormState,
  openEducationItem,
  educationItems,
  experienceItems,
  educationEditHandle,
  educationSave,
  addNewEducationItem,
  experienceFormState,
  deleteExperienceItem,
  openExperienceItem,
  experienceItemToEdit,
  experienceEditHandle,
  experienceSave,
  addNewExperienceItem,
}) {
  return (
    <div className="form-control">
      <ResumeControl onClear={onClear} onTemplateLoad={onTemplateLoad} />
      <PersonalDetails
        fullName={personalDetails?.fullName}
        email={personalDetails?.email}
        phoneNumber={personalDetails?.phoneNumber}
        address={personalDetails?.address}
        onChange={onChange}
      />
      <EducationFormHandler
        currentEducationFormState={educationFormState}
        clickHandler={switchEducation}
        currentEducationItems={educationItems}
        deleteEducationItem={deleteEducationItem}
        openEducationItem={openEducationItem}
        educationItemToEdit={educationItemToEdit}
        onChange={educationEditHandle}
        educationSave={educationSave}
        addNewEducationItem={addNewEducationItem}
      />
      <ExperienceFormHandler
        currentExperienceFormState={experienceFormState}
        clickHandler={switchExperience}
        currentExperienceItems={experienceItems}
        deleteExperienceItem={deleteExperienceItem}
        openExperienceItem={openExperienceItem}
        experienceItemToEdit={experienceItemToEdit}
        onChange={experienceEditHandle}
        experienceSave={experienceSave}
        addNewExperienceItem={addNewExperienceItem}
      />
    </div>
  );
}

// <ExperienceFormItems experiences={experienceItems} />
// <ExperienceForm />
