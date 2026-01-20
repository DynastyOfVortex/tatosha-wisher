function getSheetById(id) {
  return SpreadsheetApp.openById(ssID).getSheets().filter(
    function(s) {return s.getSheetId() === id}
  )[0];
}