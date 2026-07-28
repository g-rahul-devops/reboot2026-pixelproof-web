const data = [
  {
    employeeId: "EMP001",
    employee: "Rahul Gujarathi",
    document: "Aadhaar.pdf",
    risk: "Low",
    status: "Verified",
    date: "24 Jul 2026",
  },
  {
    employeeId: "EMP002",
    employee: "Ramya",
    document: "Degree.pdf",
    risk: "Medium",
    status: "Review",
    date: "24 Jul 2026",
  },
  {
    employeeId: "EMP003",
    employee: "Advaitha",
    document: "PAN.pdf",
    risk: "High",
    status: "Rejected",
    date: "24 Jul 2026",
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
      <h2>THIS IS MY RECENT TABLE</h2>
      <table width="100%">
        <thead>
          <tr>
            <th align="left">Employee ID</th>
            <th align="left">Employee</th>
            <th align="left">Document</th>
            <th align="left">Risk</th>
            <th align="left">Status</th>
            <th align="left">Date</th>
          </tr>
        </thead>

        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <td>{d.employeeId}</td>
              <td>{d.employee}</td>
              <td>{d.document}</td>
              <td>{d.risk}</td>
              <td>{d.status}</td>
              <td>{d.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}