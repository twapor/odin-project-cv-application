import '../../styles/ResumeItem.css';

export default function ResumeItem({ itemName, id, deleteItem, openItem }) {
  return (
    <div className="resume-item">
      <button className="editor-btn" onClick={() => openItem(id)}>
        <i className="fa-regular fa-pen-to-square" />
        <h3>{itemName}</h3>
      </button>
      <button className="delete-item" onClick={() => deleteItem(id)}>
        <i className="fa-regular fa-trash-can" />
      </button>
    </div>
  );
}
