# ASE-STBDecont - Roadmap

## Descrierea proiectului

Aplicatia permite studentilor sa depuna online cereri
pentru decontarea abonamentelor de transport si
secretariatului sa gestioneze aceste cereri.

## Echipa

- Teodora - Backend si API REST
- Ramona - Firebase si gestionarea datelor
- Alina - Frontend si interfata utilizatorului

## Etapele de dezvoltare

### Epic 1 - Configurarea backend-ului
- [x] Initializarea proiectului Node.js
- [x] Instalarea Express
- [x] Configurarea variabilelor de mediu
- [x] Implementarea middleware-urilor
- [x] Implementarea logging-ului
- [x] Crearea rutei de verificare a serverului

### Epic 2 - Configurarea frontend-ului
- [ ] Initializarea proiectului Vue 3
- [ ] Configurarea Vue Router
- [ ] Configurarea Pinia
- [ ] Configurarea proxy-ului catre API
- [ ] Crearea structurii componentelor

### Epic 3 - Conectarea la Firestore

- [x] Configurarea proiectului Firebase
- [x] Crearea bazei de date Firestore
- [x] Configurarea Firebase Admin SDK
- [x] Configurarea autentificarii prin ADC
- [x] Configurarea regulilor de securitate
- [x] Crearea modulului firestore.js
- [x] Integrarea Firebase in serverul Express
- [x] Testarea conexiunii la baza de date

### Epic 4 - Citirea datelor
- [ ] Implementarea rutelor GET
- [ ] Afisarea cererilor de decontare
- [ ] Afisarea perioadelor de depunere
- [ ] Crearea componentelor reutilizabile
- [ ] Implementarea unui layout responsive

### Epic 5 - Generarea datelor de test
- [ ] Crearea scriptului seed.js
- [ ] Generarea profilurilor fictive
- [ ] Generarea perioadelor de depunere
- [ ] Generarea cererilor de test

### Epic 6 - Autentificare si autorizare
- [ ] Configurarea Firebase Authentication
- [ ] Inregistrarea si autentificarea studentilor
- [ ] Verificarea adresei institutionale
- [ ] Gestionarea rolurilor
- [ ] Implementarea middleware-ului de autentificare
- [ ] Protejarea rutelor frontend
- [ ] Gestionarea profilului studentului

### Epic 7 - Operatii de scriere in API
- [ ] Crearea, modificarea si stergerea cererilor
- [ ] Crearea, modificarea si stergerea perioadelor
- [ ] Incarcarea documentelor justificative
- [ ] Trimiterea cererilor
- [ ] Aprobarea si respingerea cererilor
- [ ] Solicitarea de corecturi
- [ ] Validarea datelor si tratarea erorilor

### Epic 8 - Operatii CRUD in frontend
- [ ] Implementarea interfetei studentului
- [ ] Implementarea interfetei secretariatului
- [ ] Formulare pentru cereri si perioade
- [ ] Gestionarea starii prin Pinia
- [ ] Filtrarea cererilor
- [ ] Afisarea istoricului si observatiilor

### Epic 9 - Validari si mesaje de eroare
- [ ] Validarea formularelor
- [ ] Afisarea erorilor primite de la API
- [ ] Prevenirea cererilor duplicate
- [ ] Verificarea permisiunilor utilizatorilor

### Epic 10 - Finalizarea proiectului
- [ ] Testarea functionalitatilor
- [ ] Verificarea interfetei responsive
- [ ] Documentarea deciziilor arhitecturale
- [ ] Redactarea instructiunilor de instalare
- [ ] Pregatirea prezentarii