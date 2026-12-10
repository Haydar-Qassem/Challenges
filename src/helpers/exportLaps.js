export function exportLapsToCsv(laps) {
  if (!laps.length) return;

  const rows = [["Lap", "Split (ms)", "Total (ms)", "Difference (ms)"]];

  laps.forEach((lap, index) => {
    const previousLap = laps[index - 1];

    const difference = previousLap ? lap.splitMs - previousLap.splitMs : "";

    rows.push([lap.number, lap.splitMs, lap.totalMs, difference]);
  });

  const csvContent = rows
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");

  // BOM helps Excel recognize UTF-8 correctly.
  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `stopwatch-laps-${new Date().toISOString().slice(0, 10)}.csv`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}
