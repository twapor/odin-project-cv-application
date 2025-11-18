import '../../../styles/ExperienceForm.css';

export default function EducationFormClosed({ switchForm }) {
  return (
    <div className="experience-form">
      <button className="title-form-section" onClick={switchForm}>
        <h2>Experience</h2>
        <i className="fa-solid fa-chevron-down" />
      </button>
    </div>
  );
}
