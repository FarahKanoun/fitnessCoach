function ExerciseCard({ name, difficulty }) {
  const cardStyle = {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "8px",
    width: "200px",
    textAlign: "center",
    margin: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  };

  return (
    <div style={cardStyle}>
      <h3>{name}</h3>
      <p>Difficulté : {difficulty}</p>
    </div>
  );
}

export default ExerciseCard;
