import '../styles/Buttons.css';

export default function Buttons({ save, remove }) {
  return (
    <div className="buttons">
      <button className="delete" onClick={remove} type="button">
        <i className="fa-regular fa-trash-can" />
        Delete
      </button>
      <div className="main-buttons">
        <button className="save" onClick={save} type="button">
          Save
        </button>
      </div>
    </div>
  );
}
