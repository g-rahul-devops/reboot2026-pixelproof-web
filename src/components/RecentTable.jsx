const data = [
  {
    candidate: "Rahul Gujarathi",
    document: "Aadhaar",
    risk: "12%",
    status: "Verified",
  },
  {
    candidate: "Ramya",
    document: "Degree",
    risk: "68%",
    status: "Review",
  },
  {
    candidate: "Advaitha",
    document: "PAN",
    risk: "95%",
    status: "Tampered",
  },
];

export default function RecentTable() {
  return (
    <div
      style={{
        marginTop: 40,
        background: "white",
        padding: 20,
        borderRadius: 15,
        boxShadow: "0 5px 15px rgba(0,0,0,.08)",
      }}
    >
      <h2>Recent Verifications</h2>

      <table width="100%">
        <thead>
          <tr>
            <th align="left">Candidate</th>
            <th align="left">Document</th>
            <th align="left">Risk</th>
            <th align="left">Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <td>{d.candidate}</td>
              <td>{d.document}</td>
              <td>{d.risk}</td>
              <td>{d.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}