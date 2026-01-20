function test() {
  text = "/pay 228,5 Долг за квартиру"
  console.log(text, typeof text);
  let splitData = text.split(" ");
  splitData.splice(0, 1)
  console.log(splitData);

  let summ = splitData[0]
  console.log(summ, typeof summ)
  summ = +summ;
  console.log(summ, typeof summ)


  // if ((/^\/pay/.exec(text))) {
  //   let splitData = text.split(" ");
  //   splitData.splice(0, 1)
  //   let summ = splitData[0];
  //   let arr2 = splitData.slice(1)
  //   let comment = arr2.join(" ");
  //   let arr = [null, null, null, 'Оплата долга', null, summ, comment, null];
  //   console.log(arr)
  // }
}
