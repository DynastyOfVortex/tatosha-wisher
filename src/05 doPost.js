function doPost(e) {
  let contents = JSON.parse(e.postData.contents);   // запрос контента из сообщения пользователя

  try {
    let chat_id = contents.message.chat.id;                                                   // запрос айди чата
    let text = contents.message.text;                                                         // запрос полученного сообщения
    let timestamp = parseInt(contents.message.date);                                          // запрос даты в формате timestamp
    let date = new Date(timestamp * 1000);                                                    // перевод из формата timestamp в дату
    getSheetById(DebugSheetId).getRange(1, 1).setValue(JSON.stringify(contents, null, 5));    // добавление текста в Debug лист
    getSheetById(MessagesSheetId).appendRow([date, chat_id, text]);                           // добавление сообщений в лист Messages

    if ((/^\//.exec(text))) {
      let answer = answerCommand(text);
      if (answer) {
        sendText(chat_id, `${answer[0][0]}: ${answer[0][1]}`);
      }
      else {
        sendText(chat_id, `Команды ${text} не существует!`);
      }
    }


  } catch (err) {
    Logger = BetterLog.useSpreadsheet(ssID);
    err = (typeof err === 'string') ? new error(err) : err;
    Logger.log('%s: %s (line %s, file "%s"). Stack: %s . While processing %s.', err.name || '',
      err.massage || '', err.lineNumber || '', err.fileName || '', err.stack || '', '');
  }
}
