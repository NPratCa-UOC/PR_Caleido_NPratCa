//Funció principal que mostra la pantalla de preguntes i l'explicació final adaptada al joc que s'acaba de completar.
function pantallaPreguntes(contenidor, repteActual, dadesPartida) {
    const zona = contenidor || document.getElementById("area-joc");
    if (!zona) return;

    //Es comprova quin joc s'acaba de jugar i només es llegeixen les dades de sessió en el cas de Gradient, el qual guarda el resultat final amb dos "filtres".
    const jocId = repteActual || (dadesPartida && dadesPartida.repte) || "gradientGame";
    const partida = (jocId === "gradientGame") ? (dadesPartida || JSON.parse(sessionStorage.getItem("gradient_ultim_resultat") || "null")) : null; //Si no és el joc
        //Gradient, no es carrega cap resultat final.

    //Pregunta comuna per a tots els jocs.
    const preguntaComuna = {
        enunciat: "Durant el joc, has notat que et costava distingir o seguir alguns colors?",
        opcions: [
            { id: "si", text: "Sí, en alguns moments m'ha costat diferenciar-los o seguir-los" },
            { id: "no", text: "No, ho he vist força clar durant tot el repte" },
            { id: "dubte", text: "Només al final o en alguns moments concrets" }
        ]
    };

    //Explicacions adaptades a cada joc i a cada resposta.
    const explicacions = {
        gradientGame: {
            si: "Bona observació! Durant el joc, els colors del degradat han anat canviant progressivament per simular la deuteranomalia, una alteració de la percepció del color que pot dificultar la distinció entre determinats tons vermells i verds. Per això, alguns colors que inicialment semblaven diferents poden arribar a confondre's. Els tons vermells, grocs i verds s'han modificat per simular com es poden percebre aquests colors amb deuteranomalia, una distorsió cromàtica. S'ha utilitzat el plugin 'Color Blind' de Figma, ja que es va pensar que potser era una mica més 'real' que les webs simuladores.",
            no: "En aquest cas, t'ha resultat fàcil seguir el degradat! Tot i això, durant el joc els colors han anat canviant progressivament per simular la deuteranomalia. Aquesta alteració pot fer que alguns tons vermells i verds siguin més difícils de distingir. Aquesta transformació simula com la deuteranomalia pot dificultar la distinció entre determinats tons vermells i verds. S'ha utilitzat el plugin 'Color Blind' de Figma, ja que es va pensar que potser era una mica més 'real' que les webs simuladores.",
            dubte: "És possible que hagis començat veient els colors amb claredat, però que en alguns moments t'hagi costat més distingir-los. Durant el joc, els tons han anat canviant progressivament per simular la deuteranomalia, que pot provocar confusió entre determinats colors vermells i verds. S'ha utilitzat el plugin 'Color Blind' de Figma, ja que es va pensar que potser era una mica més 'real' que les webs simuladores."
        },
        trobamGame: {
            si: "Bona observació! Durant el joc, el quadrat que havies de trobar ha anat canviant de color progressivament fins a assemblar-se cada vegada més al fons del mosaic. Aquest canvi simula la tritanomalia, una alteració de la percepció del color que pot dificultar la distinció entre determinats tons blaus i grocs. Per això, trobar el quadrat pot haver estat cada vegada més complicat. S'ha utilitzat el plugin 'Color Blind' de Figma, ja que es va pensar que potser era una mica més 'real' que les webs simuladores.",
            no: "En aquest cas, t'ha resultat fàcil trobar el quadrat! Tot i això, durant el joc el seu color ha anat canviant progressivament fins a assemblar-se cada vegada més al fons del mosaic. Aquest canvi simula la tritanomalia, que pot dificultar la distinció entre determinats tons blaus i grocs. S'ha utilitzat el plugin 'Color Blind' de Figma, ja que es va pensar que potser era una mica més 'real' que les webs simuladores.",
            dubte: "És possible que al principi hagis trobat el quadrat amb facilitat, però que cap al final t'hagi costat més localitzar-lo. Durant el joc, el seu color ha anat canviant progressivament fins a assemblar-se cada vegada més al fons del mosaic. Aquest canvi simula la tritanomalia, una alteració que pot dificultar la distinció entre determinats tons blaus i grocs. S'ha utilitzat el plugin 'Color Blind' de Figma, ja que es va pensar que potser era una mica més 'real' que les webs simuladores."
        }
    };

    //Pinta l'enunciat i els botons de resposta dins de la zona de joc.
    function pintarPregunta() {
        zona.innerHTML = "";
        const caixa = document.createElement("div");
        caixa.style.cssText = "display:flex; flex-direction:column; gap:25px; max-width:600px;";

        const titol = document.createElement("h2");
        titol.textContent = preguntaComuna.enunciat;
        titol.style.margin = "0";
        caixa.appendChild(titol);

        preguntaComuna.opcions.forEach((opcio) => {
            const botoResposta = document.createElement("button");
            botoResposta.type = "button";
            botoResposta.textContent = opcio.text;
            botoResposta.style.cssText = "padding:10px 14px; text-align:left; font-size: 20px; font-weight:500; cursor:pointer; font-family:'Inter',sans-serif; background-color: #ffffff";
            botoResposta.addEventListener("click", () => pintarExplicacioIComparativa(opcio.id));
            caixa.appendChild(botoResposta);
        });

        zona.appendChild(caixa);
    }

    //Funció que pinta l'explicació corresponent de cada resposta i, només a Gradient, la comparativa en mini de la graella resultant amb els dos "filtres".
    function pintarExplicacioIComparativa(respostaId) {
        zona.innerHTML = "";
        const embolcall = document.createElement("div");
        embolcall.style.cssText = "display:flex; flex-direction:column; gap:20px; width:100%; align-items:center; text-align:center;";

        const textExplicacio = document.createElement("p");
        textExplicacio.style.cssText = "margin:0; max-width:640px; font-size:20px; font-weight:500; line-height:1.45;";
        textExplicacio.textContent = (explicacions[jocId] && explicacions[jocId][respostaId]) || "Gràcies per respondre. A continuació pots veure la comparativa dels colors.";
        embolcall.appendChild(textExplicacio);

        //Només es mostren les mini graelles(i el seu avís si falten dades) a gradientGame.
        if (jocId === "gradientGame") {
            //Visualització a cada costat de les mini graelles amb el resultat final filtrat del joc Gradient.
            if (partida && partida.colocacioColorsFinals && partida.colocacioColorsInicials) {
                const comparativa = document.createElement("div");
                comparativa.style.cssText = "display:grid; grid-template-columns:1fr 1fr; gap:20px; width:100%; max-width:720px;";

                comparativa.appendChild(
                    pintarResultatsGraellaMini(
                        "Resultat amb el filtre final",
                        partida.puntaIniciFinal,
                        partida.colocacioColorsFinals,
                        partida.puntaFinalFinal,
                        partida.numeracioColors,
                        "#ffffff"
                    )
                );
                comparativa.appendChild(
                    pintarResultatsGraellaMini(
                        "Resultat filtre inicial",
                        partida.puntaIniciOriginal,
                        partida.colocacioColorsInicials,
                        partida.puntaFinalOriginal,
                        partida.numeracioColors,
                        "#ffffff"
                    )
                );

                embolcall.appendChild(comparativa);
            } else { //En cas que hi hagi algun error, apareixerà un comentari a la pantalla dient que no s'han trobat dades per carregar/mostrar.
                const avisSenseDades = document.createElement("p");
                avisSenseDades.textContent =
                    "No s'han trobat les dades de la partida per dibuixar les mini graelles.";
                avisSenseDades.style.cssText = "margin:0; padding:5px 16px; max-width:640px; border:5px solid #000000; background-color: #cb0606; font-size:16px;";
                embolcall.appendChild(avisSenseDades);
            }
        }

        const botoInici = document.createElement("a");
        botoInici.href = "inici.html";
        botoInici.textContent = "Tornar a l'inici";
        botoInici.style.cssText = "display:inline-flex; align-items:center; justify-content:center; padding:10px 22px; background-color: #000000; color: #ffffff; text-decoration:none; font-family:'Inter',sans-serif; font-weight:700;";
        embolcall.appendChild(botoInici);

        zona.appendChild(embolcall);
    }

    //Es dibuixa una mini graella de 5x3 per comparar el filtre inicial i el final.
    function pintarResultatsGraellaMini(etiqueta, inici, forats13, fi, numeracioColors, colorNumero) {
        const targeta = document.createElement("div");
        targeta.style.cssText = "border:2px solid #000000; padding:12px; background-color: #e9e9e9; display:flex; flex-direction:column; gap:10px; align-items:center;";

        const titol = document.createElement("strong");
        titol.textContent = etiqueta;
        titol.style.fontSize = "14px";
        targeta.appendChild(titol);

        //Es posa la seqüència completa de 15 peces i l'ordre visual en ziga-zaga per reproduir la graella del joc.
        const sequencia15 = [inici, ...forats13, fi];
        const mapaVisual = [
            0, 1, 2, 3, 4,
            9, 8, 7, 6, 5,
            10, 11, 12, 13, 14
        ];

        const graellaMini = document.createElement("div");
        graellaMini.style.cssText = "display:grid; grid-template-columns:repeat(5, 32px); gap:10px 16px; align-items:center; justify-items:center;";

        const gruixMini = 2;

        for (let idxVisual = 0; idxVisual < mapaVisual.length; idxVisual++) {
            const posSeq = mapaVisual[idxVisual];

            const casella = document.createElement("div");
            casella.style.cssText = "position:relative; width:30px; height:24px; display:flex; align-items:center; justify-content:center;";

            const col = idxVisual % 5;
            const fila = Math.floor(idxVisual / 5);

            if (fila === 0 && col < 4) {
                const liniaH = document.createElement("span");
                liniaH.style.cssText = `position:absolute; right:-15px; top:50%; transform:translateY(-50%); width:16px; height:${gruixMini}px; background-color:#000000; z-index:0; pointer-events:none;`;
                casella.appendChild(liniaH);
            } else if (fila === 1 && col > 0) {
                const liniaH = document.createElement("span");
                liniaH.style.cssText = `position:absolute; left:-15px; top:50%; transform:translateY(-50%); width:16px; height:${gruixMini}px; background-color:#000000; z-index:0; pointer-events:none;`;
                casella.appendChild(liniaH);
            } else if (fila === 2 && col < 4) {
                const liniaH = document.createElement("span");
                liniaH.style.cssText = `position:absolute; right:-15px; top:50%; transform:translateY(-50%); width:16px; height:${gruixMini}px; background-color:#000000; z-index:0; pointer-events:none;`;
                casella.appendChild(liniaH);
            }

            if (fila === 0 && col === 4) {
                const liniaV = document.createElement("span");
                liniaV.style.cssText = `position:absolute; bottom:-9px; left:50%; transform:translateX(-50%); width:${gruixMini}px; height:10px; background-color:#000000; z-index:0; pointer-events:none;`;
                casella.appendChild(liniaV);
            } else if (fila === 1 && col === 0) {
                const liniaV = document.createElement("span");
                liniaV.style.cssText = `position:absolute; bottom:-9px; left:50%; transform:translateX(-50%); width:${gruixMini}px; height:10px; background-color:#000000; z-index:0; pointer-events:none;`;
                casella.appendChild(liniaV);
            }

            const pesaPastilla = document.createElement("span");
            //s'anumera cada peça segons la seva correcta posició a la seqüència, perquè es pugui veure millor les que s'han fallat.
            if (posSeq === 0 || posSeq === 14) {
                pesaPastilla.textContent = posSeq + 1;
            } else {
                pesaPastilla.textContent = numeracioColors[posSeq - 1];
            }
            pesaPastilla.style.cssText = `width:100%; height:100%; background-color:${sequencia15[posSeq] || "#eee"}; border:1.5px solid #000000; border-radius:3px; box-sizing:border-box; display:flex; align-items:center; justify-content:center; position:relative; z-index:2; font-family:'Inter',sans-serif; font-size:11px; font-weight:700; color:${colorNumero};`;
            casella.appendChild(pesaPastilla);
            graellaMini.appendChild(casella);
        }

        targeta.appendChild(graellaMini);
        return targeta;
    }

    pintarPregunta();
}