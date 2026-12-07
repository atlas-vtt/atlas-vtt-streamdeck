/** Italian terminology follows the Atlas VTT 0.18.0 locale. */
const italian: Readonly<Record<string, string>> = {
  'Bring back': 'Riprendi',
  'Stop all': 'Ferma tutto',
  'Play': 'Riproduci',
  'Pause': 'Pausa',
  'Next track': 'Traccia successiva',
  'Previous': 'Precedente',
  'Shuffle': 'Casuale',
  'Repeat all': 'Ripeti tutto',
  'Repeat one': 'Ripeti traccia',
  'Repeat off': 'Ripetizione off',
  'Unmute': 'Riattiva audio',
  'Mute music': 'Silenzia musica',
  'End combat': 'Termina combattimento',
  'Start combat': 'Inizia combattimento',
  'Roll initiative': 'Tira iniziativa',
  'Present map': 'Mostra mappa',
  'Unfreeze': 'Sblocca visuale',
  'Freeze camera': 'Blocca visuale',
  'Reveal the map': 'Rivela mappa',
  'Hide the map': 'Nascondi mappa',
  'Take back': 'Ritira',
  'Show image': 'Mostra immagine',
  'Rolls shown': 'Tiri visibili',
  'Rolls hidden': 'Tiri nascosti',
  'Choose': 'Scegli',
  'a mood': 'un’atmosfera',
  'a roll': 'un tiro',
  'Not here': 'Assente',
  'on this map': 'su questa mappa',
  'Master': 'Volume generale',
  'Music': 'Musica',
  'Ambience': 'Suoni d’ambiente',
  'No music': 'Niente musica',
  'No layers': 'Nessun livello',
  'Not paired': 'Non abbinato',
  'Connected to Atlas.': 'Connesso ad Atlas.',
  'Atlas is running. Press Pair with Atlas, then allow it in Obsidian.': 'Atlas è attivo. Premi Abbina ad Atlas e conferma in Obsidian.',
  'Switch to Obsidian and allow the Stream Deck there.': 'Passa a Obsidian e autorizza lo Stream Deck.',
  'Atlas is not reachable. Start Obsidian, and switch on Settings → Atlas VTT → Stream Deck → Control Atlas from a Stream Deck.': 'Atlas non è raggiungibile. Avvia Obsidian e attiva il controllo da Stream Deck in Impostazioni → Atlas VTT → Stream Deck.',
  'Paired. Your keys now control Atlas.': 'Abbinamento completato. Ora i tasti controllano Atlas.',
  'Atlas did not allow it. Press Pair with Atlas to ask again.': 'Atlas ha rifiutato l’abbinamento. Premi Abbina ad Atlas per riprovare.',
  'Atlas is already asking. Answer the prompt in Obsidian.': 'C’è già una richiesta di abbinamento. Rispondi in Obsidian.',
  'Atlas is not reachable.': 'Atlas non è raggiungibile.',
  'Connected, but sound is not ready in Atlas yet.': 'Connesso, ma l’audio di Atlas non è ancora pronto.',
};

export type Language = 'en' | 'it';
let language: Language = 'en';

export function setLanguage(next: Language): void {
  language = next;
}

export function t(text: string): string {
  return language === 'it' && Object.hasOwn(italian, text) ? italian[text] : text;
}
