// @ts-nocheck
import React, { useState } from "react";
import './test.css';

/* ---------------- Математические помощники ---------------- */

function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);

    while (b) {
        const t = a % b;
        a = b;
        b = t;
    }

    return a;
}

function simplify(n, d) {
    const g = gcd(n, d) || 1;
    return { n: n / g, d: d / g };
}

/* ---------------- Задания ---------------- */
/* Чтобы поменять примеры, достаточно отредактировать этот массив. */

const QUESTIONS = [
    /* Сложение — с трёхзначными знаменателями */
    { op: "add", a: { n: 11, d: 120 }, b: { n: 13, d: 180 } },
    { op: "add", a: { n: 17, d: 150 }, b: { n: 13, d: 200 } },
    { op: "add", a: { n: 19, d: 140 }, b: { n: 17, d: 210 } },

    /* Сложение — с двузначными знаменателями */
    { op: "add", a: { n: 15, d: 28 }, b: { n: 11, d: 42 } },
    { op: "add", a: { n: 11, d: 20 }, b: { n: 13, d: 30 } },
    { op: "add", a: { n: 21, d: 50 }, b: { n: 17, d: 75 } },

    /* Вычитание — с трёхзначными знаменателями */
    { op: "sub", a: { n: 23, d: 180 }, b: { n: 11, d: 120 } },
    { op: "sub", a: { n: 19, d: 200 }, b: { n: 13, d: 150 } },
    { op: "sub", a: { n: 29, d: 210 }, b: { n: 17, d: 140 } },

    /* Вычитание — с двузначными знаменателями */
    { op: "sub", a: { n: 19, d: 30 }, b: { n: 11, d: 45 } },
    { op: "sub", a: { n: 15, d: 28 }, b: { n: 11, d: 42 } },
    { op: "sub", a: { n: 23, d: 36 }, b: { n: 13, d: 54 } },
];

const OP_LABEL = {
    add: "сложение дробей",
    sub: "вычитание дробей",
    mul: "умножение дробей"
};

const OP_SIGN = {
    add: "+",
    sub: "−",
    mul: "·"
};

/* Правильный ответ в виде сокращённой дроби */
function correctAnswer(q) {
    if (q.op === "add") {
        return simplify(
            q.a.n * q.b.d + q.b.n * q.a.d,
            q.a.d * q.b.d
        );
    }

    if (q.op === "sub") {
        return simplify(
            q.a.n * q.b.d - q.b.n * q.a.d,
            q.a.d * q.b.d
        );
    }

    return simplify(q.a.n * q.b.n, q.a.d * q.b.d);
}

/* Засчитывается любая дробь, равная правильной */
function isCorrect(q, ans) {
    const num = parseInt(ans.num, 10);
    const den = parseInt(ans.den, 10);

    if (Number.isNaN(num) || Number.isNaN(den)) return false;
    if (den <= 0) return false;

    const c = correctAnswer(q);

    return num * c.d === den * c.n;
}

/* Критерии: все баллы = «5», -2 балла = «4», половина и выше = «3» */
function gradeFor(score, total) {
    if (score === total) return 5;
    if (score >= total - 2) return 4;
    if (score >= Math.ceil(total / 2)) return 3;
    return 2;
}

/* ---------------- Визуальная дробь ---------------- */

function Fraction({ n, d }) {
    return (
        <span
            style={{
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                verticalAlign: "middle",
                fontSize: "inherit",
                lineHeight: 1.15,
                margin: "0 5px"
            }}
        >
            <span style={{ padding: "0 6px", fontSize: "inherit" }}>{n}</span>
            <span style={{ display: "block", width: "100%", borderTop: "2px solid #333333" }} />
            <span style={{ padding: "0 6px", fontSize: "inherit" }}>{d}</span>
        </span>
    );
}

/* ---------------- Основной компонент ---------------- */

