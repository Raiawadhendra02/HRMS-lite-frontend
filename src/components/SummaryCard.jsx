function SummaryCard({ title, value }) {
  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}

const cardStyle = {
  padding: "20px",
  background: "#f1f5f9",
  borderRadius: "10px",
  width: "200px",
  textAlign: "center"
};

export default SummaryCard;
