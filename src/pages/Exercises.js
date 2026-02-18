import ExerciseCard from "../components/ExerciseCard";

function Exercises() {
const exercises = [
    { id: 1, name: "Pompes", difficulty: "Facile" },
    { id: 2, name: "Squat", difficulty: "Moyen" },
    { id: 3, name: "Planche", difficulty: "Difficile" }
];

const containerStyle = {
    display: "flex",
    justifyContent: "center",
    marginTop: "30px",
    gap: "20px"
};

return (
    <div>
    <h1 style={{ textAlign: "center", marginTop: "20px" }}>Liste des exercices</h1>

    <div style={containerStyle}>
        {exercises.map(ex => (
        <ExerciseCard
            key={ex.id}
            name={ex.name}
            difficulty={ex.difficulty}
        />
        ))}
    </div>
    </div>
);
}

export default Exercises;
