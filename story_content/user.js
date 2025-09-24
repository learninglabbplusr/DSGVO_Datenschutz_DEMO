window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script435 = function()
{
  $('input').attr("maxlength",1)
}

window.Script436 = function()
{
  //// The name of the created pdf file: ///////////////////////
let pdfName = "Teilnahmebescheinigung_DSGVO.pdf";

//// the webobjects start file, must be "index.html: /////////
let certFileName = "index.html";

//// articulates player object ///////////////////////////////
let player = GetPlayer();

//// the user´s name from the input field variable ///////////
let rawUserName = player.GetVar("inputName");

// ---- sanitize username for filename ----
function sanitizeFileName(name) {
    return name
        .normalize("NFD")                    // zerlegt Umlaute
        .replace(/[\u0300-\u036f]/g, "")     // entfernt diakritische Zeichen
        .replace(/ß/g, "ss")                 // ß → ss
        .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
        .replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue")
        .replace(/[^a-zA-Z0-9]/g, "_")       // alles Nicht-Alphanumerische → _
        .replace(/_+/g, "_")                 // mehrere Unterstriche → einer
        .replace(/^_+|_+$/g, "");            // Unterstriche am Anfang/Ende entfernen
}

let userName = rawUserName.trim();
let safeUserName = sanitizeFileName(userName);

// ---- pdf name now includes username ----
pdfName = `Teilnahmebescheinigung_DSGVO_${safeUserName}.pdf`;

//// create current date text ////////////////////////////////
let date = new Date();
let day = date.getDate();
let month = date.getMonth() + 1;
let year = date.getFullYear();
let dateString = day + "." + month + "." + year;

//// all iFrames of final running application ////////////////
let iFrames = document.getElementsByTagName("iframe");

//// search for iFrame that starts with "index.html //////////
for (let i = 0; i < iFrames.length; i++) {
	let src = iFrames[i].getAttribute('src');
	if (src.indexOf(certFileName) > -1) {
	
		// iFrame found, now send message to it
	 	iFrames[i].contentWindow.postMessage({
	 		"pdfName": pdfName,
	 		"userName": userName,
	 		"date": dateString
	 	}, "*");
	}
}
}

window.Script437 = function()
{
  let player = GetPlayer();
let userName = player.GetVar("inputName");

player.SetVar("inputName", userName);
}

};
