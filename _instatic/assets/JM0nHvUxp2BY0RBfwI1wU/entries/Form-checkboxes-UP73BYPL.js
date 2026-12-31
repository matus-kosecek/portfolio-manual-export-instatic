var c=".multiselct, .multiselect",i='input[type="checkbox"], input[type="radio"]';function l(o){let t=o.target;if(!(t instanceof Element))return;let n=t.closest(c);if(!n||t.closest("input, select, textarea, a[href], button"))return;let r=t.closest("label");if(r&&r.control)return;let e=n.querySelector(i);!e||e.disabled||e.type==="radio"&&e.checked||e.click()}window.__formCards||(window.__formCards=!0,document.addEventListener("click",l));
/*!
 * FORMULÁR – klik na celú kartičku (TypeScript modul)
 *
 * Kartička .multiselct je obyčajný <div>, takže klik mimo malého inputu nič nespraví.
 * Tento skript pri kliku kdekoľvek na kartičku spustí vnútorný checkbox alebo radio.
 *  - checkbox: prepne sa (označí / odznačí)
 *  - radio: označí sa (ostatné v skupine sa odznačia samy podľa atribútu name)
 *
 * Volá sa natívne input.click(), takže sa vyvolajú aj udalosti input/change a formulár
 * (validácia, odoslanie v Instatic) vidí zmenu rovnako ako pri kliku na malý input.
 *
 * Delegovaný listener na `document` funguje aj po prechodoch Barba.
 * Skript nastav v Instatic na všetky stránky (Scope: All pages).
 */
