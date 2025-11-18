export default function DisplayFormItems({
  array,
  SectionItem,
  getItemName,
  deleteItem,
  openItem,
}) {
  return (
    <>
      {array.map((item) => (
        <SectionItem
          itemName={getItemName(item)}
          key={item.id}
          deleteItem={deleteItem}
          id={item.id}
          openItem={openItem}
        />
      ))}
    </>
  );
}
