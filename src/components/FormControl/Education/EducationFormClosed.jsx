import '../../../styles/EducationForm.css';

export default function EducationFormClosed({ switchForm }) {
  return (
    <div className="education-form">
      <button className="title-form-section" onClick={switchForm}>
        <h2>Education</h2>
        <i className="fa-solid fa-chevron-down" />
      </button>
    </div>
  );
}
