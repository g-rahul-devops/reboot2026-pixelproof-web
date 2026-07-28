import { getVerifications } from "./verificationStore";

export function getStats() {
  const records = getVerifications();

  const uploaded = records.length;

  const verified = records.filter(
    (r) => r.status === "Verified"
  ).length;

  const fraud = records.filter(
    (r) => r.status === "Rejected"
  ).length;

  const avgConfidence =
    records.length === 0
      ? "0%"
      : (
          records.reduce(
            (sum, r) =>
              sum + parseFloat(r.confidence),
            0
          ) / records.length
        ).toFixed(1) + "%";

  return [
    {
      title: "Documents Uploaded",
      value: uploaded,
      color: "#2563eb",
    },
    {
      title: "Documents Verified",
      value: verified,
      color: "#16a34a",
    },
    {
      title: "Fraud Detected",
      value: fraud,
      color: "#dc2626",
    },
    {
      title: "AI Accuracy",
      value: avgConfidence,
      color: "#7c3aed",
    },
  ];
}