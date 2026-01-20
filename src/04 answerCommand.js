function answerCommand(command) {
  let sheetCommands = getSheetById(CommandsSheetId);
  let lastRow = sheetCommands.getLastRow();
  if (lastRow > 1) {                                                                        // если в листе команд больше 1 команды
    let commandsArray = sheetCommands.getRange(2, 3, lastRow - 1).getValues().flat();
    let commandRow = commandsArray.indexOf(command) + 2;                                    // нахождение первого вхождения команды в таблице
    if (commandRow > 1) {                                                                   // если команда найдена, то ...
      let answer = sheetCommands.getRange(commandRow, 1, 1, 2).getValues();
      return answer;
    }
    else {
      return false;
    }
  }
  else {
    return false;
  }
}