export default function Test() {
    const [answers, setAnswers] = useState(() =>
        QUESTIONS.map(() => ({ num: "", den: "" }))
    );
    const [current, setCurrent] = useState(0);
    const [finished, setFinished] = useState(false);
    const [result, setResult] = useState(null);

    const total = QUESTIONS.length;
    const q = QUESTIONS[current];
    const ans = answers[current];
    const answeredCount = answers.filter((a) => a.num !== "" && a.den !== "").length;

    const setField = (field, value) => {
        const digits = value.replace(/\D/g, "").slice(0, 5);

        setAnswers((prev) =>
            prev.map((a, i) => (i === current ? { ...a, [field]: digits } : a))
        );
    };

    const goTo = (i) => {
        if (!finished && i >= 0 && i < total) setCurrent(i);
    };

    const clearCurrent = () => {
        setAnswers((prev) =>
            prev.map((a, i) => (i === current ? { num: "", den: "" } : a))
        );
    };

    const finishTest = () => {
        const unanswered = total - answeredCount;

        const msg =
            unanswered > 0
                ? "Отвечено не на все задания (осталось: " + unanswered + "). Завершить работу? После завершения изменить ответы будет невозможно."
                : "Завершить работу? После завершения изменить ответы будет невозможно.";

        if (!window.confirm(msg)) return;

        const checks = QUESTIONS.map((qq, i) => isCorrect(qq, answers[i]));
        const score = checks.filter(Boolean).length;

        setResult({
            checks,
            score,
            mark: gradeFor(score, total)
        });

        setFinished(true);
    };

    const restart = () => {
        setAnswers(QUESTIONS.map(() => ({ num: "", den: "" })));
        setCurrent(0);
        setResult(null);
        setFinished(false);
    };

    const renderUserAnswer = (a) => {
        if (a.num === "" && a.den === "") {
            return <span style={{ color: "#888888" }}>нет ответа</span>;
        }

        return (
            <Fraction
                n={a.num === "" ? "?" : a.num}
                d={a.den === "" ? "?" : a.den}
            />
        );
    };

    /* ---------- Экран результатов ---------- */

    if (finished && result) {
        return (
            <div className="page-wrapper">
                <h1>Проверочная работа по математике. 5 класс</h1>

                <div className="glass-panel">
                    <p style={{ textAlign: "center", fontSize: 26, marginBottom: 8 }}>
                        Работа завершена
                    </p>

                    <p style={{ textAlign: "center", marginBottom: 8 }}>
                        Набрано баллов: <span className="highlight">{result.score}</span> из {total}
                    </p>

                    <p style={{ textAlign: "center", marginBottom: 0 }}>
                        Оценка: <span className="highlight">{result.mark}</span>
                    </p>
                </div>

                <div className="glass-panel">
                    <div className="copy-table-box">
                        <table className="copy-table">
                            <thead>
                                <tr>
                                    <th>№</th>
                                    <th>Задание</th>
                                    <th>Ваш ответ</th>
                                    <th>Правильный ответ</th>
                                    <th>Результат</th>
                                </tr>
                            </thead>
                            <tbody>
                                {QUESTIONS.map((qq, i) => {
                                    const c = correctAnswer(qq);

                                    return (
                                        <tr key={i}>
                                            <td style={{ textAlign: "center" }}>{i + 1}</td>

                                            <td style={{ whiteSpace: "nowrap" }}>
                                                <Fraction n={qq.a.n} d={qq.a.d} />
                                                {" "}{OP_SIGN[qq.op]}{" "}
                                                <Fraction n={qq.b.n} d={qq.b.d} />
                                            </td>

                                            <td style={{ textAlign: "center" }}>
                                                {renderUserAnswer(answers[i])}
                                            </td>

                                            <td style={{ textAlign: "center" }}>
                                                <Fraction n={c.n} d={c.d} />
                                            </td>

                                            <td style={{ textAlign: "center" }}>
                                                {result.checks[i] ? (
                                                    <span style={{ color: "#1c7c1c", fontWeight: "bold" }}>
                                                        верно
                                                    </span>
                                                ) : (
                                                    <span style={{ color: "#cc2200", fontWeight: "bold" }}>
                                                        неверно
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <span className="copy-table-note">
                        Критерии: «5» — {total} баллов, «4» — {total - 2}–{total - 1} баллов,
                        «3» — {Math.ceil(total / 2)}–{total - 3} балла,
                        «2» — 0–{Math.ceil(total / 2) - 1} балла.
                    </span>
                </div>

                <button type="button" className="btn-2007" onClick={restart}>
                    Пройти работу заново
                </button>
            </div>
        );
    }

    /* ---------- Экран прохождения ---------- */

    return (
        <div className="page-wrapper">
            <h1>
                Проверочная работа по математике. 5 класс.
                Сложение, вычитание и умножение дробей с разными знаменателями
            </h1>

            <p>
                В работе {total} заданий: первые четыре — на сложение, следующие четыре — на вычитание,
                последние четыре — на умножение. Переключаться между заданиями можно в любом порядке.
                Дробь в ответе сокращать не обязательно: принимается любой ответ, равный правильному
                (например, 35/90 будет засчитан как 7/18).
            </p>

            <div className="glass-panel">
                <p style={{ marginBottom: 8 }}>
                    <span className="highlight">Задание {current + 1} из {total}</span>
                    <span> — {OP_LABEL[q.op]}</span>
                </p>

                <p style={{ textAlign: "center", fontSize: 28, marginBottom: 8 }}>
                    Вычислите: <Fraction n={q.a.n} d={q.a.d} />
                    {" "}{OP_SIGN[q.op]}{" "}
                    <Fraction n={q.b.n} d={q.b.d} /> = ?
                </p>

                <p style={{ marginBottom: 4 }}>Ваш ответ:</p>

                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div
                        style={{
                            display: "inline-flex",
                            flexDirection: "column",
                            alignItems: "center",
                            width: 170
                        }}
                    >
                        <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            maxLength={5}
                            placeholder="числитель"
                            value={ans.num}
                            onChange={(e) => setField("num", e.target.value)}
                            style={{ margin: 0, textAlign: "center" }}
                        />

                        <div style={{ width: "100%", borderTop: "3px solid #333333", margin: "6px 0" }} />

                        <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            maxLength={5}
                            placeholder="знаменатель"
                            value={ans.den}
                            onChange={(e) => setField("den", e.target.value)}
                            style={{ margin: 0, textAlign: "center" }}
                        />
                    </div>

                    <button type="button" className="btn-2007" onClick={clearCurrent}>
                        Очистить ответ
                    </button>
                </div>
            </div>

            <div className="glass-panel">
                <p style={{ marginBottom: 8 }}>
                    Перейти к заданию (светлая точка на кнопке — ответ уже записан):
                </p>

                {QUESTIONS.map((_, i) => {
                    const isCurrent = i === current;
                    const answered = answers[i].num !== "" && answers[i].den !== "";

                    return (
                        <button
                            key={i}
                            type="button"
                            className="btn-2007"
                            onClick={() => goTo(i)}
                            style={{
                                margin: "4px 6px 4px 0",
                                boxShadow: isCurrent
                                    ? "inset 0 1px 0 rgba(255,255,255,0.6), 0 0 0 3px rgba(10,77,140,0.45)"
                                    : undefined
                            }}
                        >
                            {i + 1}

                            {answered && (
                                <span
                                    style={{
                                        display: "inline-block",
                                        width: 8,
                                        height: 8,
                                        borderRadius: "50%",
                                        background: "#eaffd9",
                                        marginLeft: 6,
                                        verticalAlign: "middle"
                                    }}
                                />
                            )}
                        </button>
                    );
                })}

                <div style={{ marginTop: 10 }}>
                    <button
                        type="button"
                        className="btn-2007"
                        disabled={current === 0}
                        onClick={() => goTo(current - 1)}
                    >
                        Назад
                    </button>{" "}
                    <button
                        type="button"
                        className="btn-2007"
                        disabled={current === total - 1}
                        onClick={() => goTo(current + 1)}
                    >
                        Далее
                    </button>
                </div>
            </div>

            <div
                className="glass-panel"
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
            >
                <span>Отвечено: {answeredCount} из {total}</span>

                <button
                    type="button"
                    className="btn-2007"
                    onClick={finishTest}
                    style={{
                        margin: 0,
                        background:
                            "linear-gradient(to bottom, #ff9d7f 0%, #e05a3a 50%, #c43f1f 51%, #ef7a4a 100%)",
                        border: "1px solid #a8361a"
                    }}
                >
                    Завершить работу
                </button>
            </div>
        </div>
    );
}