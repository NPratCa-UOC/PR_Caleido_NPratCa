//Funció principal del joc Gradient
function jocGradient() {
    const zonaJoc = document.getElementById("area-joc"); //On es "pintarà" el joc. L'hi diem que el "pinti" en l'element amb nom id "area-joc", que tenim a l'html. 
    if (!zonaJoc) return; //Per seguretat, si no hi ha lloc on "pintar" el joc, es surt de la funció.

    //Array dels 15 colors (filtre inicial) ordenats, des de dalt a l'esquerra fins a baix a la dreta.(La posició 0 i la 14 seran les 2 puntes fixes),
    //per guiar a l'usuari.
    const colorsInicials15 = [
        "#AD1C33", "#B4322D", "#BC4727", "#C55C20", "#CC711A",
        "#D28816", "#D99E16", "#DEB424", "#D4B72A", "#C2B12C",
        "#ADA62F", "#979D32", "#7E9337", "#688A3B", "#518040"
    ];

    //Array dels colors trampa, el filtre final, cap als quals aniran virant progressivament les 15 "pastilles de colors."
    const colorsTrampa15 = [
        "#7D3734", "#86442E", "#925428", "#9F6621", "#AC781C",
        "#BA8D17", "#C9A117", "#D7B524", "#D4B72A", "#C8B02C",
        "#B7A52F", "#A79B32", "#969037", "#87873B", "#777C40"
    ];

    const pastillesColors = colorsInicials15.map((colorInicial, i) => ({ //Amb el mètode d'arrays .map, vist i usat a l'assignatura de Programació web,
        //permet transformar cada element d'un array i "guardar" el resultat en un nou array de la mateixa longitut. (Ens estalviem crear un bucle)
        //Amb la funció fletxa, també vista i usada a Programació web, permet abreviar tot el text que s'escriu amb una funció.
        index: i, //Posició del color.
        esPunta: i === 0 || i === 14, //S'indica la posició de les puntes que seran fixes.
        colorInicial, //És el valor de l'element, el color que té cada pastilla a l'inici del joc.
        colorActual: colorInicial, //El color que té cada pastilla en tot moment i que primer tenen el color inicial.
        colorTrampa: colorsTrampa15[i] //Color del filtre final amb el qual s'aniran pintant les pastilles, progresivament, segons la seva posició.
    }));

    //Funció per barrejar a l'atzar, la llista de les pastilles de colors que no estan col·locades a l'inici del joc, menys les puntes.
    function barrejarPastilles(llista) {
        //Algoritme de Fisher Yates, recomanat per la IA Gemini per barrejar, aleatòriament. Es recórrer la llista des de l'últim element al segon.
        for (let i = llista.length - 1; i > 0; i--) {
            //Es genera un índex aleatori "j" entre 0 i "i" (ambdós inclosos).
            const j = Math.floor(Math.random() * (i + 1)); //Es barregen, aleatòriament, els colors/pastilles.

            //Es substitueixen els elements de la posició "i" i la posició "j" per aconseguir la nova llista amb els elements barrejars.
            [llista[i], llista[j]] = [llista[j], llista[i]];
        }

        //Retorna la llista barrejada.
        return llista;
    }

    //Com que l'array que tenim fins ara conté totes les 15 peces (incloses les puntes), necessitem un altre array amb les pastilles que sí que volem
    //que es barregin, perquè les puntes són estàtiques.
    const pastillesPerBarrejar = pastillesColors.slice(1, 14); //El mètode .slice(inici, final) crea un nou array amb els índex que vulguis d'un altre array.
    //Si de 20 índex només volem els tres del mig, es pot aconseguir un nou array amb només aquests 3, sense haver de tornar a especificar aquests índexs.
    //El primer valor que hi posem és on comença el primer índex que hi volem incloure. El segon valor s'hi posa l'índex següent del que hi volem incloure,
    //però aquest, realment, no s'hi inclou. En aquest cas, hi posem (1, 14), però els índexs que crearan el nou array seran de l'1 al 13.

    const pastillesAColocar = barrejarPastilles(pastillesPerBarrejar);  //Es barregen les pastilles que s'hauran de col·locar en els espais buits, perquè quan
    //es torni a obrir el joc, la col·locació sigui diferent.

    //Es crea un array de 13 forats buits on després s'hi col·locaran les peces/pastilles entre les dues puntes estàtiques.
    let espaisBuits = Array(13).fill(null); //El mètode .fill() permet canviar tots els elements de l'array per uns altres elements.
    let pesaArrossegada = null; //Es guarda, temporalment, la pastilla que s'està movent i des d'on s'ha agafat perquè pugui tornar al seu lloc si l'usuari
    //la deixa anar i no és en un dels forats/espais buits.


    //Aquesta funció calcula el canvi progressiu de color segons les pastilles que s'han col·locat. S'ha creat amb l'ajuda de Gemini.
    function actualitzacioColorsProgressiva() {
        const pecesPosades = espaisBuits.filter(Boolean).length; //La constant pecesPosades conté l'array espaisBuits on hi van apareixen i es van contabilitzant,
        //amb .length, les peces posades. El mètode .filter(Boolean) només permet que hi hagin elements que siguin "plens", que no estiguin buits ni siguin null.

        //Definim a partir de quantes pastilles posades comencen a canviar els colors progresivament.
        //Un cop posades 3 pastilles, amb la quarta comencen a canviar de colors, i amb la setena posada ja s'ha d'haver completat el canviat de tots els colors.
        let factor = 0; //L'element factor ens indica si els colors s'han canviat totalment o no. El valor 0, no s'han canviat. Amb el valor 1, s'han canviat totalment.
        if (pecesPosades >= 4 && pecesPosades < 7) {
            factor = (pecesPosades - 3) / 4; //Quan les peces/pastilles col·locades són 4, es resta entre 3 (canvis progresius que faran els colors) i es divideix entre 4.
            //A partir d'aquí donarà decimals fins a arribar a 1, quan s'arribarà al canvi de color final. Els decimals que s'obtindran a amb 4, 5 i 6 peces posades
            //són: 0.25, 0.5 i 0.75.
        } else if (pecesPosades >= 7) {
            factor = 1;
        }

        //El següen bucle s'ha fet amb l'ajuda de Gemini, ja que no es sabia molt bé com generar els diferents canvis de colors progresius. Conté comentaris del
        //mateix Gemini.
        //Es revisen totes les pastilles/peces per actualitzar-ne el "colorActual".
        for (let i = 0; i < pastillesColors.length; i++) {
            const pastilla = pastillesColors[i];

            if (factor === 0) {  //Si el factor és 0, es manté el color inicial tal qual.
                pastilla.colorActual = pastilla.colorInicial;
            } else {  //Si el factor és més gran que 0, es calcula el color intermig entre colorInicial i colorTrampa.
                let hexFinal = "#";

                //Es revisen els 3 canals del color hexadecimal ("#RRGGBB") de cada pastilla:
                //pos = 1 -> Vermell (RR), pos = 3 -> Verd (GG), pos = 5 -> Blau (BB).
                for (let pos = 1; pos <= 5; pos += 2) {
                    //S'agafen els 2 caràcters de cada canal i es pasen de base 16 (hexadecimal) a número (0..255).
                    const inici = parseInt(pastilla.colorInicial.slice(pos, pos + 2), 16);
                    const trampa = parseInt(pastilla.colorTrampa.slice(pos, pos + 2), 16);

                    //Es calcula el valor intermig segons el "factor" i s'arrodoneix a un número enter.
                    const nouCanal = Math.round(inici + (trampa - inici) * factor);

                    //Es torna a passar el número a hexadecimal (2 xifres, afegint un "0" davant si fa falta) i s'afegeix.
                    hexFinal += nouCanal.toString(16).padStart(2, "0");
                }

                //Es guarda el nou color calculat com a "colorActual" de la pastilla.
                pastilla.colorActual = hexFinal;
            }
        }
    }

    //Funció que pinta/dibuixa el joc a l'àrea del joc cada cop que hi ha un canvi, com col·locar una pastilla en un dels llocs buits.
    function pintarJoc() {
        //Es comprova el colorActual de totes les pastilles segons les que hi ha col·locades.
        actualitzacioColorsProgressiva();
        //Es va esborrant la pantalla i després es torna a pintar per evitar duplicats, per exemple, que col·loquem una pastilla en un espai buit, però es segueix
        //veient on estava abans, també.
        zonaJoc.innerHTML = "";

        //Es crea un contenidor nou i principal on es pinta el joc. Es crea a dins de la funció perquè, per evitar duplicats, es buida zonaJoc a cada canvi
        //i després es torna a generar net, sense res que no hi hagi de ser.
        const escena = document.createElement("div");
        escena.style.cssText = "display:flex; flex-direction:column; gap:20px; width:100%; align-items:center;"; //S'aplica el CSS per col·locar-lo on toca i com toca.

        //L'ordre que haurà de seguir el degradat de la graella:
        const ordreVisualGraella = [
            0, 1, 2, 3, 4,
            9, 8, 7, 6, 5,
            10, 11, 12, 13, 14
        ];

        //Contenidor on es dibuixarà la graella amb les diferents pastilles i les línies que marquen la direcció de col·locació.
        const graellaDegradat = document.createElement("div");
        graellaDegradat.style.cssText = "display:grid; grid-template-columns:repeat(5, 58px); gap:40px 45px; align-items:center; justify-items:center; position:relative;";

        const gruixLiniaGuia = 3; //Constant del gruix que tindran les línies guia.
        const ampleLiniaGuia = 30; //Constant de l'amplada de les línies guia horitzontals.
        //////////////////////////////
        //Es crea un bucle per col·locar totes les pastilles i les línies guia en la seva posició correcte.
        for (let posicioGraella = 0; posicioGraella < ordreVisualGraella.length; posicioGraella++) {
            const sequenciaDeg = ordreVisualGraella[posicioGraella]; //Aquesta constant és la seqüència que hauria de seguir el degradat.

            //Es crea el contenidor d'una pastilla/peça individual de la graella on s'hi posaran les pastilles de colors i hi haurà les línies guia.
            const casella = document.createElement("div");
            casella.style.cssText = "position:relative; width:70px; height:50px; display:flex; align-items:center; justify-content:center; background-color: #ffffff;";

            //Es calcula en quina de les 5 columnes i 3 files anirà.
            const col = posicioGraella % 5;
            const fila = Math.floor(posicioGraella / 5); //Amb la funció Math.floor() s'arrodoneix el resultat obtingut cap avall (p. ex. 2,8 = 2)

            //Es creen les línies guies de les files horitzontals i es connecten les caselles de la mateixa fila seguint el sentit del recorregut establert.
            if (fila === 0 && col < 4) {
                //Fila 0 (esquerra a dreta): línia a la dreta fins a la columna 3.
                const liniaH = document.createElement("span");
                liniaH.style.cssText = `position:absolute; right:-27px; top:50%; transform:translateY(-50%); width:${ampleLiniaGuia}px; height:${gruixLiniaGuia}px; background:#000; z-index:0; pointer-events:none;`;
                casella.appendChild(liniaH);
            } else if (fila === 1 && col > 0) {
                //Fila 1 (dreta a esquerra): línia a l'esquerra a partir de la columna 1.
                const liniaH = document.createElement("span");
                liniaH.style.cssText = `position:absolute; left:-27px; top:50%; transform:translateY(-50%); width:${ampleLiniaGuia}px; height:${gruixLiniaGuia}px; background:#000; z-index:1; pointer-events:none;`;
                casella.appendChild(liniaH);
            } else if (fila === 2 && col < 4) {
                // Fila 2 (esquerra a dreta): línia a la dreta fins a la columna 3.
                const liniaH = document.createElement("span");
                liniaH.style.cssText = `position:absolute; right:-27px; top:50%; transform:translateY(-50%); width:${ampleLiniaGuia}px; height:${gruixLiniaGuia}px; background:#000; z-index:1; pointer-events:none;`;
                casella.appendChild(liniaH);
            }

            //Es creen les línies guies verticals
            if (fila === 0 && col === 4) {
                //Connexió vertical a la dreta entre la fila 0 i la fila 1.
                const liniaV = document.createElement("span");
                liniaV.style.cssText = `position:absolute; bottom:-15px; left:50%; transform:translateX(-50%); width:${gruixLiniaGuia}px; height:16px; background:#000; z-index:0; pointer-events:none;`;
                casella.appendChild(liniaV);
            } else if (fila === 1 && col === 0) {
                //Connexió vertical a l'esquerra entre la fila 1 i la fila 2.
                const liniaV = document.createElement("span");
                liniaV.style.cssText = `position:absolute; bottom:-15px; left:50%; transform:translateX(-50%); width:${gruixLiniaGuia}px; height:16px; background:#000; z-index:0; pointer-events:none;`;
                casella.appendChild(liniaV);
            }

            //Es crea la forma visible de la pastilla, la que també indicarà, visiblement, on col·locar-les a la graella.
            const pesaPastilla = document.createElement("div");
            pesaPastilla.style.cssText = "width:100%; height:100%; border:2px solid #000000; border-radius:4px; box-sizing:border-box; display:flex; align-items:center; justify-content:center; position:relative; z-index:2;";

            if (sequenciaDeg === 0 || sequenciaDeg === 14) {
                //Les dues puntes (índexs 0 i 14) són fixes: agafem el seu colorActual directament de "pastillesColors".
                pesaPastilla.style.backgroundColor = pastillesColors[sequenciaDeg].colorActual;
            } else {
                //Els espais del mig corresponen als índex de l'1 al 13, però com que espaisBuits els seus índex van del 0 al 12, es resta una posició per poder posar-los
                //en el lloc correcte.
                const indexForat = sequenciaDeg - 1;
                const pesaPosada = espaisBuits[indexForat]; //El l'espai buit guarda si hi ha una peça o si no hi ha res.

                //Es va demanar a Gemini que les peces es poguessin moure i canviar-se de lloc si s'ocupava el seu espai amb una altra peça/pastilla.
                if (pesaPosada) {
                    //Si el forat ja està ocupat, s'hi col·loca la nova peça i l'altra es desplaça a un lloc buit o, si estan tots plens, al lloc d'on ha sortit la que
                    //es volia moure de lloc. Un cop posades, les peces es poden seguir movent.
                    pesaPastilla.style.backgroundColor = pesaPosada.colorActual;
                    pesaPastilla.draggable = true;
                    pesaPastilla.style.cursor = "grab"; //Cursor amb forma de mà.
                    pesaPastilla.addEventListener("dragstart", () => {
                        pesaArrossegada = { origen: "forat", index: indexForat, pesa: pesaPosada };
                    });
                } else {
                    pesaPastilla.style.backgroundColor = "#f5f5f5";
                }

                //Aquesta funció dona permís per deixar anar una peça ("drop") damunt d'una pesaPastilla.
                pesaPastilla.addEventListener("dragover", (e) => {
                    e.preventDefault();
                });

                //La funció que deixa anar una peça a sobre d'una altre en els espais corresponents i permet intercanviar-ne les posicions a la graella.
                pesaPastilla.addEventListener("drop", (e) => {
                    e.preventDefault();
                    if (!pesaArrossegada) return;

                    if (pesaArrossegada.origen === "externa") {
                        //Si el forat ja està ocupat, guardem la peça que es desplaça.
                        const pesaAnterior = espaisBuits[indexForat];
                        espaisBuits[indexForat] = pesaArrossegada.pesa; //Es col·loca la pastilla nova dins dels forat.
                        pastillesAColocar.splice(pesaArrossegada.index, 1); //Es treu la pastilla nova de la llista de disponibles per col·locar.

                        //Si n'hi havia una altra abans, la tornem a pastillesAColocar perquè no es perdi.
                        if (pesaAnterior) {
                            pastillesAColocar.push(pesaAnterior);
                        }
                    } else if (pesaArrossegada.origen === "forat") {
                        //Si la pastilla ve d'un altre forat, i el nou ja està ocupat, s'intercanvien les posicions.
                        const indexOrigen = pesaArrossegada.index;
                        const pesaDesti = espaisBuits[indexForat];
                        espaisBuits[indexForat] = pesaArrossegada.pesa;
                        espaisBuits[indexOrigen] = pesaDesti || null;
                    }

                    //Es neteja la peça arrossegada i es torna a pintar el joc amb el nou estat.
                    pesaArrossegada = null;
                    pintarJoc();
                });
            }

            //S'afegeix la pesaPastilla dins la casella i la casella dins la graellaDegradat.
            casella.appendChild(pesaPastilla);
            graellaDegradat.appendChild(casella);
        }

        //Es crea un contenidor nou on es posaran les peces que estiguin disponibles per col·locar a la graella.
        const safataExterna = document.createElement("div");
        safataExterna.style.cssText = "display:flex; flex-wrap:wrap; gap:15px; justify-content:center; max-width:600px; padding-top:30px;";

        safataExterna.addEventListener("dragover", (e) => e.preventDefault());
        safataExterna.addEventListener("drop", (e) => {
            e.preventDefault();
            //Per no duplicar cap peça a dins de la safata, si no hi ha cap peça arrosegada o que vingui de fora de la safata, no es farà res.
            if (!pesaArrossegada || pesaArrossegada.origen !== "forat") {
                return;
            }
            espaisBuits[pesaArrossegada.index] = null; //Es buida l'espai de la graella d'on s'ha tret la peça.
            pastillesAColocar.push(pesaArrossegada.pesa); //Es torna a afegir la peça a la safata, pendent de tornar a col·locar.
            pesaArrossegada = null;
            pintarJoc();
        });

        //Amb el bucle es comproven totes les peces de la safata que encara queden per col·locar a la graella.
        for (let idx = 0; idx < pastillesAColocar.length; idx++) {
            const pesa = pastillesAColocar[idx];

            //Es creen les pastilles de la safata.
            const pesaSafata = document.createElement("div");
            pesaSafata.draggable = true;
            pesaSafata.style.cssText = `width:70px; height:50px; background:${pesa.colorActual}; border:2px solid #000; border-radius:4px; cursor:grab; box-sizing:border-box;`;

            //Quan s'arrossega una peça, es guarda d'on surt i quin índex té a pastillesAColocar.
            pesaSafata.addEventListener("dragstart", () => {
                pesaArrossegada = { origen: "externa", index: idx, pesa: pesa };
            });

            //S'afegeix la peça dins de la safata.
            safataExterna.appendChild(pesaSafata);
        }

        escena.appendChild(graellaDegradat);
        escena.appendChild(safataExterna);

        //Amb un bucle es comprova si tots els 13 espais de "espaisBuits" estan plens.
        let totsPlens = true;
        for (let i = 0; i < espaisBuits.length; i++) {
            if (!espaisBuits[i]) {
                totsPlens = false;
                break;
            }
        }

        //Si tots els esplais estan plens, apareixerà un botó que ens permetrà continuar, passar de pantalla.
        if (totsPlens) {
            const botoContinuarJoc = document.createElement("button");
            botoContinuarJoc.type = "button";
            botoContinuarJoc.textContent = "CONTINUAR";
            botoContinuarJoc.style.cssText = "padding:10px 22px; font-family:'Inter',sans-serif; font-size: 20px; font-weight:700; cursor:pointer; background-color: #000000; color: #ffffff; border: 5px solid black;";

            //Quan es clica CONTINUAR, es guarda un resum de la partida i es canvia de pantalla.
            botoContinuarJoc.addEventListener("click", () => {
                const colocacioColorsInicials = [];
                const colocacioColorsFinals = [];
                const numeracioColors = [];

                //Es guarden els colors inicials i finals de les 13 peces col·locades a espaisBuits en nous arrays i la numeració dels colors correcta.
                for (let i = 0; i < espaisBuits.length; i++) {
                    colocacioColorsInicials.push(espaisBuits[i].colorInicial);
                    colocacioColorsFinals.push(espaisBuits[i].colorActual);
                    numeracioColors.push(espaisBuits[i].index + 1);
                }

                //S'agrupa tot el resum de la partida en un objecte.
                const resultatPartida = {
                    repte: "gradientGame",
                    puntaIniciOriginal: pastillesColors[0].colorInicial,
                    puntaFinalOriginal: pastillesColors[14].colorInicial,
                    puntaIniciFinal: pastillesColors[0].colorActual,
                    puntaFinalFinal: pastillesColors[14].colorActual,
                    colocacioColorsInicials,
                    colocacioColorsFinals,
                    numeracioColors
                };

                //Es guarda el resum en format text JSON a sessionStorage del navegador, perquè duri mentre la pestanya estigui oberta.
                sessionStorage.setItem("gradient_ultim_resultat", JSON.stringify(resultatPartida));
                pantallaEnhorabona(zonaJoc, resultatPartida);
            });

            //S'afegeix el botó per continuar i anar a la següent pantalla.
            escena.appendChild(botoContinuarJoc);
        }

        zonaJoc.appendChild(escena);
    }

    //Pantalla d'enorabona per completar el repte dins de la zona de joc.
    function pantallaEnhorabona(zona, dadesPartida) {
        zona.innerHTML = ""; //S'elimina tot el contingut de l'àrea de joc.

        //Es crea un contenidor nou per col·locar els elements de la pantalla d'Enorabona.
        const contenidorEnorabona = document.createElement("div");
        contenidorEnorabona.style.cssText = "display:flex; flex-direction:column; align-items:center; gap:35px; text-align:center;";

        const titol2 = document.createElement("h3");
        titol2.textContent = "Enhorabona!";
        titol2.style.cssText = "font-size: 30px; font-weight: 700";
        titol2.style.margin = "0";

        const titol = document.createElement("h2");
        titol.textContent = "Repte completat!";
        titol.style.cssText = "font-size: 43px; font-weight: 900";
        titol.style.margin = "0";

        const text = document.createElement("p");
        text.textContent = "Has col·locat totes les peces. Gràcies per jugar.";
        text.style.cssText = "font-size: 20px; font-weight: 600";
        text.style.margin = "0";

        const botoSeguentPreguntes = document.createElement("button");
        botoSeguentPreguntes.type = "button";
        botoSeguentPreguntes.textContent = "CONTINUAR";
        botoSeguentPreguntes.style.cssText = "padding:10px 22px; margin-top: 20px; font-family:'Inter',sans-serif; font-size: 20px; font-weight:700; cursor:pointer; background-color: #131313; color: #ffffff; border: 5px solid black;";
        botoSeguentPreguntes.addEventListener("click", () => {
            anarAPreguntes();
        });

        //Quan es clica al botó CONTINUAR de la pantalla final, es canvia de pantalla i va a la de la pregunta.
        function anarAPreguntes() {
            if (typeof pantallaPreguntes === "function") {
                pantallaPreguntes(zona, dadesPartida.repte, dadesPartida);
            } else {
                window.location.href = `joc.html?repte=${dadesPartida.repte}&fase=preguntes`;
            }
        }

        contenidorEnorabona.appendChild(titol2);
        contenidorEnorabona.appendChild(titol);
        contenidorEnorabona.appendChild(text);
        contenidorEnorabona.appendChild(botoSeguentPreguntes);
        zona.appendChild(contenidorEnorabona);
    }

    pintarJoc();
}