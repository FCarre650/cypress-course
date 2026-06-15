const button = document.getElementById("cypher");
const result = document.getElementById("result");

function caesar(text, key) {
    return text.replace(/[a-z]/gi, (char) => {
        const base = char <= "Z" ? 65 : 97;
        const code = char.charCodeAt(0) - base;
        return String.fromCharCode(((code + key) % 26 + 26) % 26 + base);
    });
}

button.addEventListener("click", () => {
    const key = Number(document.getElementById("key").value);
    const text = document.getElementById("text").value;
    result.textContent = caesar(text, key);
});