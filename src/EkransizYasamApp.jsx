import React, { useState } from "react";
import "./styles.css"; // Ayrı CSS dosyası

export default function App() {
    const [route, setRoute] = useState("info");
    const [answers, setAnswers] = useState(Array(10).fill(0));

    const questions = [
        "Kısa bir süre için başlayıp, ekran başında saatlerce vakit harcar mıyım?",
        "Geç saatlere kadar ekran kullandığım için uyku düzenim bozulur mu?",
        "Yemek, ders veya sohbet sırasında gözüm hep telefonda mıdır?",
        "Ekran süresi günlük sorumluluklarımı aksatır mı?",
        "Telefon yanımda olmayınca huzursuz hisseder miyim?",
        "Yüz yüze iletişimde zorlanıp internette daha rahat hisseder miyim?",
        "Boş zamanlarımı sosyal medya/oyunlara yüz yüze aktivitelere tercih eder miyim?",
        "Ekran süresini azaltma girişimlerim başarısız olur mu?",
        "Ekranı bırakmam istendiğinde sinirlenir miyim?",
        "Telefonumu her yarım saatte bir kontrol etme ihtiyacı duyar mıyım?",
    ];

    function setAnswer(i, val) {
        const copy = [...answers];
        copy[i] = val;
        setAnswers(copy);
    }

    const total = answers.reduce((a, b) => a + b, 0);

    function getResult(score) {
        if (score < 10) return null;
        if (score <= 25)
            return {
                level: "Düşük Risk",
                text:
                    "Tebrikler! Teknoloji kullanımınız dengeli. Bu bilinci korumaya devam edin.",
            };
        if (score <= 35)
            return {
                level: "Orta Risk",
                text:
                    "Dikkat! Ekran sürenizi gözden geçirmeniz gerekebilir. Ekransız etkinliklere yönelmek fayda sağlar.",
            };
        return {
            level: "Yüksek Risk",
            text:
                "Acil durum sinyali! Ekran bağımlılığı belirtileri güçlü. Ekran kullanımını azaltacak adımlar atmanız önerilir.",
        };
    }

    const result = getResult(total);

    return (
        <div className="container">
            <header className="header">
                <h1>Ekransız Yaşam</h1>
                <p>Kapat Ekranı, Aç Hayatı!</p>
                <nav>
                    <button onClick={() => setRoute("info")}>Bilgi</button>
                    <button onClick={() => setRoute("survey")}>Anket</button>
                    <button onClick={() => setRoute("result")}>Sonuç</button>
                </nav>
            </header>

            {route === "info" && (
                <section className="card">
                    <h2>Ekran Bağımlılığı Nedir?</h2>
                    <p>
                        Aşırı ekran kullanımı kişinin sosyal, akademik ve fiziksel
                        yaşamını olumsuz etkilediğinde ekran bağımlılığı olarak
                        tanımlanır.
                    </p>
                    <ul>
                        <li>Sosyal izolasyon</li>
                        <li>Uyku bozuklukları</li>
                        <li>Ders veya iş başarısında düşüş</li>
                        <li>Fiziksel sağlık sorunları</li>
                    </ul>
                    <button onClick={() => setRoute("survey")} className="primary-btn">
                        Anketi Başlat
                    </button>
                </section>
            )}

            {route === "survey" && (
                <section className="card">
                    <h2>Ekran Bağımlılığı Anketi</h2>
                    <ol>
                        {questions.map((q, i) => (
                            <li key={i} className="question">
                                <p>{i + 1}. {q}</p>
                                <div className="choices">
                                    {[1, 2, 3, 4, 5].map((v) => (
                                        <label key={v}>
                                            <input
                                                type="radio"
                                                name={`q${i}`}
                                                checked={answers[i] === v}
                                                onChange={() => setAnswer(i, v)}
                                            />
                                            {v}
                                        </label>
                                    ))}
                                </div>
                            </li>
                        ))}
                    </ol>
                    <button
                        onClick={() => setRoute("result")}
                        className="primary-btn"
                    >
                        Sonuçları Göster
                    </button>
                </section>
            )}

            {route === "result" && (
                <section className="card">
                    <h2>Anket Sonucu</h2>
                    <p>Toplam Puan: {total}</p>
                    {result ? (
                        <div className="result-box">
                            <h3>{result.level}</h3>
                            <p>{result.text}</p>
                        </div>
                    ) : (
                        <p>Tüm soruları işaretleyin.</p>
                    )}

                    <a
                        href="https://docs.google.com/forms/d/e/1FAIpQLSeITgq0OGRdZ07ZrsGl-ZQn0rOpvyzWH76p8ERiOpd499mj8w/viewform?usp=dialog"
                        className="secondary-btn"
                        target="_blank"
                    >
                        Ekransız Etkinliklere Git
                    </a>

                </section>
            )}
        </div>
    );
}
