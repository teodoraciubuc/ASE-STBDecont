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