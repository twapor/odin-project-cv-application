import '../styles/Sidebar.css';

export default function Sidebar({ onGoToPage, page }) {
  return (
    <nav className="sidebar">
      <button
        onClick={() => onGoToPage('content')}
        data-selected={page === 'content'}
      >
        <i className="fa-regular fa-file" />
        Content
      </button>
      <button
        onClick={() => onGoToPage('costumize')}
        data-selected={page === 'costumize'}
      >
        <i className="fa-regular fa-pen-to-square" />
        Customize
      </button>
    </nav>
  );
}
