let count = 300;
const counterElement = document.getElementById("counter");
counterElement.textContent = count;

/* キーボード操作 */
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
        countDown();
    } else if (e.key === "ArrowUp") {
        countUp();
    }
});

/* スマホ用：画面タップでカウントダウン */
document.addEventListener("touchstart", () => {
    countDown();
});

/* カウントダウン */
function countDown() {
    if (count > 0) {
        count--;
        updateCounter();
    }
}

/* カウントアップ */
function countUp() {
    if (count < 300) {
        count++;
        updateCounter();
    }
}

/* カウンター更新 + エフェクト判定 */
function updateCounter() {
    counterElement.textContent = count;
    counterElement.classList.add("flash");

    setTimeout(() => {
        counterElement.classList.remove("flash");
    }, 300);

    checkSpecialEffects();
}

/* 300 と 0 の時に派手な演出 */
function checkSpecialEffects() {
    if (count === 300) {
        showEffect("max");
    } else if (count === 0) {
        showEffect("zero");
    }
}

function showEffect(type) {
    const effect = document.createElement("div");
    effect.classList.add("effect");

    if (type === "max") {
        effect.textContent = "MAX‼";
        effect.classList.add("effect-max");
    } else if (type === "zero") {
        effect.textContent = "ZERO‼";
        effect.classList.add("effect-zero");
    }

    document.body.appendChild(effect);

    setTimeout(() => {
        effect.remove();
    }, 1000);
}
