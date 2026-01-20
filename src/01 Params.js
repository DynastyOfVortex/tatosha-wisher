const Token = "8262302029:AAFAahDiNcQL5XjRk_ql_DPyYdn_YJElJ60";
const WebAppUrl = "https://script.google.com/macros/s/AKfycbyvYgOxDvmw5ikAuD1iXoi6eQ0c_ZwK2Q0DiS90RDCyfGiCSOh4OdXw0WYcdNhwCp2J/exec";
const ssID = "1-bvQ1ZMYSS9VHCZzPx1pu67bYT8AzjfGBSkIvZ_jOzE";
const MainSheetId = 0;
const CommandsSheetId = 1897080903;
const MessagesSheetId = 583583421;
const LogsSheetId = 106738232;
const DebugSheetId = 1520452034;

function start() {
  let url = `https://api.telegram.org/bot${Token}/setWebhook?url=${WebAppUrl}`;
  console.log(url);
  let response = UrlFetchApp.fetch(url);
  console.log(response.getContentText());
};