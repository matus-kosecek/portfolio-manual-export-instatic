var s=".detailed-process-div",c="is-open";var r="a[href], button, input, textarea, select, label";function l(i){let t=i.target;if(!(t instanceof Element))return;let e=t.closest(s);if(!e)return;let o=t.closest(r);if(o&&o!==e&&e.contains(o))return;let n=!e.classList.contains(c);e.classList.toggle(c,n)}window.__faqAccordion||(window.__faqAccordion=!0,document.addEventListener("click",l));
/*!
 * FAQ ACCORDION – otváranie/zatváranie odpovedí (TypeScript modul)
 *
 * Prepína triedu .is-open na .detailed-process-div. Samotnú animáciu rieši tvoje CSS
 * (grid-template-rows 0fr → 1fr, otočenie šípky, farba otázky).
 *
 * Používa DELEGOVANÝ click handler na `document`, nie listenery na jednotlivých prvkoch.
 * Preto funguje aj na prvkoch, ktoré sa na stránku dostanú neskôr, napríklad po prechode Barba
 * (Barba vymení len kontajner, skripty viazané na pôvodné prvky by prestali fungovať).
 *
 * Skript nastav v Instatic na všetky stránky (Scope: All pages) a starý FAQ skript zmaž,
 * inak by sa klik spracoval dvakrát (otvorí a hneď zatvorí).
 */
