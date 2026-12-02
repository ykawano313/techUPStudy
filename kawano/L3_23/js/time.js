// 表示場所の取得
const timer = document.getElementById("time");
// 見出しの取得
const message = document.getElementById("title");
// 終了日時の設定
const goalTime = new Date(2027, 0, 1, 0, 0, 0);
// 1秒ごとに繰り返す
const timerId = setInterval(() => {
    // 現時刻の取得
    const nowTime = new Date();

    // 終了日時との差分
    const diff = goalTime - nowTime;
    // ミリ秒→秒に変換
    const totalSeconds = Math.floor(diff / 1000);

    //差分が0になったら処理を止める
    if (diff <= 0) {
        clearInterval(timerId);
        message.textContent = "㊗️🎍㊗️";
        timer.textContent = "あけましておめでとう！";
        return;
    }

    // 終了日時までの日数を算出
    const days = Math.floor(totalSeconds / (60 * 60 * 24));

    // 終了日時までの時間を算出
    const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    // 時間を2桁に揃える
    const hoursText = String(hours).padStart(2, "0");

    // 終了日時までの分数を算出
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    // 分数を2桁に揃える
    const minutesText = String(minutes).padStart(2, "0");

    // 終了日時までの秒数を算出
    const seconds = totalSeconds % 60;
    // 秒数を2桁に揃える
    const secondsText = String(seconds).padStart(2, "0");

    // 画面に表示
    timer.textContent = `${days}日 ${hoursText}時間 ${minutesText}分 ${secondsText}秒`;
}, 1000);