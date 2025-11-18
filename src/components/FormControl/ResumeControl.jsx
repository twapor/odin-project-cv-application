import '../../styles/ResumeControl.css';

export default function ResumeControl({ onClear, onTemplateLoad }) {
  return (
    <div className="resume-control">
      <button onClick={onClear} className="clear-resume">
        <i className="fa-regular fa-trash-can" />
        Clear Resume
      </button>
      <button onClick={onTemplateLoad} className="load-example">
        <i className="fa-solid fa-upload" />
        Load Template
      </button>
    </div>
  );
}
