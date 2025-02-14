export function getISO8601DatePlusDays(daysToAdd: number) {
  const now = new Date();
  const millisecondsToAdd = daysToAdd * 24 * 60 * 60 * 1000;

  const futureDate = new Date(now.getTime() + millisecondsToAdd);

  return futureDate.toISOString();
}
