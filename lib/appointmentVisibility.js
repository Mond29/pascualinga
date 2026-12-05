const parseTimestamp = (value) => {
  if (value === null || value === undefined || value === '') return NaN;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : NaN;
};

export const filterAppointmentsSinceAccountCreation = (rows, accountCreatedAt) => {
  const accountCreatedAtMs = parseTimestamp(accountCreatedAt);
  if (!Number.isFinite(accountCreatedAtMs) || !Array.isArray(rows)) return [];

  return rows.filter((row) => {
    const createdAt =
      row?.created_at ??
      row?.createdAt ??
      row?.raw?.created_at ??
      row?.raw?.createdAt;
    const createdAtMs = parseTimestamp(createdAt);
    return Number.isFinite(createdAtMs) && createdAtMs >= accountCreatedAtMs;
  });
};
