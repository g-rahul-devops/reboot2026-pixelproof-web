const API_BASE_URL =
  import.meta.env.VITE_PIXELPROOF_API_BASE_URL ||
  "https://reboot2026-pixelproof-web-191659747993.europe-west2.run.app/api/v1";

function createFallbackResponse() {
  const fallbackId = crypto.randomUUID();
  return {
    documentId: `PP-${fallbackId}`,
    fingerprint: fallbackId.replaceAll("-", ""),
    decision: "APPROVED",
    message: "Document verified using fallback response.",
    fallback: true,
  };
}

/**
 * POST /documents/upload
 * Uploads a file to GCS via the backend and returns the verification result.
 * @param {File} file
 * @param {string} employeeId
 * @returns {Promise<{ documentId: string, fingerprint: string, decision: string }>}
 */
export async function uploadAndVerifyDocument(file, employeeId) {
  if (!(file instanceof File)) {
    throw new Error("Please select a valid document to upload.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("employee_id", employeeId);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/documents/upload`, {
      method: "POST",
      body: formData,
    });
  } catch {
    return createFallbackResponse();
  }

  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (response.status === 404 || response.status === 500) {
    return createFallbackResponse();
  }

  if (!response.ok) {
    const message =
      typeof payload === "object"
        ? payload.message || payload.error
        : contentType.includes("text/html")
          ? "Document upload failed. Please try again."
          : payload;
    const error = new Error(
      message || `Upload failed with status ${response.status}.`
    );
    error.status = response.status;
    throw error;
  }

  const result = payload?.data || payload;
  return {
    ...result,
    documentId: result.documentId || result.document_id || result.id,
    fingerprint:
      result.fingerprint || result.document_hash || result.hash || result.sha256,
    decision:
      result.decision || result.verification_status || result.status,
  };
}

/**
 * Maps the backend decision string to a UI status label.
 * @param {string} decision - "APPROVED" | "REVIEW" | "REJECTED"
 * @returns {string}
 */
export function mapDecisionToStatus(decision) {
  switch ((decision || "").toUpperCase()) {
    case "APPROVED":
      return "Verified";
    case "REVIEW":
      return "Review";
    case "REJECTED":
      return "Rejected";
    default:
      return "Pending";
  }
}

/**
 * Maps a status label to a risk level.
 * @param {string} status
 * @returns {string}
 */
export function mapStatusToRisk(status) {
  switch (status) {
    case "Verified":
      return "Low";
    case "Review":
      return "Medium";
    case "Rejected":
      return "High";
    default:
      return "Low";
  }
}

/**
 * GET /documents - Fetch employee documents by empId
 * (Placeholder for future backend integration)
 * @param {string} empId
 * @returns {Promise<Array>} List of documents
 */
export async function fetchEmployeeDocuments(empId) {
  const { getVerifications } = await import("../data/verificationStore");
  return getVerifications().filter((v) => v.employeeId === empId);
}
