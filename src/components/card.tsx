"use client";

import { useState } from "react";

const CARDS = [
    { word: "Bonjour", translation: "Hello" },
    { word: "Merci", translation: "Thank you" },
    { word: "Maison", translation: "House" },
    { word: "Soleil", translation: "Sun" },
    { word: "Eau", translation: "Water" },
    { word: "Livre", translation: "Book" },
    { word: "Chat", translation: "Cat" },
    { word: "Fleur", translation: "Flower" },
];

export default function Card() {
    const [index, setIndex] = useState(0);
    const [revealed, setRevealed] = useState(false);
    const [known, setKnown] = useState<number[]>([]);
    const [repeat, setRepeat] = useState<number[]>([]);

    const total = CARDS.length;
    const reviewed = known.length + repeat.length;
    const progress = total > 0 ? (reviewed / total) * 100 : 0;
    const done = reviewed === total;

    const card = CARDS[index];

    function advance(action: "know" | "repeat") {
        if (action === "know") {
            setKnown((prev) => [...prev, index]);
        } else {
            setRepeat((prev) => [...prev, index]);
        }

        setRevealed(false);

        const remaining = CARDS.map((_, i) => i).filter(
            (i) =>
                i !== index &&
                !known.includes(i) &&
                !repeat.includes(i) &&
                !(action === "know" && i === index) &&
                !(action === "repeat" && i === index)
        );

        if (remaining.length > 0) {
            setIndex(remaining[0]);
        }
    }

    function restart() {
        setIndex(0);
        setRevealed(false);
        setKnown([]);
        setRepeat([]);
    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
            {/* progress bar */}
            <div className="mb-8 w-full max-w-md">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                        className="h-full rounded-full bg-foreground transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                    {reviewed} / {total} reviewed
                </p>
            </div>

            {done ? (
                /* summary screen */
                <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-border bg-card p-10 shadow-lg shadow-black/20">
                    <p className="text-lg font-medium text-card-foreground">
                        Session complete
                    </p>
                    <div className="flex gap-8 text-sm text-muted-foreground">
            <span>
              Knew:&nbsp;
                <span className="font-semibold text-card-foreground">
                {known.length}
              </span>
            </span>
                        <span>
              Repeat:&nbsp;
                            <span className="font-semibold text-card-foreground">
                {repeat.length}
              </span>
            </span>
                    </div>
                    <button
                        onClick={restart}
                        className="mt-2 rounded-lg bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                    >
                        Restart
                    </button>
                </div>
            ) : (
                /* flashcard */
                <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-border bg-card p-10 shadow-lg shadow-black/20">
                    {/* word */}
                    <p className="text-4xl font-bold tracking-tight text-card-foreground">
                        {card.word}
                    </p>

                    {/* translation / reveal */}
                    {!revealed ? (
                        <button
                            onClick={() => setRevealed(true)}
                            className="mt-2 rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground hover:text-card-foreground"
                        >
                            Show Answer
                        </button>
                    ) : (
                        <>
                            <p className="text-xl text-muted-foreground">{card.translation}</p>

                            <div className="mt-2 flex gap-3">
                                <button
                                    onClick={() => advance("know")}
                                    className="rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                                >
                                    I know
                                </button>
                                <button
                                    onClick={() => advance("repeat")}
                                    className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground hover:text-card-foreground"
                                >
                                    Repeat
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}
        </main>
    );
}
