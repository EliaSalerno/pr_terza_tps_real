/*
  INDICE DEL SITO
  Tutta la struttura del sito (gruppi, categorie, documenti, collegamenti) è definita qui.
  Per aggiungere un nuovo argomento:
    1. inserire il file HTML (e il PDF, se presente) nella cartella opportuna;
    2. aggiungere un oggetto in "documenti" della sezione giusta (o una nuova sezione).
  Campi di una sezione:
    gruppo         -> id del gruppo in "GRUPPI" (teoria oppure attivita)
    categoria      -> sottocategoria mostrata sotto il titolo del gruppo
    etichetta      -> etichetta breve mostrata sulla card
    breve          -> testo in poche parole mostrato sulla card dell'indice
    approfondimento-> testo della scheda che si apre cliccando la card
    nota           -> avviso per le sezioni senza documenti
  Nessun altro file va modificato: index.html e assets/sito.js si aggiornano da soli.
*/
window.GRUPPI = [
  {
    id:"configurazione",
    titolo:"Configurazione",
    breve:"Tutto il materiale utile alla configurazione delle macchine virtuali e dell'ambiente di laboratorio."
  },
  {
    id: "teoria",
    titolo: "Teoria",
    breve:
      "Tutto il materiale di studio: fondamenti delle macchine virtuali, integrazione host-guest, sicurezza di Windows e guide per preparare l'ambiente di laboratorio."
  },
  {
    id: "attivita",
    titolo: "Attività",
    breve:
      "Tutte le esercitazioni di laboratorio, raccolte in una sezione unica e ordinate per argomento: utenti e permessi, reti, registro eventi, Active Directory e riepilogo."
  }
];

