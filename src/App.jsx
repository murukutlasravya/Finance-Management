import { useState } from "react";

export default function App() {
  const [view, setView] = useState("home");

  // Shared styles
  const pageStyle = {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    padding: 20,
    fontSize: "18px",
    backgroundColor: "#e0f7fa", // light gray-blue background
  };

  // 2-column grid container (always 2 per row)
  const cardGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(320px, 1fr))", // always 2
    gap: 60,
    maxWidth: 1200,
    margin: "0 auto",
  };

  // Bigger cards that stretch within their cell
  const card = {
    width: "100%",
    height: 180,
    borderRadius: 12,
    cursor: "pointer",
    textAlign: "center",
    userSelect: "none",
    color: "white",
    fontSize: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const backBtn = {
    padding: "8px 12px",
    border: "none",
    background: "#444",
    color: "white",
    borderRadius: 6,
    cursor: "pointer",
  };

  // Different colors for each card
  const cardColors = {
    mortgages: "#01579b",   // dark blue
    bills: "#004d40",       // dark teal/green
    cards: "#880e4f",       // dark magenta/burgundy
    properties: "#e65100",
  };

  // If not home, show a “page”
  if (view !== "home") {
    return (
      <div style={pageStyle}>
        <button style={backBtn} onClick={() => setView("home")}>← Back</button>
        <h2 style={{ marginTop: 200 }}>
          {view === "mortgages" && "Mortgages"}
          {view === "bills" && "Bills"}
          {view === "cards" && "Credit Cards"}
          {view === "properties" && "Properties Info"}
        </h2>
        <p style={{ marginTop: 8 }}>We’ll build this section next.</p>
      </div>
    );
  }

  // Home with colored cards
  return (
    <div style={pageStyle}>
      <h6 style={{ color: "#004d40" , textAlign: "center", fontSize: "50px", marginBottom: 60}}>Shyam Sravya's Finances</h6>

      <div style={cardGrid}>
        <div
          style={{ ...card, backgroundColor: cardColors.mortgages }}
          onClick={() => setView("mortgages")}
        >
          Mortgages
        </div>

        <div
          style={{ ...card, backgroundColor: cardColors.bills }}
          onClick={() => setView("bills")}
        >
          Bills
        </div>

        <div
          style={{ ...card, backgroundColor: cardColors.cards }}
          onClick={() => setView("cards")}
        >
          Credit Cards
        </div>

        <div
          style={{ ...card, backgroundColor: cardColors.properties }}
          onClick={() => setView("properties")}
        >
          Properties Info
        </div>
      </div>
    </div>
  );
}
