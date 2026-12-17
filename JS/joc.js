//Dades específiques de cada joc a posar
const dadesJocs = {
    gradientGame: {
        titol_Pestanya: "CALEIDO - Gradient",
        titol: "GRADIENT",
        descripcio: "Ordena els colors i troba la seqüència més uniforme.",
        instruccions_Joc: "Ordena les 13 peces de diferents colors i aconsegueix el degradat progressiu i uniforme que ha d’anar del color de dalt a l’esquerra fins al d’abaix l’esquerra, seguint la direcció. Arrossega cada peça fins a posar-lo en la posició que creguis correcta."
    },
    trobamGame: {
        titol_Pestanya: "CALEIDO - Troba'm!",
        titol: "TROBA'M!",
        descripcio: "Troba la peça que es va amagant en totes les pantalles.",
        instruccions_Joc: "Observa atentament el mosaic i localitza la peça que es diferencia de la resta. Fixa-t'hi bé, perquè a mesura que avancis entre les 10 pantalles, el repte pot resultar una mica més complicat!"
    },
};

// 1. Llegim el paràmetre ?repte=... de la URL
const pantallaJoc = new URLSearchParams(window.location.search);
const repteActual = pantallaJoc.get("repte") || "gradientGame"; // Per defecte carrega el primer si s'obre joc.html directament
const faseActual = pantallaJoc.get("fase"); //Aquí comprovem si venim de ?fase=preguntes

// 2. Recuperem la configuració del repte
const config = dadesJocs[repteActual] || dadesJocs.gradientGame;

// 3. Actualitzem el títol de la pestanya i els textos de la pantalla
document.title = config.titol_Pestanya;
document.getElementById("titol-joc").textContent = config.titol;
document.getElementById("descripcio-joc").textContent = config.descripcio;
document.getElementById("text-instruccions").textContent = config.instruccions_Joc;

// 4. Punt d'entrada per carregar la lògica de cada minijoc dins de #area-joc
const areaJoc = document.getElementById("area-joc");

if (faseActual === "preguntes" && typeof pantallaPreguntes === "function") {
    // Si s'ha recarregat amb ?fase=preguntes, obrim directament les preguntes
    pantallaPreguntes(areaJoc, repteActual);
} else if (repteActual === "gradientGame") {
    jocGradient();
} else if (repteActual === "trobamGame") {
    jocTrobam(areaJoc);
}