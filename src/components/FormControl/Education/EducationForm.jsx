import '../../../styles/EducationForm.css';
import Buttons from '../../Buttons';
import InputSection from '../../InputSection.jsx';

export default function EducationForm({
  onChange,
  educationItem,
  deleteEducationItem,
  saveEducationItem,
}) {
  const handleChange = (e) => {
    onChange(educationItem.id, e);
  };

  return (
    <form className="education-form">
      <button className="title-form-section" onClick={saveEducationItem}>
        <h2>Education</h2>
        <i className="fa-solid fa-chevron-up" />
      </button>
      <InputSection
        type="text"
        id="school"
        labelText="School"
        placeholder="Enter school / university"
        value={educationItem.school}
        onChange={handleChange}
        data-key="school"
        recommended
      />
      <InputSection
        type="text"
        id="degree"
        labelText="Degree"
        placeholder="Enter degree / field of study"
        value={educationItem.degree}
        onChange={handleChange}
        data-key="degree"
        recommended
      />
      <InputSection
        type="text"
        id="start-date"
        labelText="Start date"
        placeholder="Enter start date"
        value={educationItem.startDate}
        onChange={handleChange}
        data-key="startDate"
        optional
      />
      <InputSection
        type="text"
        id="end-date"
        labelText="End date"
        placeholder="Enter end date"
        value={educationItem.endDate}
        onChange={handleChange}
        data-key="endDate"
        optional
      />
      <InputSection
        type="text"
        id="location"
        labelText="Location"
        placeholder="Enter location"
        value={educationItem.location}
        onChange={handleChange}
        data-key="location"
        optional
      />
      <Buttons
        remove={() => {
          deleteEducationItem(educationItem.id);
        }}
        save={saveEducationItem}
      />
    </form>
  );
}
