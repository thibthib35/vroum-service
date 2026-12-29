# Vroum Service

Le bruit d'un moteur thermique pour une voiture électrique, calculé en direct dans le navigateur.

- Treize moteurs synthétisés, sans enregistrement.
- Mode GPS : le régime suit la vitesse réelle, l'accéléromètre du téléphone comble les trous entre deux mesures.
- Mode simulation : accélérateur et frein tactiles, point mort, trajet automatique.
- La position n'est ni enregistrée ni envoyée.

À régler à l'arrêt, téléphone sur un support fixe, écran allumé. Gardez un volume qui laisse entendre la circulation.

Page statique, sans étape de construction : `index.html` contient la synthèse (`dsp`), les moteurs (`eng`), la fusion GPS et accéléromètre (`fus`) et l'interface. Le GPS exige une adresse https.

Polices Barlow et Barlow Condensed : licence dans `fonts/LICENSE`. Projet personnel, sans lien avec les constructeurs cités.

`sw.js` garde l'application disponible sans réseau. Il cherche toujours la dernière version d'abord, et ne sert la copie locale que si le réseau manque ou tarde.
