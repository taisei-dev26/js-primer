// 同期処理：コードを順番に処理していき、ひとつの処理が終わるまで次の処理を実施しない
function taskA() {
  console.log('taskAを実行' + Date.now());
}

function taskB() {
  console.log("taskBを実行" + Date.now());
}

// 指定した `timeout` ミリ秒経過するまで同期的にブロックする関数
function blockTime(timeout) {
  const startTime = Date.now();
  // `timeout` ミリ秒経過するまで無限ループする
  while (true) {
    // 関数実行から経過した時間（ミリ秒）
    const diffTime = Date.now() - startTime;
    if (diffTime >= timeout) {
      return; // 指定時間経過で関数の実行を終了
    }
  }
}

taskA()
blockTime(5000)
taskB()