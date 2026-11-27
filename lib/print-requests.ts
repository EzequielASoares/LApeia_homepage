export type LocalPrintRequest = {
  id: string;
  status: "Recebida (prévia)";
  submittedAt: string;
};

const STORAGE_PREFIX = "lapeia-print-request:";

export function createLocalPrintRequest(): LocalPrintRequest {
  const request: LocalPrintRequest = {
    id: `3D-${window.crypto.randomUUID().toUpperCase()}`,
    status: "Recebida (prévia)",
    submittedAt: new Date().toISOString(),
  };

  window.localStorage.setItem(
    `${STORAGE_PREFIX}${request.id}`,
    JSON.stringify(request),
  );
  return request;
}

export function findLocalPrintRequest(id: string): LocalPrintRequest | null {
  const normalizedId = id.trim().toUpperCase();
  const storedRequest = window.localStorage.getItem(
    `${STORAGE_PREFIX}${normalizedId}`,
  );

  if (!storedRequest) {
    return null;
  }

  const request: unknown = JSON.parse(storedRequest);
  if (
    typeof request !== "object"
    || request === null
    || !("id" in request)
    || !("status" in request)
    || !("submittedAt" in request)
    || typeof request.id !== "string"
    || request.id.toUpperCase() !== normalizedId
    || request.status !== "Recebida (prévia)"
    || typeof request.submittedAt !== "string"
    || Number.isNaN(Date.parse(request.submittedAt))
  ) {
    throw new Error("Os dados locais desta solicitação estão inválidos.");
  }

  return {
    id: request.id,
    status: "Recebida (prévia)",
    submittedAt: request.submittedAt,
  };
}
