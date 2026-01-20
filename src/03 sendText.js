function sendText(chat_id, text, keyBoard) {
  let data = {
    method: "post",
    payload: {
      method: "sendMessage",
      chat_id: String(chat_id),
      text: text,
      parse_mode: "HTML",
      reply_markup: JSON.stringify(keyBoard),
      disable_web_page_preview: true
    },
    muteHttpExceptions: true
  };
  return JSON.parse(UrlFetchApp.fetch('https://api.telegram.org/bot' + Token + '/', data));
}