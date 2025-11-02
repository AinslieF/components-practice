function PersonCard({ name, age, occupation, gif, funFact }) {
  return (
    <div className="person-card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Occupation: {occupation}</p>

      {/* GIF */}
      {gif && <img src={gif} alt={name} className="person-gif" />}

      {/* Optional fun fact */}
      {funFact && <p className="fun-fact">{funFact}</p>}
    </div>
  );
}

export default PersonCard;
