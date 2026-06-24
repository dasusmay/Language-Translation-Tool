const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");
const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");
const statusMsg = document.getElementById("statusMsg");
const charCount = document.getElementById("charCount");
const audioPlayer = document.getElementById("audioPlayer");

inputText.addEventListener("input", () => {
    charCount.textContent = `${inputText.value.length} / 2000`;
});

function setStatus(msg, type = "") {
    statusMsg.textContent = msg;
    statusMsg.className = type;
}

translateBtn.addEventListener("click", async () => {
    const text = inputText.value.trim();
    if (!text) {
        setStatus("Please enter text to translate.", "error");
        return;
    }

    translateBtn.disabled = true;
    translateBtn.textContent = "Translating...";
    setStatus("");

    try {
        const res = await fetch("/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                text: text,
                source: sourceLang.value,
                target: targetLang.value
            })
        });
        const data = await res.json();

        if (data.error) {
            setStatus(data.error, "error");
            outputText.value = "";
        } else {
            outputText.value = data.translated_text;
            setStatus("Translated successfully ✅", "success");
        }
    } catch (err) {
        setStatus("Something went wrong. Please try again.", "error");
    } finally {
        translateBtn.disabled = false;
        translateBtn.textContent = "Translate";
    }
});

swapBtn.addEventListener("click", () => {
    if (sourceLang.value === "auto") return;
    const temp = sourceLang.value;
    sourceLang.value = targetLang.value;
    targetLang.value = temp;

    const tempText = inputText.value;
    inputText.value = outputText.value;
    outputText.value = tempText;
    charCount.textContent = `${inputText.value.length} / 2000`;
});

clearBtn.addEventListener("click", () => {
    inputText.value = "";
    outputText.value = "";
    charCount.textContent = "0 / 2000";
    setStatus("");
});

copyBtn.addEventListener("click", () => {
    if (!outputText.value) return;
    navigator.clipboard.writeText(outputText.value);
    setStatus("Copied to clipboard 📋", "success");
});

speakBtn.addEventListener("click", async () => {
    const text = outputText.value.trim();
    if (!text) {
        setStatus("Nothing to speak yet — translate something first.", "error");
        return;
    }

    setStatus("Generating audio...");
    try {
        const res = await fetch("/speak", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: text, lang: targetLang.value })
        });

        if (!res.ok) {
            const data = await res.json();
            setStatus(data.error || "Could not generate audio.", "error");
            return;
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        audioPlayer.src = url;
        audioPlayer.play();
        setStatus("Playing audio 🔊", "success");
    } catch (err) {
        setStatus("Could not generate audio for this language.", "error");
    }
});
