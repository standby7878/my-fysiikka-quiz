import { useState, useCallback } from "react";

const allQuestions = [
  // FY6 - Sähkö
  {
    id: 1, topic: "FY6", category: "Ohmin laki",
    question: "Vastuksen läpi kulkee 3,0 A virta, kun jännite on 12 V. Mikä on resistanssi?",
    options: ["4,0 Ω", "36 Ω", "0,25 Ω", "15 Ω"],
    correct: 0,
    explanation: "Ohmin laki: R = U/I = 12 V / 3,0 A = 4,0 Ω"
  },
  {
    id: 2, topic: "FY6", category: "Ohmin laki",
    question: "Mikä on Ohmin lain oikea matemaattinen muoto?",
    options: ["U = R · I", "U = I / R", "R = U · I", "I = U · R"],
    correct: 0,
    explanation: "Ohmin laki: U = R · I, missä U on jännite, R resistanssi ja I virta."
  },
  {
    id: 3, topic: "FY6", category: "Sarjakytkentä",
    question: "Kaksi vastusta R₁ = 10 Ω ja R₂ = 20 Ω kytketään sarjaan. Mikä on kokonaisresistanssi?",
    options: ["6,7 Ω", "30 Ω", "200 Ω", "15 Ω"],
    correct: 1,
    explanation: "Sarjakytkennässä R = R₁ + R₂ = 10 Ω + 20 Ω = 30 Ω"
  },
  {
    id: 4, topic: "FY6", category: "Rinnankytkentä",
    question: "Kaksi vastusta R₁ = 10 Ω ja R₂ = 10 Ω kytketään rinnan. Mikä on kokonaisresistanssi?",
    options: ["20 Ω", "10 Ω", "5,0 Ω", "0,20 Ω"],
    correct: 2,
    explanation: "Rinnankytkennässä 1/R = 1/R₁ + 1/R₂ = 1/10 + 1/10 = 2/10 → R = 5,0 Ω"
  },
  {
    id: 5, topic: "FY6", category: "Sähköteho",
    question: "Sähkölaitteen teho on 2300 W ja jännite 230 V. Mikä on virta?",
    options: ["0,10 A", "10 A", "100 A", "529 000 A"],
    correct: 1,
    explanation: "P = U · I → I = P/U = 2300 W / 230 V = 10 A"
  },
  {
    id: 6, topic: "FY6", category: "Sähköteho",
    question: "Joulen lain mukaan vastuksessa syntyvä lämpöenergia riippuu:",
    options: [
      "Virrasta, resistanssista ja ajasta (Q = I²Rt)",
      "Vain jännitteestä",
      "Vain virrasta ja ajasta",
      "Resistanssista ja jännitteestä"
    ],
    correct: 0,
    explanation: "Joulen laki: Q = I²Rt. Lämpöenergia riippuu virran neliöstä, resistanssista ja ajasta."
  },
  {
    id: 7, topic: "FY6", category: "Coulombin laki",
    question: "Miten sähköinen voima muuttuu, kun kahden pistevarauksen etäisyys kaksinkertaistuu?",
    options: [
      "Voima puolittuu",
      "Voima pienenee neljäsosaan",
      "Voima kaksinkertaistuu",
      "Voima pysyy samana"
    ],
    correct: 1,
    explanation: "Coulombin laki: F = kq₁q₂/r². Kun r → 2r, niin F → F/4. Voima pienenee neljäsosaan."
  },
  {
    id: 8, topic: "FY6", category: "Sähkökenttä",
    question: "Levykondensaattorin levyjen välinen jännite on 200 V ja etäisyys 4,0 mm. Mikä on sähkökentän voimakkuus?",
    options: ["50 V/m", "800 V/m", "50 000 V/m", "0,02 V/m"],
    correct: 2,
    explanation: "E = U/d = 200 V / 0,004 m = 50 000 V/m"
  },
  {
    id: 9, topic: "FY6", category: "Kondensaattori",
    question: "Kondensaattorin kapasitanssi on 100 µF ja jännite 10 V. Mikä on varastoitunut energia?",
    options: ["0,005 J", "0,001 J", "1,0 J", "0,5 J"],
    correct: 0,
    explanation: "W = ½CU² = ½ · 100×10⁻⁶ F · (10 V)² = 0,005 J"
  },
  {
    id: 10, topic: "FY6", category: "Kirchhoffin lait",
    question: "Kirchhoffin 1. lain (solmupistesääntö) mukaan:",
    options: [
      "Solmupisteeseen tulevien virtojen summa = lähtevien virtojen summa",
      "Suljetun silmukan jännitteiden summa = 0",
      "Virta kulkee aina pienimmän resistanssin kautta",
      "Jännite jakautuu tasan kaikkien vastusten kesken"
    ],
    correct: 0,
    explanation: "Kirchhoffin 1. laki (solmupistesääntö): Solmupisteeseen tulevien ja siitä lähtevien virtojen summa on nolla."
  },
  {
    id: 11, topic: "FY6", category: "Kirchhoffin lait",
    question: "Kirchhoffin 2. lain (silmukkasääntö) mukaan:",
    options: [
      "Virtojen summa solmupisteessä on nolla",
      "Suljetun silmukan jännitteiden summa on nolla",
      "Teho jakautuu tasan vastusten kesken",
      "Resistanssi on vakio kaikissa piireissä"
    ],
    correct: 1,
    explanation: "Kirchhoffin 2. laki: Suljetun silmukan kaikkien jännitteiden algebralinen summa on nolla."
  },
  {
    id: 12, topic: "FY6", category: "Puolijohteet",
    question: "Mikä seuraavista kuvaa parhaiten puolijohdetta?",
    options: [
      "Johtaa sähköä aina hyvin",
      "Ei johda sähköä koskaan",
      "Johtavuus riippuu lämpötilasta ja epäpuhtauksista",
      "Johtaa vain vaihtovirtaa"
    ],
    correct: 2,
    explanation: "Puolijohteen johtavuus riippuu voimakkaasti lämpötilasta ja siihen lisätyistä epäpuhtauksista (seostus)."
  },
  {
    id: 13, topic: "FY6", category: "Diodi",
    question: "Miten diodi toimii virtapiirissä?",
    options: [
      "Päästää virran kulkemaan molempiin suuntiin",
      "Päästää virran vain yhteen suuntaan",
      "Estää virran kokonaan",
      "Kaksinkertaistaa virran"
    ],
    correct: 1,
    explanation: "Diodi päästää virran kulkemaan vain yhteen suuntaan (myötäsuuntaan) ja estää sen vastasuunnassa."
  },
  {
    id: 14, topic: "FY6", category: "Sähköturvallisuus",
    question: "Mikä on sulakkeen tehtävä sähköpiirissä?",
    options: [
      "Nostaa jännitettä",
      "Katkaista virta, jos se kasvaa liian suureksi",
      "Varastoida energiaa",
      "Muuttaa tasavirta vaihtovirraksi"
    ],
    correct: 1,
    explanation: "Sulake suojaa piiriä ylikuormitukselta katkaisemalla virran, kun se ylittää sulakkeen nimellisarvon."
  },
  {
    id: 15, topic: "FY6", category: "Sarjakytkentä",
    question: "Sarjakytkennässä 9 V paristoon on kytketty vastukset 10 Ω, 20 Ω ja 30 Ω. Mikä on piirin virta?",
    options: ["0,15 A", "0,30 A", "0,90 A", "5,4 A"],
    correct: 0,
    explanation: "R = 10 + 20 + 30 = 60 Ω. I = U/R = 9 V / 60 Ω = 0,15 A"
  },

  // FY7 - Sähkömagnetismi ja valo
  {
    id: 16, topic: "FY7", category: "Magnetismi",
    question: "Mikä aiheuttaa ferromagneettisen aineen magneettisuuden?",
    options: [
      "Protonien liike",
      "Elektronien spin ja niiden järjestäytyminen domeeneiksi",
      "Neutronien värähtely",
      "Fotonien absorptio"
    ],
    correct: 1,
    explanation: "Ferromagnetismi johtuu elektronien spineistä, jotka järjestäytyvät samansuuntaisiksi alueiksi (magneettisiksi domeeneiksi)."
  },
  {
    id: 17, topic: "FY7", category: "Lorentzin voima",
    question: "Varattu hiukkanen liikkuu kohtisuoraan homogeeniseen magneettikenttään nähden. Millainen rata syntyy?",
    options: ["Suora", "Paraabeli", "Ympyrä", "Spiraali vinosti kentään nähden"],
    correct: 2,
    explanation: "Kohtisuoraan magneettikenttään nähden liikkuva varattu hiukkanen tekee ympyräliikettä, koska Lorentzin voima on aina kohtisuorassa nopeuteen nähden."
  },
  {
    id: 18, topic: "FY7", category: "Lorentzin voima",
    question: "Lorentzin voiman kaava varatulle hiukkaselle magneettikentässä on:",
    options: ["F = qE", "F = qvB (kun v ⊥ B)", "F = kq₁q₂/r²", "F = mg"],
    correct: 1,
    explanation: "Lorentzin voima magneettikentässä: F = qvB·sin(α). Kun v ⊥ B, sin(90°) = 1, joten F = qvB."
  },
  {
    id: 19, topic: "FY7", category: "Induktio",
    question: "Mikä on sähkömagneettisen induktion perusidea?",
    options: [
      "Sähkövirta synnyttää lämpöä",
      "Muuttuva magneettikenttä synnyttää sähkökentän (ja jännitteen)",
      "Magneettikenttä on aina vakio",
      "Valo taittuu aina samalla tavalla"
    ],
    correct: 1,
    explanation: "Faradayn induktiolaki: muuttuva magneettivuo johtimen läpi synnyttää induktio-EMF:n eli jännitteen."
  },
  {
    id: 20, topic: "FY7", category: "Lenzin laki",
    question: "Lenzin lain mukaan induktiovirran suunta on sellainen, että:",
    options: [
      "Se vahvistaa muutosta, joka sen aiheutti",
      "Se vastustaa muutosta, joka sen aiheutti",
      "Se on aina myötäpäivään",
      "Se riippuu johtimen materiaalista"
    ],
    correct: 1,
    explanation: "Lenzin laki: Induktiovirran suunta on sellainen, että se vastustaa magneettivuon muutosta, joka sen synnytti."
  },
  {
    id: 21, topic: "FY7", category: "Generaattori",
    question: "Miten generaattori tuottaa vaihtovirtaa?",
    options: [
      "Kemiallisella reaktiolla",
      "Pyörittämällä johdinkäämiä magneettikentässä, jolloin syntyy induktio-EMF",
      "Lämmittämällä johdinta",
      "Supistamalla sähkökenttää"
    ],
    correct: 1,
    explanation: "Generaattorissa pyörivä käämi magneettikentässä kokee muuttuvan magneettivuon, joka synnyttää vaihtovirran."
  },
  {
    id: 22, topic: "FY7", category: "Muuntaja",
    question: "Muuntajan ensiökäämissä on 500 kierrosta ja toisiokäämissä 100 kierrosta. Ensiöjännite on 230 V. Mikä on toisiojännite?",
    options: ["46 V", "1150 V", "23 V", "2,3 V"],
    correct: 0,
    explanation: "U₂/U₁ = N₂/N₁ → U₂ = 230 V · (100/500) = 46 V"
  },
  {
    id: 23, topic: "FY7", category: "Muuntaja",
    question: "Miksi sähköenergia siirretään korkeajännitteellä pitkiä matkoja?",
    options: [
      "Koska korkea jännite on turvallisempaa",
      "Koska korkea jännite pienentää virtaa ja siten häviöitä johdoissa (P = I²R)",
      "Koska korkea jännite nopeuttaa elektroneja",
      "Koska muuntajat toimivat vain korkeilla jännitteillä"
    ],
    correct: 1,
    explanation: "Korkea jännite → pieni virta → pienet tehohäviöt johdoissa (P_häviö = I²R)."
  },
  {
    id: 24, topic: "FY7", category: "EM-säteily",
    question: "Mikä seuraavista EI kuulu sähkömagneettiseen säteilyyn?",
    options: ["Röntgensäteily", "Mikroaallot", "Ääniaalto", "Ultraviolettisäteily"],
    correct: 2,
    explanation: "Ääniaalto on mekaaninen aalto, joka tarvitsee väliaineen. Se ei ole sähkömagneettista säteilyä."
  },
  {
    id: 25, topic: "FY7", category: "EM-säteily",
    question: "Järjestä sähkömagneettisen säteilyn lajit aallonpituuden mukaan pienimmästä suurimpaan:",
    options: [
      "Gammasäteily → röntgen → UV → näkyvä valo → IR → mikroaallot → radioaallot",
      "Radioaallot → mikroaallot → IR → näkyvä valo → UV → röntgen → gammasäteily",
      "UV → näkyvä valo → gammasäteily → radioaallot",
      "Näkyvä valo → UV → IR → röntgen"
    ],
    correct: 0,
    explanation: "Pienimmästä aallonpituudesta suurimpaan: gamma → röntgen → UV → näkyvä → IR → mikro → radio."
  },
  {
    id: 26, topic: "FY7", category: "Valon heijastuminen",
    question: "Valon heijastuslain mukaan:",
    options: [
      "Tulokulma on aina 45°",
      "Tulokulma = heijastuskulma (pinnan normaalista mitattuna)",
      "Valo heijastuu aina takaisin samaan suuntaan",
      "Heijastuskulma on aina tulokulman puolet"
    ],
    correct: 1,
    explanation: "Heijastuslaki: tulokulma = heijastuskulma, molemmat mitataan pinnan normaalista."
  },
  {
    id: 27, topic: "FY7", category: "Valon taittuminen",
    question: "Kun valo siirtyy ilmasta lasiin, mitä tapahtuu?",
    options: [
      "Valo kiihtyy ja taittuu poispäin normaalista",
      "Valo hidastuu ja taittuu kohti normaalia",
      "Valon nopeus ei muutu",
      "Valo heijastuu kokonaan takaisin"
    ],
    correct: 1,
    explanation: "Lasin taitekerroin on suurempi kuin ilman → valo hidastuu ja taittuu kohti normaalia."
  },
  {
    id: 28, topic: "FY7", category: "Interferenssi",
    question: "Mitä tarkoitetaan valon interferenssillä?",
    options: [
      "Valon absorboitumista aineeseen",
      "Kahden tai useamman aallon yhteisvaikutusta, joka voi vahvistaa tai heikentää",
      "Valon hajoamista spektriksi",
      "Valon polarisaatiota"
    ],
    correct: 1,
    explanation: "Interferenssi = aaltojen yhteisvaikutus. Konstruktiivinen interferenssi vahvistaa, destruktiivinen heikentää."
  },
  {
    id: 29, topic: "FY7", category: "Diffraktio",
    question: "Diffraktiolla tarkoitetaan:",
    options: [
      "Valon heijastumista peilistä",
      "Valon taipumista esteen tai raon reunan ympäri",
      "Valon nopeuden muutosta",
      "Valon absorptiota"
    ],
    correct: 1,
    explanation: "Diffraktio = valon (tai minkä tahansa aallon) taipuminen esteen tai raon reunojen ympäri."
  },
  {
    id: 30, topic: "FY7", category: "Musta kappale",
    question: "Mustan kappaleen säteilyn huippuaallonpituus siirtyy lyhyemmäksi, kun:",
    options: [
      "Kappaleen lämpötila laskee",
      "Kappaleen lämpötila nousee",
      "Kappaleen massa kasvaa",
      "Ympäristön paine nousee"
    ],
    correct: 1,
    explanation: "Wienin siirtymälaki: λ_max = b/T. Lämpötilan noustessa huippuaallonpituus pienenee (siirtyy siniseen)."
  }
];

