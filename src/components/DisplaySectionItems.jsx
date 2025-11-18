import '../styles/DisplaySectionItems.css';

export default function DisplaySectionItems({ array, SectionItem, title }) {
  return (
    <>
      <h2 className="section-title">{title}</h2>
      {array.map((info) => (
        <SectionItem info={info} key={info.id} />
      ))}
    </>
  );
}
