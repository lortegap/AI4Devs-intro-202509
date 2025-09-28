// Reversa segura por grafemas (funciona con emojis, acentos, etc.)
function reverseGraphemes(str) {
  // Usa Intl.Segmenter si existe; si no, cae a Array.from
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(seg.segment(str), s => s.segment).reverse().join("");
  }
  // Fallback razonable
  return Array.from(str).reverse().join("");
}

(function init() {
  const input = document.getElementById("textInput");
  const container = document.getElementById("resultContainer");
  const output = document.getElementById("result");

  function onInput(e) {
    const value = e.target.value;
    const show = value.length > 3; // condición estricta solicitada

    if (show) {
      output.textContent = reverseGraphemes(value);
      container.hidden = false;
    } else {
      container.hidden = true;
      output.textContent = "";
    }
  }

  // Evento de escritura en tiempo real
  input.addEventListener("input", onInput, { passive: true });
})();
