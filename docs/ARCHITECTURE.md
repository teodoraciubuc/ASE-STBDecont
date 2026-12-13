# Decizii arhitecturale

## 1. Structura proiectului

Am ales sa pastram frontend-ul si backend-ul
in acelasi repository GitHub.

- api/ - serverul Express si API-ul REST
- web/ - interfata dezvoltata in Vue 3
- docs/ - documentatia proiectului

Aceasta organizare permite echipei sa gestioneze
intregul proiect intr-un singur loc.

Alternativa analizata a fost utilizarea unor
repository-uri separate pentru frontend si backend.

## 2. Backend

Am utilizat Node.js si Express pentru dezvoltarea
serverului, conform cerintelor proiectului.

Express permite definirea rutelor HTTP si
utilizarea middleware-urilor pentru procesarea
cererilor.

O alternativa tehnica ar fi utilizarea modulului
HTTP nativ din Node.js, care ar necesita
implementarea manuala a mai multor functionalitati.

## 3. Variabile de mediu

Am ales sa pastram configuratia locala in
fisierul .env, incarcat la pornirea serverului.

Fisierul .env este exclus din Git prin .gitignore.
Fisierul .env.example contine modelul configuratiei.

Alternativa ar fi definirea configuratiei direct
in cod, ceea ce ar ingreuna schimbarea acesteia
intre mediile de dezvoltare.

## 4. Middleware si logging

Utilizam express.json() pentru procesarea
cererilor care contin date JSON.

Am implementat un middleware propriu pentru
afisarea metodei HTTP si a caii accesate.

Am ales aceasta solutie deoarece este suficienta
pentru monitorizarea solicitarilor in etapa actuala.

O alternativa este utilizarea unei biblioteci
dedicate pentru logging, precum Morgan.

## 5. Alegerea bazei de date

Pentru stocarea datelor aplicatiei am ales Cloud Firestore,
o baza de date NoSQL care organizeaza informatiile in
colectii si documente.

Aplicatia va utiliza trei colectii principale:

- users - datele utilizatorilor
- requests - cererile de decontare
- periods - perioadele de depunere

Datele vor fi modelate in functie de informatiile necesare
pentru afisarea fiecarei pagini.

De exemplu, o cerere de decontare va pastra identificatorul
studentului si o copie a datelor relevante ale acestuia
de la momentul depunerii.

Aceasta abordare permite pastrarea istoricului cererilor
chiar daca studentul isi modifica ulterior profilul.

O alternativa analizata a fost utilizarea unui model
normalizat, cu datele distribuite in documente separate.
Aceasta abordare ar necesita citiri suplimentare pentru
afisarea informatiilor unei cereri.


## 6. Conectarea serverului la Firestore

Conexiunea dintre serverul Express si Cloud Firestore
este realizata prin Firebase Admin SDK.

Configurarea este realizata in fisierul api/firestore.js,
care initializeaza aplicatia Firebase si exporta instanta
bazei de date.

Am ales sa centralizam configurarea intr-un singur modul
pentru a evita duplicarea codului si pentru a permite
reutilizarea conexiunii in diferite componente ale API-ului.

Pentru identificarea proiectului Firebase utilizam
variabila de mediu FIREBASE_PROJECT_ID.


## 7. Autentificarea serverului

In mediul local de dezvoltare utilizam Application
Default Credentials (ADC).

Fiecare membru al echipei isi configureaza accesul
individual prin Google Cloud CLI.

Comanda utilizata pentru autentificare este:

    gcloud auth application-default login

Am ales aceasta metoda pentru a evita distribuirea
fisierelor care contin chei private intre membrii echipei.

O alternativa analizata a fost utilizarea unei chei
private asociate unui cont de serviciu Firebase.

## 8. Regulile de securitate Firestore

Am ales ca operatiile de citire si scriere a datelor
sa fie realizate prin API-ul Express.

Accesul direct al clientilor la Firestore este blocat
prin regulile de securitate definite in firestore.rules.

Firebase Admin SDK utilizeaza permisiunile asociate
credentialelor serverului.

Autentificarea utilizatorilor si verificarea drepturilor
de acces vor fi implementate la nivelul API-ului.

O alternativa analizata a fost permiterea citirilor
directe din frontend pentru utilizatorii autentificati,
cu reguli de securitate specifice fiecarei colectii.

Am ales accesul prin API pentru centralizarea validarilor
si a verificarilor de autorizare.