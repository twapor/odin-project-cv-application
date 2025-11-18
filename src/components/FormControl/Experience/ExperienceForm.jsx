import '../../../styles/ExperienceForm.css';
import Buttons from '../../Buttons';
import InputSection from '../../InputSection.jsx';

export default function ExperienceForm({
  onChange,
  experienceItem,
  deleteExperienceItem,
  saveExperienceItem,
  closeForm,
}) {
  const handleChange = (e) => {
    onChange(experienceItem.id, e);
  };

  const handleClose = () => {
    saveExperienceItem();
    closeForm();
  };

  return (
    <form className="experience-form">
      <button className="title-form-section" onClick={handleClose} type="button">
        <h2>Experience</h2>
        <i className="fa-solid fa-chevron-up" />
      </button>
      <InputSection
        type="text"
        id="company-name"
        labelText="Company Name"
        placeholder="Enter company name"
        value={experienceItem.companyName}
        onChange={handleChange}
        data-key="companyName"
        recommended
      />
      <InputSection
        type="text"
        id="position-title"
        labelText="Position title"
        placeholder="Enter position title"
        value={experienceItem.positionTitle}
        onChange={handleChange}
        data-key="positionTitle"
        recommended
      />
      <InputSection
        type="date"
        id="start-date"
        labelText="Start date"
        placeholder="Select start date"
        value={experienceItem.startDate}
        onChange={handleChange}
        data-key="startDate"
        recommended
      />
      <InputSection
        type="date"
        id="end-date"
        labelText="End date"
        placeholder="Select end date"
        value={experienceItem.endDate}
        onChange={handleChange}
        data-key="endDate"
        recommended
      />
      <InputSection
        type="text"
        id="location"
        labelText="Location"
        placeholder="Enter location"
        value={experienceItem.location}
        onChange={handleChange}
        data-key="location"
        optional
      />
      <InputSection
        type="text"
        id="description"
        labelText="Description"
        placeholder="Enter description"
        value={experienceItem.description}
        onChange={handleChange}
        data-key="description"
        optional
      />
      <Buttons
        remove={() => {
          deleteExperienceItem(experienceItem.id);
        }}
        save={saveExperienceItem}
      />
    </form>
  );
}
