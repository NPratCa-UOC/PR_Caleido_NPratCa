//Funció principal del joc Troba'm!
function jocTrobam(contenidor) {
    const zonaJoc = contenidor || document.getElementById("area-joc");
    if (!zonaJoc) return; //Per seguretat, si no existeix el contenidor, es surt de la funció.

    const totalNivells = 10; //Total de pantalles/nivells que té el joc.
    const files = 10; //Files de la graella.
    const columnes = 20; //Columnes de la graella.
    const totalCaselles = files * columnes; //Són 200 peces en total, per dificultar una mica la cerca.

    //Color de fons: un blau una mica verdós fosquet, perquè a vegades els colors els veuen més apagats i són una mica més difícils de diferenciar.
    //Com que de fons només és un color, Gemini recomana escriure el codi del color en format RGB, perquè quan es calculin els valors per aconseguir
    //el canvi progresiu del color accent, sigui més fàcil acostar-lo al color del fons. Això també facilita no haver de buscar i posar tots els codis de color de
    //cada variació.
    const fonsRGB = { r: 78, g: 115, b: 150 }; // #4E7396

    //Color accent inicial (nivell 1): un groc vistós, que destaqui al principi.
    const accentInicialRGB = { r: 228, g: 199, b: 50 }; // #e4c732

    let nivellActual = 1; //Es comença pel nivell 1.
    let posicioAccent = -1; //Aquí es guardarà la posició de la peça accent. Ara, el valor es posa -1 perquè encara no s'ha començat el joc i no es sap on es col·locarà.
        //Com que en número de caselles, en aquest cas, va del 0 al 199, per això es posa -1, perquè encara no està en cap de la graella.

    //Funció que passa un objecte { r, g, b } a text "rgb(r, g, b)", al codi de color específic.
    function aRGB(color) {
        return `rgb(${color.r}, ${color.g}, ${color.b})`;
    }

    //Amb aquesta funció es calcula el color de la peça accent segons el nivell (1 a 10). A cada nivell es va apropant més al color del fons, però sense arribar
    //a ser-ne exactament igual.
    function calcularColorAccent(nivell) {
        //Es va del nivell 1 (progrés = 0) fins al nivell 10. El progrés de canvi es limita a 0.90 perquè no arribi a ser igual al fons, que encara es pugui identificar.
        const progres = ((nivell - 1) / (totalNivells - 1)) * 0.90;

        const r = Math.round(accentInicialRGB.r + (fonsRGB.r - accentInicialRGB.r) * progres);
        const g = Math.round(accentInicialRGB.g + (fonsRGB.g - accentInicialRGB.g) * progres);
        const b = Math.round(accentInicialRGB.b + (fonsRGB.b - accentInicialRGB.b) * progres);

        return { r, g, b };
    }

    //Es tria una posició aleatòria del color accent, diferent de l'anterior, en cada nivell si és possible.
    function triarNovaPosicioAccent() {
        let novaPosAccent = Math.floor(Math.random() * totalCaselles);

        //Si surt en el mateix lloc que abans, es torna a calcular per aconseguir-ne un altre.
        if (totalCaselles > 1) {
            while (novaPosAccent === posicioAccent) {
                novaPosAccent = Math.floor(Math.random() * totalCaselles);
            }
        }

        posicioAccent = novaPosAccent;
    }

    //Funció que pinta el nivell actual dins la zona/àrea de joc.
    function pintarNivell() {
        zonaJoc.innerHTML = ""; //Es neteja l'àrea de joc abans de tornar a pintar.

        triarNovaPosicioAccent();//Es tria una nova posició aleatòria de la peça accent pel nou nivell.

        //Es passa els colors amb format objecte a text (codi) perquè es puguin aplicar com a estil CSS.
        const codiColorFons = aRGB(fonsRGB);
        const codiColorAccent = aRGB(calcularColorAccent(nivellActual));

        //Es crea un contenidor nou i principal on es pinta el joc.
        const escena = document.createElement("div");
        escena.style.cssText = "display:flex; flex-direction:column; width:100%; height:100%; min-height:420px; gap:15px; box-sizing:border-box; background-color: #000000;";

        //Capçalera superior on hi ha la informació sobre del nivell actual.
        const capcalera = document.createElement("div");
        capcalera.style.cssText = "display:flex; justify-content:space-between; align-items:center; width:100%; flex-shrink:0; margin:10px 5px 0 40px";

        const textNivell = document.createElement("p");
        textNivell.textContent = `Nivell ${nivellActual} de ${totalNivells}`;
        textNivell.style.cssText = "margin:0; font-family:'Inter',sans-serif; font-size:20px; font-weight:700; color: #ffffff;";

        capcalera.appendChild(textNivell);
        escena.appendChild(capcalera);

        //Es crea el contenidor graella, que és on anirà tot el mosaic de peces. Ocupa tot l'ample possible i tot l'alt restant dins l'àrea de joc.
        const graella = document.createElement("div");
        graella.style.cssText = `display:grid; grid-template-columns:repeat(${columnes}, 1fr); grid-template-rows:repeat(${files}, 1fr); gap:4px; width:100%; flex:1; min-height:320px; box-sizing:border-box;`;
            //Els elements de la graella estan poc separats perquè sigui una mica més dificil identificar el color accent.
        
        //Amb el bucle for es creen les 200 caselles de la graella.
        for (let i = 0; i < totalCaselles; i++) {
            const pessa = document.createElement("button"); 
            pessa.type = "button"; //La peça accent es considera de tipus botó.

            const esAccent = (i === posicioAccent);

            pessa.style.cssText = `width:100%; height:100%; padding:0; border:1px solid rgba(0,0,0,0.25); cursor:pointer; background-color:${esAccent ? codiColorAccent : codiColorFons};`;
                //Pel color de fons de la peça, si és la peça accent, es posa el color accent calculat; sinó, el color de fons.

            pessa.addEventListener("click", () => {
                if (esAccent) { //Si la peça clicada és l'accent...
                    if (nivellActual < totalNivells) { //Si s'ha clicat la peça correcta, la del color accent, es passa de nivell.
                        nivellActual++;
                        pintarNivell();
                    } else { //Si s'han completat tots els nivells, es canvia de pantalla i es va a la pantalla d'Enorabona.
                        contenidorEnhorabonaTrobam();
                    }
                } else { //Si s'ha clicat una peça del fons s'ha fallat el nivell.
                    pantallaNoPassaRes(); //I es canvia la pantalla a una de "consol", que et permetrà tornar a jugar o continuar.
                }
            });

            graella.appendChild(pessa);
        }

        escena.appendChild(graella);
        zonaJoc.appendChild(escena);
    }

    //Funció per crear la pantalla de "consol" quan es falla un nivell.
    function pantallaNoPassaRes() {
        zonaJoc.innerHTML = "";

        const caixa = document.createElement("div");
        caixa.style.cssText = "display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px; width:100%; height:100%; min-height:320px; text-align:center;";

        const titol = document.createElement("h2");
        titol.textContent = "No passa res!";
        titol.style.cssText = "margin:0; font-family:'Inter',sans-serif; font-size:32px; font-weight:800;";

        const text = document.createElement("p");
        text.textContent = `Has fallat al nivell ${nivellActual}. Pots tornar-ho a intentar o continuar.`;
        text.style.cssText = "max-width:600px; font-size:20px; font-weight:600;";

        const botons = document.createElement("div");
        botons.style.cssText = "display:flex; gap:20px; flex-wrap:wrap; justify-content:center; margin-top:10px;";

        const botoReintentar = document.createElement("button");
        botoReintentar.type = "button";
        botoReintentar.textContent = "Tornar a intentar";
        botoReintentar.style.cssText = "padding:10px 20px; font-family:'Inter',sans-serif; font-size:20px; font-weight:700; cursor:pointer; background-color: #ffffff; color: #131313; border:5px solid #000;";
        botoReintentar.addEventListener("click", () => {
            //Es torna a començar des del nivell 1.
            nivellActual = 1;
            pintarNivell();
        });

        const botoContinuar = document.createElement("button");
        botoContinuar.type = "button";
        botoContinuar.textContent = "Continuar";
        botoContinuar.style.cssText = "padding:10px 20px; font-family:'Inter',sans-serif; font-size:20px; font-weight:700; cursor:pointer; background-color: #000000; color: #ffffff; border:5px solid #000;";
        botoContinuar.addEventListener("click", () => {
            //Es va a la pantalla de la pregunta comuna.
            anarAPreguntes();
        });

        botons.appendChild(botoReintentar);
        botons.appendChild(botoContinuar);

        caixa.appendChild(titol);
        caixa.appendChild(text);
        caixa.appendChild(botons);
        zonaJoc.appendChild(caixa);
    }

    //Funció per crear la pantalla d'Enhorabona quan es superen tots els nivells.
    function contenidorEnhorabonaTrobam() {
        zonaJoc.innerHTML = "";

        const caixa = document.createElement("div");
        caixa.style.cssText = "display:flex; flex-direction:column; align-items:center; gap:35px; text-align:center;";

        const subtitol = document.createElement("h3");
        subtitol.textContent = "Enhorabona!";
        subtitol.style.cssText = "margin:0; font-family:'Inter',sans-serif; font-size:30px; font-weight:700;";

        const titol = document.createElement("h2");
        titol.textContent = "Repte completat!";
        titol.style.cssText = "margin:0; font-family:'Inter',sans-serif; font-size:49px; font-weight:900;";

        const text = document.createElement("p");
        text.textContent = "Has superat els 10 nivells. Gràcies per jugar.";
        text.style.cssText = "max-width:600px; font-size:20px; font-weight:600;";

        const botoContinuar = document.createElement("button");
        botoContinuar.type = "button";
        botoContinuar.textContent = "CONTINUAR";
        botoContinuar.style.cssText = "padding:10px 20px; font-family:'Inter',sans-serif; font-size:20px; font-weight:700; cursor:pointer; background-color: #000000; color: #ffffff; border:5px solid #000;";
        botoContinuar.addEventListener("click", () => {
            anarAPreguntes();
        });

        caixa.appendChild(subtitol);
        caixa.appendChild(titol);
        caixa.appendChild(text);
        caixa.appendChild(botoContinuar);
        zonaJoc.appendChild(caixa);
    }

    //Quan es clica al botó CONTINUAR de la pantalla d'enhorabona i a la de "consol", es canvia de pantalla i va a la de la pregunta.
    function anarAPreguntes() {
        if (typeof pantallaPreguntes === "function") {
            pantallaPreguntes(zonaJoc, "trobamGame", null);
        } else {
            window.location.href = "joc.html?repte=trobamGame&fase=preguntes";
        }
    }

    pintarNivell();
}