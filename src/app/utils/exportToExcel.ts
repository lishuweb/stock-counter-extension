import * as XLSX from "xlsx";

export function generateExcelData(data: any[]) {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Products");

  // Generate binary array for browser
  return XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });
}

export function downloadExcelFile(data: any[]) {
  if (!data || data.length === 0) return;

  const excelData = generateExcelData(data);

  const blob = new Blob([excelData], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "products.xlsx";

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
