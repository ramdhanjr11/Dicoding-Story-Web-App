function formatDateDMYIntl(dateInput) {
  const date = new Date(dateInput);

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
    .format(date)
    .replace(/\//g, " - ");
}

export { formatDateDMYIntl };
