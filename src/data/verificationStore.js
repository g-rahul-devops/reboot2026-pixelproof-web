let verifications = [];

export function getVerifications() {
  return verifications;
}

export function addVerification(record) {
  verifications.unshift(record);
}

export function getLatestVerification() {
  return verifications[0];
}

export function updateVerificationStatus(id, status) {
  const record = verifications.find((item) => item.id === id);

  if (record) {
    record.status = status;

    if (status === "Verified") {
      record.risk = "Low";
    } else if (status === "Review") {
      record.risk = "Medium";
    } else if (status === "Rejected") {
      record.risk = "High";
    }
  }
}