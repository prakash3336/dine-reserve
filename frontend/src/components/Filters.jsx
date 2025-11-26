function Filters() {
  return (
    <div className="flex space-x-4 p-4">
      <select className="p-2 border rounded-lg">
        <option value="">Cuisine</option>
        <option value="italian">Italian</option>
        <option value="mexican">Mexican</option>
      </select>
      <select className="p-2 border rounded-lg">
        <option value="">Location</option>
        <option value="downtown">Downtown</option>
        <option value="suburbs">Suburbs</option>
      </select>
    </div>
  );
}

export default Filters;