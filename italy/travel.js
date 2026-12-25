const travelScenes = [
  ["Train station", "FIRENZE", "In stazione", "Ticket agent", [
    ["Where is platform four?", "Dov’è il binario quattro?", "The train is late.", "Il treno è in ritardo.", "Is this seat free?", "Questo posto è libero?", "Just ahead, on the right.", "È più avanti, a destra."],
    ["I’d like a return ticket.", "Vorrei un biglietto di andata e ritorno.", "I’d like a one-way ticket.", "Vorrei un biglietto di sola andata.", "Where is the exit?", "Dov’è l’uscita?", "For what date?", "Per quale data?"],
    ["Do I have to change trains?", "Devo cambiare treno?", "When does the train leave?", "Quando parte il treno?", "Where is the ticket office?", "Dov’è la biglietteria?", "Yes, in Bologna.", "Sì, a Bologna."],
    ["Is the train running on time?", "Il treno è in orario?", "Is the train cancelled?", "Il treno è soppresso?", "Is this the train to Rome?", "È il treno per Roma?", "It’s ten minutes late.", "Ha dieci minuti di ritardo."],
    ["Where can I validate my ticket?", "Dove posso convalidare il biglietto?", "Can I buy a ticket here?", "Posso comprare un biglietto qui?", "Where is the station?", "Dov’è la stazione?", "At the machine next to the platform.", "Alla macchinetta accanto al binario."],
    ["Is this seat reserved?", "Questo posto è prenotato?", "Is this seat free?", "Questo posto è libero?", "Is the train full?", "Il treno è pieno?", "Yes, it’s reserved.", "Sì, è prenotato."]
  ]],
  ["Hotel", "VENEZIA", "In albergo", "Receptionist", [
    ["I have a reservation.", "Ho una prenotazione.", "I’m looking for the station.", "Sto cercando la stazione.", "I need a taxi.", "Mi serve un taxi.", "In whose name?", "A che nome?"],
    ["Is breakfast included?", "La colazione è inclusa?", "Is the room ready?", "La camera è pronta?", "Is there an elevator?", "C’è un ascensore?", "Yes, from seven to ten.", "Sì, dalle sette alle dieci."],
    ["What time do I need to leave the room?", "A che ora devo lasciare la camera?", "What time is breakfast?", "A che ora è la colazione?", "Where is my room?", "Dov’è la mia camera?", "By eleven.", "Entro le undici."],
    ["Can I leave my luggage here?", "Posso lasciare il bagaglio qui?", "Can I pay by card?", "Posso pagare con la carta?", "Can I open the window?", "Posso aprire la finestra?", "Of course, here at reception.", "Certo, qui alla reception."],
    ["What’s the Wi-Fi password?", "Qual è la password del Wi-Fi?", "Where is the elevator?", "Dov’è l’ascensore?", "What’s the room number?", "Qual è il numero della camera?", "It’s written on the card.", "È scritta sulla scheda."],
    ["Could you call me a taxi?", "Può chiamarmi un taxi?", "Could you show me the room?", "Può mostrarmi la camera?", "Can I pay now?", "Posso pagare ora?", "Of course. Where are you going?", "Certo. Dove va?"]
  ]],
  ["Restaurant", "ROMA", "Al ristorante", "Server", [
    ["A table for two, please.", "Un tavolo per due, per favore.", "The bill, please.", "Il conto, per favore.", "A glass of water, please.", "Un bicchiere d’acqua, per favore.", "This way, please.", "Da questa parte, per favore."],
    ["Could I see the menu?", "Posso vedere il menù?", "Can I pay by card?", "Posso pagare con la carta?", "Could I sit outside?", "Posso sedermi fuori?", "Of course, here it is.", "Certo, eccolo."],
    ["Do you have any vegetarian dishes?", "Avete piatti vegetariani?", "Do you have sparkling water?", "Avete acqua frizzante?", "Do you have a table outside?", "Avete un tavolo fuori?", "Yes, we have grilled vegetables.", "Sì, abbiamo verdure grigliate."],
    ["Does this dish contain nuts?", "Questo piatto contiene frutta a guscio?", "Is this dish spicy?", "Questo piatto è piccante?", "Is this dish served cold?", "Questo piatto si serve freddo?", "I’ll check with the kitchen.", "Chiedo in cucina."],
    ["I’d like still water.", "Vorrei acqua naturale.", "I’d like sparkling water.", "Vorrei acqua frizzante.", "I’d like a coffee.", "Vorrei un caffè.", "A small bottle or a large one?", "Una bottiglia piccola o grande?"],
    ["Can we pay separately?", "Possiamo pagare separatamente?", "Can we order now?", "Possiamo ordinare ora?", "Can we sit inside?", "Possiamo sederci dentro?", "Yes, of course.", "Sì, certo."]
  ]]
];

for (const entry of [
  "e=and", "undici=eleven", "dov’=where", "quattro=four", "ritardo=delay", "posto=seat; place", "libero=free; available",
  "avanti=ahead", "destra=right", "andata=outbound trip", "ritorno=return", "sola=only",
  "data=date", "bologna=Bologna", "roma=Rome", "biglietteria=ticket office", "orario=schedule; on time in ‘in orario’",
  "soppresso=cancelled", "dieci=ten", "convalidare=to validate", "macchinetta=machine", "accanto=next to",
  "prenotato=reserved", "pieno=full", "prenotazione=reservation", "serve=is needed; is served", "taxi=taxi",
  "nome=name", "colazione=breakfast", "inclusa=included", "camera=room", "pronta=ready",
  "c’=there", "ascensore=elevator", "dalle=from the", "sette=seven", "alle=at; until the",
  "lasciare=to leave", "mia=my", "entro=by; within", "pagare=to pay", "con=with", "carta=card",
  "aprire=to open", "finestra=window", "reception=reception", "qual=what; which", "password=password",
  "wi=Wi (in Wi-Fi)", "fi=Fi (in Wi-Fi)", "numero=number", "della=of the", "scritta=written", "scheda=card",
  "chiamarmi=call for me", "mostrarmi=show me", "conto=bill", "bicchiere=glass", "vedere=to see",
  "menù=menu", "sedermi=to sit down", "fuori=outside", "eccolo=here it is", "piatti=dishes",
  "vegetariani=vegetarian", "frizzante=sparkling", "verdure=vegetables", "grigliate=grilled",
  "piatto=dish", "contiene=contains", "frutta=fruit; used with ‘a guscio’ for nuts", "guscio=shell",
  "piccante=spicy", "chiedo=I’ll ask", "in=in; at", "cucina=kitchen", "naturale=still (water)",
  "bottiglia=bottle", "piccola=small", "o=or", "grande=large", "possiamo=can we",
  "separatamente=separately", "sederci=to sit down", "dentro=inside"
]) {
  const [word, meaning] = entry.split('=');
  glossary.set(word, meaning);
}