window.INDICE = [
  {
    id: "teoria-installazione",
    gruppo: "configurazione",
    categoria: "Preparazione dell'ambiente",
    etichetta: "Guida",
    titolo: "Installazione delle macchine virtuali",
    breve: "Windows 11 e Alpine Linux, una volta sola",
    approfondimento:
      "Le guide per creare le macchine di partenza: Windows 11 con VirtualBox e Alpine Linux. Si seguono una volta sola, prima delle attività, perché ogni esercizio parte da una macchina già pronta, con snapshot «pulito» e cloni riutilizzabili.",
    documenti: [
      {
        titolo: "Creare la macchina virtuale Windows 11",
        descrizione:
          "Da zero a VM pronta: hardware virtuale, installazione di Windows 11, Guest Additions, snapshot e cloni.",
        argomenti: [
          "VirtualBox",
          "Windows 11",
          "EFI, TPM 2.0, Secure Boot",
          "dischi dinamici",
          "Guest Additions",
          "snapshot e cloni",
          "esportazione OVA"
        ],
        file: "teoria/installazione/creazione_macchina.html",
        pdf: "teoria/installazione/pdf/Guida_ creare la macchina virtuale Windows 11 con VirtualBox.pdf"
      },
      {
        titolo: "Alpine Linux in macchina virtuale",
        descrizione:
          "Dal live su disco: rete in NAT, setup-alpine, repository di apk, Bash e sincronizzazione dell'orologio.",
        argomenti: [
          "Alpine Linux",
          "NAT e DHCP",
          "apk",
          "Bash",
          "OpenRC",
          "NTP e chrony",
          "console"
        ],
        file: "teoria/installazione/intro_alpine.html",
        pdf: "teoria/installazione/pdf/Guida Completa_ Configurazione Alpine Linux su VM.pdf"
      }
    ]
  },
  {
    id: "teoria-guest-additions",
    gruppo: "configurazione",
    categoria: "Integrazione host-guest",
    etichetta: "Approfondimento",
    titolo: "Guest Additions di VirtualBox",
    breve: "Driver e servizi che integrano host e guest",
    approfondimento:
      "Cosa sono, a cosa servono e quando si installano i driver che integrano host e guest: schermo, mouse, appunti e trascinamento file. Un approfondimento che completa la lezione sulle macchine virtuali.",
    documenti: [
      {
        titolo: "Guest Additions di VirtualBox",
        descrizione:
          "Cosa sono, a cosa servono e quando si installano i driver che integrano host e guest: schermo, mouse, appunti e trascinamento file.",
        argomenti: [
          "host e guest",
          "driver e servizi",
          "risoluzione dello schermo",
          "mouse integrato",
          "appunti condivisi",
          "trascinamento file",
          "VBoxWindowsAdditions.exe"
        ],
        file: "teoria/guest_additions_virtualbox.html"
      }
    ]
  },
  {
    id: "teoria-fondamenti",
    gruppo: "teoria",
    categoria: "Fondamenti",
    etichetta: "Dispensa",
    titolo: "Le macchine virtuali",
    breve: "Cos'è una VM e come funziona sotto il cofano",
    approfondimento:
      "Il funzionamento tecnico delle macchine virtuali: hypervisor di tipo 1 e 2, CPU e memoria virtuali, dischi, rete, snapshot e cloni, pregi, limiti e ambiti di utilizzo. La dispensa si chiude con la procedura tipica di laboratorio e con le domande di verifica, ed è il presupposto per tutte le attività pratiche.",
    documenti: [
      {
        titolo: "Lezione: le macchine virtuali",
        descrizione:
          "Panoramica stampabile: VM, hypervisor, risorse, rete, snapshot, container e domande di verifica.",
        argomenti: [
          "macchina virtuale",
          "hypervisor",
          "CPU e memoria",
          "dischi",
          "rete",
          "snapshot e cloni",
          "container"
        ],
        file: "teoria/Lezione_ le macchine virtuali.html"
      }
    ]
  },
  {
    id: "teoria-privilegi",
    gruppo: "teoria",
    categoria: "Sicurezza di Windows",
    etichetta: "Approfondimento",
    titolo: "Privilegi Windows assegnabili a un utente",
    breve: "Diritti utente, livelli di rischio e token di accesso",
    approfondimento:
      "Elenco dei privilegi che si possono concedere a un account tramite Criteri di sicurezza locali e Assegnazione diritti utente (secpol.msc). Il livello di rischio è una valutazione orientativa per la sicurezza; il documento distingue i privilegi presenti nel token dai diritti di accesso e spiega come interpretarli.",
    documenti: [
      {
        titolo: "Privilegi Windows assegnabili a un utente",
        descrizione:
          "Tabella interattiva dei privilegi assegnabili da secpol.msc, con livello di rischio, ricerca e distinzione tra privilegi e diritti di accesso.",
        argomenti: [
          "privilegi Windows",
          "secpol.msc",
          "diritti utente",
          "token di accesso",
          "whoami /priv",
          "livello di rischio",
          "minimo privilegio"
        ],
        file: "teoria/Privilegi_windows_assegnabili.html"
      }
    ]
  },
  {
    id: "teoria-permessi-cmd",
    gruppo: "teoria",
    categoria: "Sicurezza di Windows",
    etichetta: "Riferimento CMD",
    titolo: "Permessi di file e cartelle da Prompt dei comandi",
    breve: "icacls, takeown, attrib e PowerShell",
    approfondimento:
      "Due riferimenti rapidi per gestire i permessi NTFS da Prompt dei comandi: uno dedicato ai singoli file e uno a cartelle e file. Raccolgono i comandi icacls, takeown e attrib con sintassi, livelli di accesso, diritti specifici, flag di ereditarietà, ricette frequenti, SID, equivalenti PowerShell e problemi tipici, con ricerca e copia immediata dei comandi.",
    documenti: [
      {
        titolo: "Permessi dei file da Prompt dei comandi",
        descrizione:
          "Riferimento sui singoli file: icacls, takeown e attrib, livelli di accesso, diritti specifici, ereditarietà, ricette frequenti ed equivalenti PowerShell.",
        argomenti: [
          "icacls",
          "takeown",
          "attrib",
          "ACL dei file",
          "livelli di accesso",
          "diritti specifici",
          "ereditarietà",
          "SID",
          "PowerShell"
        ],
        file: "teoria/Permessi dei file da Prompt dei comandi.html"
      },
      {
        titolo: "Permessi di cartelle e file da Prompt dei comandi",
        descrizione:
          "Riferimento su cartelle e file: icacls, takeown e attrib, flag di ereditarietà (OI)/(CI), ricette frequenti, equivalenti PowerShell e comandi obsoleti.",
        argomenti: [
          "icacls",
          "takeown",
          "attrib",
          "ACL delle cartelle",
          "flag di ereditarietà",
          "(OI) e (CI)",
          "SID",
          "PowerShell",
          "comandi obsoleti"
        ],
        file: "teoria/Permessi di cartelle da Prompt dei comandi.html"
      }
    ]
  },
  {
    id: "teoria-windows-prompt",
    gruppo: "teoria",
    categoria: "Sistema operativo Windows",
    etichetta: "Dispensa",
    titolo: "Windows e il Prompt dei comandi",
    breve: "Il sistema, le shell e i comandi utili",
    approfondimento:
      "Dispensa sul sistema operativo Windows e sul Prompt dei comandi: com'è fatto Windows e le sue edizioni, dischi, file system e percorsi, le shell (cmd, PowerShell, Windows Terminal), come si legge il prompt e come si apre come amministratore. Poi i comandi utili divisi per scopo: creare cartelle e file, copiare, spostare, rinominare ed eliminare, visualizzare il contenuto di cartelle e file, spegnere e riavviare con il comando shutdown e tutte le sue opzioni, leggere le proprietà dell'utente connesso con whoami, aprire un programma con un'altra identità con runas. Chiude con i comandi \"simpatici\" da mostrare in classe, i comandi di sistema e diagnostica, le scorciatoie del prompt, le buone pratiche e le domande di verifica.",
    documenti: [
      {
        titolo: "Windows e il Prompt dei comandi",
        descrizione:
          "Windows, percorsi e shell; comandi per creare, modificare e visualizzare cartelle e file; shutdown con tutte le opzioni; whoami e le proprietà dell'utente; runas; comandi simpatici e di diagnostica.",
        argomenti: [
          "Windows ed edizioni",
          "NTFS e percorsi",
          "cmd.exe e PowerShell",
          "Prompt come amministratore",
          "variabili d'ambiente",
          "redirezione e pipe",
          "mkdir, copy, move, ren, del, rmdir",
          "dir e tree",
          "shutdown e opzioni",
          "whoami",
          "runas",
          "comandi simpatici",
          "tasklist e diagnostica"
        ],
        file: "teoria/Windows_e_il_prompt_dei_comandi.html"
      }
    ]
  },
  {
    id: "teoria-utenti-gruppi-permessi",
    gruppo: "teoria",
    categoria: "Utenti, gruppi e permessi",
    etichetta: "Dispensa",
    titolo: "Utenti, gruppi e permessi in Windows",
    breve: "Il modello di sicurezza, senza comandi",
    approfondimento:
      "Dispensa teorica sul modello di sicurezza di Windows, volutamente senza comandi: account, SID, profilo e token di accesso; tipi di account; l'elenco completo degli utenti e dei gruppi già presenti su una macchina appena creata, con il ruolo di ciascuno nel mondo Windows; le identità speciali (Everyone, Authenticated Users, SYSTEM e le altre); gli account di servizio. Poi i permessi NTFS: ACL, ACE, ereditarietà, proprietario, cumulo e precedenza del Nega, differenza tra permessi di condivisione e NTFS, attributi, controllo account utente (UAC) e criteri di sicurezza locali. Si chiude con gli strumenti di gestione grafici, il principio del minimo privilegio e le domande di verifica.",
    documenti: [
      {
        titolo: "Utenti, gruppi e permessi in Windows",
        descrizione:
          "Il modello di sicurezza di Windows spiegato senza comandi: utenti e gruppi predefiniti con i loro ruoli, identità speciali, ACL ed ereditarietà, condivisione vs NTFS, UAC e criteri di sicurezza.",
        argomenti: [
          "account e SID",
          "token di accesso",
          "account predefiniti",
          "gruppi locali predefiniti",
          "identità speciali",
          "account di servizio",
          "ACL e ACE",
          "ereditarietà",
          "precedenza del Nega",
          "condivisione vs NTFS",
          "attributi",
          "UAC",
          "criteri di sicurezza locali",
          "minimo privilegio"
        ],
        file: "teoria/Utenti_gruppi_e_permessi_windows.html"
      }
    ]
  },
  {
    id: "teoria-gestione-eventi",
    gruppo: "teoria",
    categoria: "Registro eventi",
    etichetta: "Dispensa",
    titolo: "La gestione degli eventi in Windows",
    breve: "Log, livelli, audit e indagini",
    approfondimento:
      "Dispensa sulla gestione degli eventi di Windows: perché si registrano, l'architettura del servizio registro eventi con provider e canali, i registri Applicazione, Sicurezza, Sistema e Installazione, l'anatomia di un evento (provider, ID, livello, dati) e i livelli con i codici numerici. Si passa al Visualizzatore eventi e alle proprietà dei registri (dimensione e sovrascrittura), all'audit e alle sue categorie, agli ID evento più importanti, all'interrogazione dei log con Get-WinEvent e wevtutil, alla creazione di eventi e al collegamento di attività, fino all'inoltro centralizzato (WEF e SIEM) e all'uso dei log nelle indagini, con buone pratiche e domande di verifica.",
    documenti: [
      {
        titolo: "La gestione degli eventi in Windows",
        descrizione:
          "Il diario di bordo di Windows: architettura, anatomia e livelli degli eventi, Visualizzatore eventi, audit, ID principali, interrogazione dei log, inoltro centralizzato e indagini.",
        argomenti: [
          "registro eventi",
          "provider e canali",
          "Applicazione, Sicurezza, Sistema",
          "anatomia di un evento",
          "livelli e ID evento",
          "Visualizzatore eventi",
          "audit e SACL",
          "4624, 4625, 1102",
          "Get-WinEvent e wevtutil",
          "eventcreate",
          "inoltro eventi (WEF)",
          "indagini e forense"
        ],
        file: "teoria/Gestione_eventi_windows.html"
      }
    ]
  },
  {
    id:"Ambiente di test per grant e deny",
    gruppo: "attivita",
    categoria: "Utenti, gruppi e permessi",
    etichetta:"Ambiente di test",
    titolo: "Ambiente di test per grant e deny",
    breve: "Configurazione di un ambiente di test per esplorare i comportamenti di grant e deny",
    approfondimento: "Descrizione dell'ambiente di test utilizzato per analizzare il funzionamento dei permessi di grant e deny in Windows.",
    documenti: [
      {
        titolo: "Ambiente di test per grant e deny",
        descrizione: "Configurazione di un ambiente di test per esplorare i comportamenti di grant e deny",
        argomenti: [
          "net user",
          "net localgroup",
          "icacls",
          "runas",
          "whoami",
          "takeown"
        ],
        file: "attività/Spiegazione_grant_deny_esercizio.html"
      }
    ],
  },
  {
    id: "attivita-utenti-file",
    gruppo: "attivita",
    categoria: "Utenti, gruppi e permessi",
    etichetta: "Attività 1",
    titolo: "Utenti e file",
    breve: "Account locali, ereditarietà e permessi NTFS",
    approfondimento:
      "Clonazione, rinominamento dei computer, utenti e permessi su cartella1: si parte da una macchina clonata e si verifica l'effetto dell'ereditarietà, delle identità speciali e del passaggio da sola lettura a modifica.",
    documenti: [
      {
        titolo: "Attività 1: utenti e file",
        descrizione:
          "Clonazione, rinominamento dei computer, utenti e permessi su cartella1 (ereditarietà, Interactive, sola lettura → modifica).",
        argomenti: [
          "cloni e MAC",
          "SID",
          "account locali",
          "permessi NTFS",
          "ereditarietà",
          "identità speciali"
        ],
        file: "attività/Conf_windows_att1.html",
        pdf: "attività/pdf/Configurazione Windows – Attività 1 – Utenti e file.pdf"
      }
    ]
  },
  
  {
    id: "Macchine virtuali - dualboot",
    gruppo: "attivita",
    categoria: "Dualboot",
    etichetta: "Attività indefinita",
    titolo: "Dualboot con macchine virtuali",
    breve: "Esercitazione su dualboot e macchine virtuali",
    approfondimento:
      "Esercitazione su dualboot e macchine virtuali: come configurare un sistema dualboot con macchine virtuali, gestione dei permessi e delle risorse condivise.",
    documenti: [
      {
        titolo: "Dualboot con macchine virtuali",
        descrizione:
          "Esercitazione su dualboot e macchine virtuali: come configurare un sistema dualboot con macchine virtuali, gestione dei permessi e delle risorse condivise.",
        argomenti: [
          "dualboot",
          "macchine virtuali",
          "risorse condivise"
        ],
        file: "attività/Dualboot_vm_linux.html",
      }
    ]
  },

  {
    id: "attivita-gruppi",
    gruppo: "attivita",
    categoria: "Utenti, gruppi e permessi",
    etichetta: "Attività 2",
    titolo: "Gruppi",
    breve: "Autorizzazioni per ruolo e token di accesso",
    approfondimento:
      "Autorizzazioni assegnate a gruppo1 su cartella2, verifica con utente3 fuori gruppo e poi inserito: serve una nuova sessione perché le modifiche ai gruppi entrino nel token di accesso.",
    documenti: [
      {
        titolo: "Attività 2: gruppi",
        descrizione:
          "Autorizzazioni assegnate a gruppo1 su cartella2, verifica con utente3 fuori gruppo e poi inserito: servono una nuova sessione.",
        argomenti: [
          "gruppi locali",
          "token di accesso",
          "autorizzazioni",
          "lusrmgr.msc",
          "edizione Pro"
        ],
        file: "attività/Conf_windows_att2.html",
        pdf: "attività/pdf/Configurazione Windows – Attività 2 – Gruppi.pdf"
      }
    ]
  },
  {
    id: "attivita-comandi",
    gruppo: "teoria",
    categoria: "Utenti, gruppi e permessi",
    etichetta: "Guida CMD",
    titolo: "Guida ai comandi CMD",
    breve: "net user, net localgroup, icacls e takeown",
    approfondimento:
      "Manuale pratico del Prompt dei comandi: net user e net localgroup, scadenza di password e account, criteri di blocco, icacls e takeown, utenti di dominio e strumenti PowerShell richiamabili da CMD.",
    documenti: [
      {
        titolo: "Guida ai comandi CMD: utenti, gruppi e permessi",
        descrizione:
          "Manuale pratico del Prompt dei comandi: net user e net localgroup, scadenza di password e account, criteri di blocco, icacls e takeown, utenti di dominio e strumenti PowerShell richiamabili da CMD.",
        argomenti: [
          "cmd.exe",
          "net user",
          "net localgroup",
          "net accounts",
          "scadenza password",
          "blocco account",
          "icacls e takeown",
          "ACL e permessi NTFS",
          "dominio e Active Directory",
          "PowerShell e winget"
        ],
        file: "attività/Conf_windows_comandi.html"
      }
    ]
  },
  {
    id: "attivita-esercitazione-permessi-cmd",
    gruppo: "attivita",
    categoria: "Utenti, gruppi e permessi",
    etichetta: "Esercitazione CMD",
    titolo: "Permessi di file e cartelle da CMD",
    breve: "Esercizi con soluzioni su icacls, takeown e attrib",
    approfondimento:
      "Dodici esercizi guidati sui permessi NTFS da Prompt dei comandi: visualizzare le ACL, concedere e negare lettura e scrittura, rimuovere permessi, gestire l'ereditarietà, salvare e ripristinare le ACL, prendere possesso con takeown, usare gli attributi, i SID e i comandi PowerShell. Ogni esercizio ha la soluzione e la verifica del risultato.",
    documenti: [
      {
        titolo: "Esercitazione: permessi di file e cartelle da Prompt dei comandi",
        descrizione:
          "12 esercizi con soluzioni su icacls, takeown e attrib: ACL, ereditarietà, Nega e Consenti, backup delle ACL, possesso, attributi e SID.",
        argomenti: [
          "icacls",
          "takeown",
          "attrib",
          "ACL e ACE",
          "ereditarietà",
          "Nega e Consenti",
          "salvare e ripristinare le ACL",
          "attributi",
          "SID",
          "PowerShell"
        ],
        file: "attività/Esercitazione_permessi_file_cartelle_CMD.html"
      },
      {
        titolo: "Esercitazione: permessi di file e cartelle da Prompt dei comandi",
        descrizione:
          "20 esercizi con soluzioni su icacls, takeown e attrib: ACL, ereditarietà, Nega e Consenti, backup delle ACL, possesso, attributi e SID.",
        argomenti: [
          "icacls",
          "takeown",
          "attrib",
          "SID",
          "ACL e ACE",
          "ereditarietà",
          "Nega e Consenti",
          "salvare e ripristinare le ACL",
          "attributi",
          "SID",
          "PowerShell"
        ],
        file: "attività/Esercizi_ permessi e attributi dei file in Windows.html"
      }
    ]
  },
  {
    id:"Esercitazione-permessi-gruppi-utenti",
    gruppo:"attivita",
    categoria:"Utenti, gruppi e permessi",
    etichetta:"Esercitazione CMD",
    titolo:"Configuriamo passo dopo passo un pc scolastico",
    breve:"Esercizi guidati su utenti, gruppi e permessi",
    approfondimento:
      "Esercitazione guidata passo dopo passo: creazione di utenti e gruppi locali, assegnazione di permessi, gestione dell'ereditarietà.",
    documenti:[
      {
        titolo:"Esercitazione: Configuriamo passo dopo passo un pc scolastico",
        descrizione:"23 mini esercizi che portano alla configurazione di una macchina scolastica: utenti, gruppi e permessi. Durante queste fasi bisognerà creare una relazione",
        argomenti:[
          "icacls",
          "takeown",
          "whoami",
          "net user",
          "net localgroup",
          "net accounts",
          "scadenza password",
          "blocco account",
          "ereditarietà",
          "permessi semplici",
          "flag di ereditarietà",
          "Nega e Consenti"
        ],
        file:"attività/Esercitazione_utenti_gruppi_permessi.html"
      }
    ]
  },
  {
    id:"attività-permessi-gruppi-utenti",
    gruppo:"attivita",
    categoria:"Utenti, gruppi e permessi",
    etichetta:"Biblioteca il Faro",
    titolo:"Esercizio completo - Biblioteca Il Faro",
    breve:"Gestione utenti, gruppi e permessi in un contesto reale",
    approfondimento:
      "Esercizio completo su utenti, gruppi e permessi in un contesto reale: la biblioteca scolastica. Creazione di utenti e gruppi locali, gestione delle password, assegnazione dei permessi NTFS secondo una matrice, verifica dei risultati.",
    documenti:[
      {
        titolo:"",
        descrizione:"",
        argomenti:[
          "icacls",
          "takeown",
          "whoami",
          "net user",
          "net localgroup",
          "net accounts",
          "scadenza password",
          "blocco account",
          "ereditarietà",
          "permessi semplici",
          "flag di ereditarietà",
          "Nega e Consenti"
        ],
        file:"attività/Esercizio_completo_biblioteca_il_faro.html"
      }
    ]
  },
  {
    id: "attivita-condivisione",
    gruppo: "attivita",
    categoria: "Reti e condivisioni",
    etichetta: "Attività 3",
    titolo: "Condivisione in rete",
    breve: "Rete interna, IP statici, SMB e permessi",
    approfondimento:
      "Rete interna fra WINDOWS-1 e WINDOWS-2, IP statici, firewall e cartella Condivisione1 in sola lettura: si passa dai permessi NTFS locali alla condivisione delle risorse su rete.",
    documenti: [
      {
        titolo: "Attività 3: condivisione in rete",
        descrizione:
          "Rete interna fra WINDOWS-1 e WINDOWS-2, IP statici, firewall e cartella Condivisione1 in sola lettura.",
        argomenti: [
          "rete interna",
          "modalità di rete",
          "IP statici e APIPA",
          "firewall",
          "SMB",
          "condivisioni vs NTFS"
        ],
        file: "attività/Conf_windows_att3.html",
        pdf: "attività/pdf/Configurazione Windows – Attività 3 – Condivisione in rete.pdf"
      }
    ]
  },
  {
    id: "attivita-permesso-restrittivo",
    gruppo: "attivita",
    categoria: "Reti e condivisioni",
    etichetta: "Simulatore",
    titolo: "In rete vince il permesso più restrittivo",
    breve: "Condivisione SMB e NTFS: due filtri in serie",
    approfondimento:
      "Simulatore interattivo: una cartella condivisa attraversa due filtri in serie, i permessi di condivisione SMB e i permessi NTFS. L'utente ottiene il più restrittivo dei due, mentre in locale conta solo l'NTFS.",
    documenti: [
      {
        titolo: "In rete vince il permesso più restrittivo",
        descrizione:
          "Simulatore interattivo: una cartella condivisa attraversa due filtri in serie, i permessi di condivisione SMB e i permessi NTFS. L'utente ottiene il più restrittivo dei due, mentre in locale conta solo l'NTFS.",
        argomenti: [
          "permessi di condivisione",
          "permessi NTFS",
          "accesso effettivo",
          "accesso locale",
          "SMB",
          "Nega vs Consenti"
        ],
        file: "attività/esercitazioni/configurazione/Condivisioni di rete_ vince il permesso più restrittivo.html"
      }
    ]
  },
  {
    id: "attivita-registro-eventi",
    gruppo: "attivita",
    categoria: "Registro eventi",
    etichetta: "Laboratorio",
    titolo: "Il registro eventi di Windows",
    breve: "Log, filtri, PowerShell e indagine forense",
    approfondimento:
      "Il diario di bordo di Windows: aprire il Visualizzatore eventi, leggere e filtrare gli eventi, interrogare i log con Get-WinEvent e wevtutil, creare eventi e collegare attività, fino a un'indagine forense in laboratorio.",
    documenti: [
      {
        titolo: "Laboratorio: il registro eventi di Windows",
        descrizione:
          "Il diario di bordo di Windows: aprire il Visualizzatore eventi, leggere e filtrare gli eventi, interrogare i log con Get-WinEvent e wevtutil, creare eventi e collegare attività, fino a un'indagine forense in laboratorio.",
        argomenti: [
          "Visualizzatore eventi",
          "eventvwr.msc",
          "registri Applicazione, Sicurezza, Sistema",
          "ID evento e livelli",
          "filtri e visualizzazioni",
          "Get-WinEvent e wevtutil",
          "eventcreate",
          "attività collegate agli eventi",
          "indagine forense"
        ],
        file: "attività/esercitazioni/configurazione/Laboratorio_registro_eventi_windows.html"
      }
    ]
  },
  {
    id: "attivita-active-directory",
    gruppo: "attivita",
    categoria: "Active Directory",
    etichetta: "Attività 7",
    titolo: "Dominio, OU, utenti e workstation",
    breve: "Gestire le workstation con Active Directory",
    approfondimento:
      "Esercitazione su Active Directory: creazione e gestione di un dominio, unità organizzative, utenti, gruppi e join di workstation al dominio, con verifica dei criteri e delle autorizzazioni.",
    documenti: [
      {
        titolo: "Attività 7: Active Directory – Dominio, OU, utenti e workstation",
        descrizione:
          "Esercitazione su Active Directory: creazione e gestione di un dominio, unità organizzative, utenti, gruppi e join di workstation al dominio, con verifica dei criteri e delle autorizzazioni.",
        argomenti: [
          "Active Directory",
          "Dominio",
          "OU",
          "Utenti e gruppi",
          "Computer nel dominio",
          "Join al dominio",
          "Group Policy",
          "Autenticazione"
        ],
        file: "attività/active_directory.html"
      }
    ]
  },
  {
    id: "attivita-riepilogo",
    gruppo: "attivita",
    categoria: "Esercitazioni di riepilogo",
    etichetta: "Attività 8",
    titolo: "Ufficio commerciale",
    breve: "Scenario aziendale completo con collaudo finale",
    approfondimento:
      "Esercitazione completa su uno scenario aziendale: gruppi e utenti locali da CMD, criteri password, permessi NTFS secondo una matrice, condivisione di rete, script di accesso e collaudo finale.",
    documenti: [
      {
        titolo: "Attività 8: ufficio commerciale (esercitazione di riepilogo)",
        descrizione:
          "Esercitazione completa su uno scenario aziendale: gruppi e utenti locali da CMD, criteri password, permessi NTFS secondo una matrice, condivisione di rete, script di accesso e collaudo finale.",
        argomenti: [
          "net user e net localgroup",
          "net accounts",
          "criteri password e blocco account",
          "icacls",
          "permessi NTFS",
          "minimo privilegio",
          "condivisione SMB",
          "script di accesso",
          "collaudo e documentazione"
        ],
        file: "attività/att_conf_windows_ufficio.html"
      }
    ]
  },
  {
    id: "attivita-linux",
    gruppo: "attivita",
    categoria: "Linux (in preparazione)",
    etichetta: "In preparazione",
    titolo: "Attività su Linux (Alpine e Bash)",
    breve: "Alpine e Bash: sezione in lavorazione",
    approfondimento:
      "La base di partenza è la guida ad Alpine Linux nella sezione Teoria, alla voce Preparazione dell'ambiente.",
    nota:
      "Le attività dedicate a Linux verranno pubblicate qui man mano, con lo stesso formato di quelle Windows (documento HTML stampabile, obiettivo, sintesi e argomenti teorici da conoscere).",
    documenti: []
  }
];
