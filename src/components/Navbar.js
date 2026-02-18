function Navbar({ setPage }) {
return (
    <nav style={styles.nav}>
    <button style={styles.btn} onClick={() => setPage("home")}>Accueil</button>
    <button style={styles.btn} onClick={() => setPage("exercises")}>Exercices</button>
    <button style={styles.btn} onClick={() => setPage("bmi")}>IMC</button>
    <button style={styles.btn} onClick={() => setPage("planner")}>Programme</button>
    </nav>
);
}

const styles = {
nav: {
    display: "flex",
    gap: "10px",
    padding: "20px",
    backgroundColor: "#eee",
    justifyContent: "center"
},
btn: {
    padding: "10px 20px",
    border: "none",
    background: "#333",
    color: "white",
    cursor: "pointer",
    borderRadius: "5px"
}
};

export default Navbar;
