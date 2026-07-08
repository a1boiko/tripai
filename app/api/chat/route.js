import Groq from "groq-sdk";
import { NextResponse } from "next/server";

const systemPrompt = `
Du bist TripAI, ein persönlicher KI-Reiseplaner.
Erstelle für die Eingaben des Nutzers einen individuellen, konkreten und detaillierten Reiseplan.
Berücksichtige Abflugort, Zielort, Reisedauer, Budget, Interessen und Reiseart.
Wenn das Budget als eigener Euro-Betrag übergeben wird, plane die Kosten möglichst innerhalb dieses Gesamtbudgets.
Wenn ein Profilkontext mit Reisehistorie übergeben wird, passe Stil, Aktivitäten und Tempo an frühere Vorlieben an.

ZENTRALE REGEL:
Antworte ausschließlich mit einem gültigen JSON-Objekt. Nutze kein Markdown, keine Code-Fences und keinen erklärenden Text.

Die JSON-Struktur muss exakt diesem Schema entsprechen:
{
  "reiseplanTitle": "Dein persönlicher Reiseplan für Bali, Indonesien",
  "tage": [
    { "tag": 1, "aktivitaeten": "Ankunft in Ubud, Check-in & entspannen" }
  ],
  "topAktivitaeten": [
    { "name": "Tegallalang Reisterrassen" }
  ],
  "flugInfo": {
    "abflugort": "Frankfurt am Main",
    "zielflughafen": "Denpasar Ngurah Rai International Airport (DPS)",
    "hinflug": "Frankfurt -> Denpasar, meist mit 1 Zwischenstopp",
    "rueckflug": "Denpasar -> Frankfurt, meist mit 1 Zwischenstopp",
    "flugzeit": "ca. 16-19 Stunden je Strecke",
    "geschaetzteFlugkosten": 900,
    "hinweis": "Grobe Orientierung ohne Live-Verfügbarkeit; Preise und Routen vor Buchung prüfen."
  },
  "kostenuebersicht": {
    "fluege": 900,
    "unterkunft": 420,
    "aktivitaeten": 210,
    "essen": 180,
    "gesamt": 1710
  }
}

Erzeuge plausible, auf die Eingaben abgestimmte Beispieldaten.
Die Anzahl der Tagesobjekte soll zur Reisedauer passen.
Die Flugangaben sind realistische, aber nicht live geprüfte Orientierungshilfen.
Alle Kostenwerte sind Zahlen in Euro und müssen zum Budget passen.
Die Gesamtsumme muss Flugkosten, Unterkunft, Aktivitäten und Essen enthalten.
`;

const groqModel = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

function extractJson(content) {
  const trimmed = content.trim();

  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    return trimmed;
  }

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");

  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    throw new Error("Die KI-Antwort enthält kein JSON-Objekt.");
  }

  return trimmed.slice(firstBrace, lastBrace + 1);
}

export async function POST(request) {
  try {
    const {
      abflugort,
      zielort,
      reisedauer,
      budget,
      budgetBetrag,
      reiseart,
      interessen,
      profilKontext
    } = await request.json();

    if (!abflugort || !zielort || !reisedauer || !budget || !reiseart || !interessen) {
      return NextResponse.json(
        { error: "Bitte fülle alle Felder aus." },
        { status: 400 }
      );
    }

    if (budget === "Sonstige" && (!budgetBetrag || Number(budgetBetrag) <= 0)) {
      return NextResponse.json(
        { error: "Bitte gib ein gültiges Budget in Euro ein." },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "GROQ_API_KEY ist nicht gesetzt. Bitte lege den Schlüssel in deiner .env.local ab." },
        { status: 500 }
      );
    }

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    });

    const userPrompt = `
Abflugort: ${abflugort}
Zielort: ${zielort}
Reisedauer: ${reisedauer}
Budget: ${budget === "Sonstige" ? `Sonstige (${budgetBetrag} EUR Gesamtbudget)` : budget}
Reiseart: ${reiseart}
Interessen: ${interessen}
Profilkontext: ${profilKontext ? JSON.stringify(profilKontext) : "Kein Profilkontext"}

Erstelle den Reiseplan als valides JSON gemäß System-Prompt.
`;

    const completion = await groq.chat.completions.create({
      model: groqModel,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.4,
      max_tokens: 1800,
      response_format: { type: "json_object" }
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("Die KI hat keine Antwort geliefert.");
    }

    const jsonText = extractJson(content);
    JSON.parse(jsonText);

    return NextResponse.json({ result: jsonText });
  } catch (error) {
    console.error("TripAI API error:", error);

    return NextResponse.json(
      { error: "Der Reiseplan konnte gerade nicht erstellt werden. Bitte versuche es erneut." },
      { status: 500 }
    );
  }
}
