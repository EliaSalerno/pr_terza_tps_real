# Laboratorio: dual boot in macchina virtuale
 
**Durata:** circa 2 ore · **Lavoro:** a coppie · **Livello:** chi ha già creato almeno una VM
 
## Obiettivo
Installare due distribuzioni Linux (Linux Mint e Fedora) sullo stesso disco **virtuale** e scegliere all'avvio quale usare.
 
## Parole chiave
- **Macchina virtuale (VM):** un computer simulato dentro il computer vero.
- **ISO:** il file che contiene il disco di installazione.
- **Partizione:** una "fetta" del disco.
- **Bootloader (GRUB):** il menu che fa scegliere il sistema all'avvio.
- **Snapshot:** una fotografia della VM a cui poter tornare.
 
## Regole
1. Si lavora **solo dentro la VM**: non toccare il disco del PC.
2. Prima di confermare una partizione, rileggete cosa state facendo.
3. In caso di dubbio, non confermate: rileggete la scheda e confrontatevi. Se avete sbagliato dentro la VM, potete ripartire dallo snapshot o rifare la VM.
 
## Prima di iniziare
1. Controllate che VirtualBox sia installato. Se manca, chiedete a chi sorveglia il laboratorio di avvisare il tecnico.
2. Scaricate le ISO di Linux Mint e Fedora Workstation dai link in fondo (sono file grandi: avviate subito il download).
3. Le schermate possono essere un po' diverse da quelle descritte: leggete bene prima di confermare.
 
## Fase 1: creare la VM (15 min)
1. In VirtualBox scegliete **Nuova**, tipo Linux, 64 bit.
2. Assegnate 4-8 GB di RAM, 2-4 CPU e un disco dinamico da **60 GB**.
3. In *Impostazioni > Sistema* attivate **EFI**.
4. Inserite l'ISO di Linux Mint e avviate.
 
## Fase 2: installare Linux Mint (35 min)
1. Avviate **Install Linux Mint**.
2. Come tipo di installazione scegliete **Altro** (partizionamento manuale).
3. Create una nuova tabella delle partizioni sul disco virtuale.
4. Create una partizione **EFI** da circa 500 MB.
5. Create una partizione **ext4** da circa 30 GB con punto di mount `/`.
6. **Lasciate libero il resto.**
7. Completate, riavviate e rimuovete l'ISO.
8. Spegnete e fate uno **snapshot** chiamato `solo-mint`.
 
## Fase 3: installare Fedora (40 min)
1. Inserite l'ISO di Fedora Workstation e avviate.
2. Nell'installatore scegliete di usare lo **spazio libero**.
3. Controllate il riepilogo: la partizione di Mint **non** deve essere cancellata né formattata. La partizione EFI va riutilizzata senza formattarla.
4. Completate, riavviate e rimuovete l'ISO.
 
## Fase 4: il menu di avvio (15 min)
Riavviate. Dovreste poter scegliere tra Fedora e Mint.
 
Se compare **solo Mint**, avviatelo, aprite `/etc/default/grub`:
 
```bash
sudo nano /etc/default/grub
```
 
Aggiungete la riga `GRUB_DISABLE_OS_PROBER=false`, salvate e lanciate:
 
```bash
sudo update-grub
```
 
## Consegna (15 min)
1. Quali partizioni avete creato e a cosa servono?
2. Che cosa fa il bootloader?
3. Che differenze avete notato tra Mint e Fedora?
4. Che cosa è andato storto e come l'avete risolto?
 
## Se avanza tempo
Aprite il terminale in entrambi i sistemi e lanciate `lsblk` e `cat /etc/os-release`. Cosa cambia e cosa resta uguale?
 
## Link utili
- VirtualBox: https://www.virtualbox.org/wiki/Downloads
- Linux Mint: https://linuxmint.com/download.php
- Guida all'installazione di Mint: https://linuxmint-installation-guide.readthedocs.io
- Fedora Workstation: https://fedoraproject.org/workstation/download/
- Documentazione Fedora: https://docs.fedoraproject.org
 
