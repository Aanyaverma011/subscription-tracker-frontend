export const calculateRemainingDays = (endDate) => {
  const today = new Date();

  const end = new Date(endDate);

  const diff =
    end.getTime() - today.getTime();

  return Math.ceil(
    diff / (1000 * 60 * 60 * 24)
  );
};