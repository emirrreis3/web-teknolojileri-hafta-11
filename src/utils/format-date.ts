export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    if (parts[0].length === 4) {
      // YYYY-MM-DD
      const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      if (!isNaN(dateObj.getTime())) {
        return dateObj.toLocaleDateString("tr-TR", {
          day: "numeric",
          month: "long",
          year: "numeric"
        });
      }
    } else {
      // DD-MM-YYYY
      const dateObj = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
      if (!isNaN(dateObj.getTime())) {
        return dateObj.toLocaleDateString("tr-TR", {
          day: "numeric",
          month: "long",
          year: "numeric"
        });
      }
    }
  }
  return dateStr;
}

// API ("15-10-2026") -> input type="date" ("2026-10-15")
export function apiDateToInput(apiDate: string): string {
  if (!apiDate) return "";
  const parts = apiDate.split("-");
  if (parts.length === 3 && parts[0].length === 2 && parts[2].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return apiDate;
}

// input type="date" ("2026-10-15") -> API ("15-10-2026")
export function inputDateToApi(inputDate: string): string {
  if (!inputDate) return "";
  const parts = inputDate.split("-");
  if (parts.length === 3 && parts[0].length === 4 && parts[2].length === 2) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return inputDate;
}
