'use client';

export default function NewWordPage(){
    function addWord(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const form = e.currentTarget;
        const word = (form.word as HTMLInputElement).value;
        const definition = (form.definition as HTMLInputElement).value;

        const stored = localStorage.getItem("words");
        const words = stored ? JSON.parse(stored) : [];

        words.push({word, definition});
        localStorage.setItem("words", JSON.stringify(words));
        form.reset();
    }

    return(
        <div className="flex flex-col gap-12 items-center">
            <h1>Add new word</h1>

            <form onSubmit={addWord} className=" flex flex-col gap-6">
                <input
                    name="word"
                    placeholder="Word"
                    required
                    className="mt-2 rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground hover:text-card-foreground"
                />

                <input
                    name="definition"
                    placeholder="Definition"
                    required
                    className="mt-2 rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground hover:text-card-foreground"
                />

                <button type="submit"  className="mt-2 rounded-lg bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90">
                    Add word
                </button>
            </form>
        </div>
    )
}