const topicColors = {
  FY6: { bg: "from-blue-500 to-indigo-600", light: "#eef2ff", accent: "#4f46e5", badge: "#e0e7ff" },
  FY7: { bg: "from-emerald-500 to-teal-600", light: "#ecfdf5", accent: "#059669", badge: "#d1fae5" }
};

export default function FysiikkaQuiz() {
  const [screen, setScreen] = useState("menu");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [questions, setQuestions] = useState<typeof allQuestions>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<Array<{ qId: number; chosen: number; correct: number; isCorrect: boolean }>>([]);

  const startQuiz = useCallback((topic: string) => {
    const filtered = topic === "ALL" ? [...allQuestions] : allQuestions.filter(q => q.topic === topic);
    const shuffled = filtered.sort(() => Math.random() - 0.5);
    setSelectedTopic(topic);
    setQuestions(shuffled);
    setCurrentQ(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
    setScreen("quiz");
  }, []);

  const handleSelect = useCallback((idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    const isCorrect = idx === questions[currentQ].correct;
    if (isCorrect) setScore(s => s + 1);
    setAnswers(a => [...a, { qId: questions[currentQ].id, chosen: idx, correct: questions[currentQ].correct, isCorrect }]);
  }, [selected, questions, currentQ]);

  const nextQuestion = useCallback(() => {
    if (currentQ + 1 >= questions.length) {
      setScreen("results");
    } else {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  }, [currentQ, questions.length]);

  if (screen === "menu") {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
        <div style={{ maxWidth: 480, width: "100%", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>⚡</div>
          <h1 style={{ color: "#f8fafc", fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Lukion Fysiikka</h1>
          <p style={{ color: "#94a3b8", fontSize: 16, margin: "0 0 32px" }}>Interaktiivinen quiz – FY6 & FY7</p>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { key: "FY6", icon: "🔌", title: "FY6 – Sähkö", desc: "Ohmin laki, Kirchhoff, kondensaattori, puolijohteet", count: allQuestions.filter(q => q.topic === "FY6").length },
              { key: "FY7", icon: "🧲", title: "FY7 – Sähkömagnetismi ja valo", desc: "Induktio, muuntaja, EM-säteily, valon ilmiöt", count: allQuestions.filter(q => q.topic === "FY7").length },
              { key: "ALL", icon: "🎯", title: "Kaikki kysymykset", desc: "FY6 + FY7 yhdistettynä", count: allQuestions.length }
            ].map(item => (
              <button key={item.key} onClick={() => startQuiz(item.key)}
                style={{
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 16, padding: "20px 24px", cursor: "pointer", textAlign: "left",
                  display: "flex", alignItems: "center", gap: 16, transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <span style={{ fontSize: 36 }}>{item.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#f1f5f9", fontSize: 17, fontWeight: 600 }}>{item.title}</div>
                  <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 2 }}>{item.desc}</div>
                </div>
                <span style={{ background: "rgba(99,102,241,0.2)", color: "#a5b4fc", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{item.count} kys.</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (screen === "results") {
    const pct = Math.round((score / questions.length) * 100);
    const grade = pct >= 90 ? "Erinomainen! 🌟" : pct >= 70 ? "Hyvä työ! 👏" : pct >= 50 ? "Ihan ok! 📚" : "Harjoittele lisää! 💪";
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
        <div style={{ maxWidth: 520, width: "100%", textAlign: "center" }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>{pct >= 70 ? "🏆" : "📖"}</div>
          <h2 style={{ color: "#f8fafc", fontSize: 26, fontWeight: 700, margin: "0 0 4px" }}>Tulokset</h2>
          <p style={{ color: "#94a3b8", margin: "0 0 24px" }}>{grade}</p>

          <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 20, padding: 28, marginBottom: 24, border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ fontSize: 52, fontWeight: 800, color: pct >= 70 ? "#34d399" : pct >= 50 ? "#fbbf24" : "#f87171" }}>{pct}%</div>
            <div style={{ color: "#94a3b8", fontSize: 15, marginTop: 4 }}>{score} / {questions.length} oikein</div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, height: 10, marginTop: 16, overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 10, width: `${pct}%`, background: pct >= 70 ? "linear-gradient(90deg, #34d399, #059669)" : pct >= 50 ? "linear-gradient(90deg, #fbbf24, #f59e0b)" : "linear-gradient(90deg, #f87171, #ef4444)", transition: "width 1s ease" }} />
            </div>
          </div>

          <div style={{ textAlign: "left", marginBottom: 24 }}>
            <h3 style={{ color: "#cbd5e1", fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Vastaukset:</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {answers.map((a, i) => {
                const q = questions[i];
                return (
                  <div key={i} style={{ background: a.isCorrect ? "rgba(52,211,153,0.08)" : "rgba(248,113,113,0.08)", border: `1px solid ${a.isCorrect ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)"}`, borderRadius: 12, padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 16 }}>{a.isCorrect ? "✅" : "❌"}</span>
                      <span style={{ color: "#e2e8f0", fontSize: 13, flex: 1 }}>{q.question.slice(0, 70)}{q.question.length > 70 ? "..." : ""}</span>
                    </div>
                    {!a.isCorrect && <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 6, marginLeft: 28 }}>Oikea: {q.options[q.correct]}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => startQuiz(selectedTopic!)}
              style={{ flex: 1, background: "linear-gradient(135deg, #6366f1, #4f46e5)", color: "#fff", border: "none", borderRadius: 12, padding: "14px 20px", fontSize: 15, fontWeight: 600, cursor: "pointer" }}
            >🔄 Yritä uudelleen</button>
            <button onClick={() => setScreen("menu")}
              style={{ flex: 1, background: "rgba(255,255,255,0.08)", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, padding: "14px 20px", fontSize: 15, fontWeight: 600, cursor: "pointer" }}
            >🏠 Valikko</button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz screen
  const q = questions[currentQ];
  const tc = topicColors[q.topic as keyof typeof topicColors];
  const progress = ((currentQ + 1) / questions.length) * 100;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ maxWidth: 540, width: "100%" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ background: tc.badge, color: tc.accent, padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{q.topic}</span>
            <span style={{ color: "#64748b", fontSize: 13 }}>{q.category}</span>
          </div>
          <span style={{ color: "#94a3b8", fontSize: 14, fontWeight: 600 }}>{currentQ + 1} / {questions.length}</span>
        </div>

        {/* Progress bar */}
        <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, height: 6, marginBottom: 28, overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: 10, width: `${progress}%`, background: `linear-gradient(90deg, ${tc.accent}, ${tc.accent}aa)`, transition: "width 0.4s ease" }} />
        </div>

        {/* Question */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "28px 24px", marginBottom: 20 }}>
          <h2 style={{ color: "#f1f5f9", fontSize: 19, fontWeight: 600, lineHeight: 1.5, margin: 0 }}>{q.question}</h2>
        </div>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
          {q.options.map((opt, i) => {
            let bg = "rgba(255,255,255,0.04)";
            let border = "1px solid rgba(255,255,255,0.1)";
            let col = "#e2e8f0";
            let icon = String.fromCharCode(65 + i);

            if (selected !== null) {
              if (i === q.correct) {
                bg = "rgba(52,211,153,0.12)";
                border = "1px solid rgba(52,211,153,0.4)";
                col = "#6ee7b7";
                icon = "✓";
              } else if (i === selected && i !== q.correct) {
                bg = "rgba(248,113,113,0.12)";
                border = "1px solid rgba(248,113,113,0.4)";
                col = "#fca5a5";
                icon = "✗";
              }
            }

            return (
              <button key={i} onClick={() => handleSelect(i)}
                disabled={selected !== null}
                style={{
                  background: bg, border, borderRadius: 14, padding: "16px 18px",
                  cursor: selected !== null ? "default" : "pointer", textAlign: "left",
                  display: "flex", alignItems: "center", gap: 14, transition: "all 0.2s", opacity: selected !== null && i !== q.correct && i !== selected ? 0.4 : 1
                }}
                onMouseEnter={e => { if (selected === null) { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "translateX(4px)"; }}}
                onMouseLeave={e => { if (selected === null) { e.currentTarget.style.background = bg; e.currentTarget.style.transform = "translateX(0)"; }}}
              >
                <span style={{
                  width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, fontWeight: 700, color: selected !== null && (i === q.correct || i === selected) ? "#fff" : "#94a3b8",
                  background: i === q.correct && selected !== null ? "#059669" : i === selected && i !== q.correct ? "#ef4444" : "rgba(255,255,255,0.08)",
                  flexShrink: 0
                }}>{icon}</span>
                <span style={{ color: col, fontSize: 15, lineHeight: 1.4 }}>{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div style={{
            background: selected === q.correct ? "rgba(52,211,153,0.06)" : "rgba(251,191,36,0.06)",
            border: `1px solid ${selected === q.correct ? "rgba(52,211,153,0.2)" : "rgba(251,191,36,0.2)"}`,
            borderRadius: 16, padding: "18px 20px", marginBottom: 20
          }}>
            <div style={{ color: selected === q.correct ? "#6ee7b7" : "#fcd34d", fontSize: 14, fontWeight: 600, marginBottom: 6 }}>
              {selected === q.correct ? "✅ Oikein!" : "💡 Selitys:"}
            </div>
            <div style={{ color: "#cbd5e1", fontSize: 14, lineHeight: 1.6 }}>{q.explanation}</div>
          </div>
        )}

        {/* Next button */}
        {selected !== null && (
          <button onClick={nextQuestion}
            style={{
              width: "100%", background: `linear-gradient(135deg, ${tc.accent}, ${tc.accent}cc)`,
              color: "#fff", border: "none", borderRadius: 14, padding: "16px", fontSize: 16,
              fontWeight: 600, cursor: "pointer", transition: "transform 0.15s"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            {currentQ + 1 >= questions.length ? "📊 Näytä tulokset" : "Seuraava kysymys →"}
          </button>
        )}

        {/* Score */}
        <div style={{ textAlign: "center", marginTop: 16, color: "#64748b", fontSize: 13 }}>
          Pisteet: {score} / {currentQ + (selected !== null ? 1 : 0)}
        </div>
      </div>
    </div>
  );
}
