// 同期処理：コードを順番に処理していき、ひとつの処理が終わるまで次の処理を実施しない

// function taskA() {
//   console.log('taskAを実行' + Date.now());
// }

// function taskB() {
//   console.log("taskBを実行" + Date.now());
// }

// // 指定した `timeout` ミリ秒経過するまで同期的にブロックする関数
// function blockTime(timeout) {
//   const startTime = Date.now();
//   // `timeout` ミリ秒経過するまで無限ループする
//   while (true) {
//     // 関数実行から経過した時間（ミリ秒）
//     const diffTime = Date.now() - startTime;
//     if (diffTime >= timeout) {
//       return; // 指定時間経過で関数の実行を終了
//     }
//   }
// }

// taskA()
// blockTime(5000)
// taskB()

// 非同期処理：コードを順番に処理していきますが、ひとつの非同期処理が終わるのを待たずに次の処理を評価

// function taskA() {
//   console.log('taskAを実行' + Date.now())
// }

// function taskB() {
//   console.log("taskBを実行" + Date.now());
// }

// function taskAsync() {
//   console.log('非同期のタスクを実行')
// }

// taskA()

// // コールバック関数を1000ミリ秒後に呼び出すように登録
// setTimeout(() => {
//   taskAsync()
// }, 1000)

// taskB()

// 非同期処理はメインスレッドで実行される

// function taskA() {
//   console.log("タスクAを実行 at " + Date.now());
// }
// function taskB() {
//   console.log("タスクBを実行 at " + Date.now());
// }
// function taskAsync() {
//   console.log("非同期のタスクを実行 at " + Date.now());
// }
// // 指定した`timeout`ミリ秒経過するまで同期的にブロックする関数
// function blockTime(timeout) {
//   const startTime = Date.now();
//   while (true) {
//     const diffTime = Date.now() - startTime;
//     if (diffTime >= timeout) {
//       return; // 指定時間経過したら関数の実行を終了
//     }
//   }
// }

// const startTime = Date.now();
// taskA();
// // 10ミリ秒後にコールバック関数を呼び出すようにタイマーに登録する
// setTimeout(() => {
//   const endTime = Date.now();
//   taskAsync();
//   console.log(
//     `非同期処理のコールバックが呼ばれるまで${
//       endTime - startTime
//     }ミリ秒かかりました`
//   );
// }, 10);
// blockTime(1000); // 1秒間処理をブロックする
// taskB();