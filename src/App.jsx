import { useState } from "react";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [operation, setOperation] = useState("");
  const [error, setError] = useState("");

  const calculate = (op) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setError("Please enter valid numbers in both fields.");
      setResult(null);
      setOperation("");
      return;
    }

    setError("");
    setOperation(op);

    switch (op) {
      case "+": setResult(a + b); break;
      case "−": setResult(a - b); break;
      case "×": setResult(a * b); break;
      case "÷":
        if (b === 0) {
          setError("Division by zero is not allowed.");
          setResult(null);
        } else {
          setResult(a / b);
        }
        break;
    }
  };

  const opLabel = { "+": "Addition", "−": "Subtraction", "×": "Multiplication", "÷": "Division" };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <span style={styles.icon}>⌗</span>
          <h1 style={styles.title}>Calculator</h1>
          <p style={styles.subtitle}>React Assignment 1</p>
        </div>

        <div style={styles.inputRow}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Number A</label>
            <input
              type="number"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
              placeholder="0"
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Number B</label>
            <input
              type="number"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
              placeholder="0"
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.btnGrid}>
          {["+", "−", "×", "÷"].map((op) => (
            <button
              key={op}
              onClick={() => calculate(op)}
              style={{
                ...styles.btn,
                ...(operation === op ? styles.btnActive : {}),
              }}
            >
              <span style={styles.btnOp}>{op}</span>
              <span style={styles.btnName}>{opLabel[op]}</span>
            </button>
          ))}
        </div>

        <div style={styles.outputBox}>
          {error ? (
            <p style={styles.errorText}>{error}</p>
          ) : result !== null ? (
            <>
              <p style={styles.outputLabel}>{num1} {operation} {num2} =</p>
              <p style={styles.outputResult}>
                {Number.isInteger(result) ? result : result.toFixed(6)}
              </p>
            </>
          ) : (
            <p style={styles.outputPlaceholder}>Result will appear here</p>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    padding: "24px",
  },
  card: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "20px",
    padding: "40px 36px",
    width: "100%",
    maxWidth: "480px",
    backdropFilter: "blur(20px)",
    boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
  },
  header: { textAlign: "center", marginBottom: "32px" },
  icon: { fontSize: "32px", display: "block", marginBottom: "8px" },
  title: { margin: 0, fontSize: "28px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.5px" },
  subtitle: { margin: "6px 0 0", fontSize: "13px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.5px", textTransform: "uppercase" },
  inputRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.6px" },
  input: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "10px", padding: "12px 16px", fontSize: "18px", fontWeight: 600, color: "#ffffff", outline: "none", width: "100%", boxSizing: "border-box" },
  btnGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "24px" },
  btn: { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "14px 12px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" },
  btnActive: { background: "rgba(99,102,241,0.3)", border: "1px solid rgba(99,102,241,0.6)", boxShadow: "0 0 16px rgba(99,102,241,0.25)" },
  btnOp: { fontSize: "22px", fontWeight: 700, color: "#a78bfa", lineHeight: 1 },
  btnName: { fontSize: "11px", color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.5px" },
  outputBox: { background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "24px", textAlign: "center", minHeight: "90px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" },
  outputLabel: { margin: "0 0 6px", fontSize: "14px", color: "rgba(255,255,255,0.4)" },
  outputResult: { margin: 0, fontSize: "36px", fontWeight: 700, color: "#a78bfa", letterSpacing: "-1px" },
  outputPlaceholder: { margin: 0, fontSize: "15px", color: "rgba(255,255,255,0.2)", fontStyle: "italic" },
  errorText: { margin: 0, fontSize: "14px", color: "#f87171" },
};

export default App;