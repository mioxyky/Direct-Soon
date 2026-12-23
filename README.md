# Direct Soon

Deux décomptes de fêtes en heure locale, réalisés avec Next.js.

## Démarrage

Installez Node.js 20.9 ou supérieur, puis lancez

```bash
npm install
npm run dev
```

Ouvrez http://localhost:3000.

```bash
npm test
npm run build
npm start
```

## Horaires

Modifiez `config/events.json`. Les mois vont de 1 à 12. Les heures utilisent le format 24 heures. Les champs `minute` et `second` sont facultatifs et valent zéro par défaut.

- `target` définit la fin du décompte.
- `reset` définit le retour au décompte de l’année suivante.
- `decoration` définit le début des décorations de Noël.
- `clockStart` définit le passage du grand décompte à la grande horloge.
- `fireworksSeconds` définit la durée des feux après la cible du Nouvel An.

Les dates sont calculées dans le fuseau local du navigateur. Les affichages sont recalculés à partir de l’heure réelle, y compris au retour d’un onglet en arrière-plan. Après modification du JSON, relancez le serveur de développement ou reconstruisez le site en production.

## Pages

- `/` accueil
- `/noel` Noël
- `/new-year` Nouvel An (alias `/nouvel-an`)

## Affichage

Les commandes en haut permettent de changer de thème et de passer en plein écran. Cliquez sur l’écran ou appuyez sur Échap pour quitter le plein écran.

Sur la page `/teste/nouvel-an`, le bouton temporaire « Tester les feux » lance une prévisualisation de 5 minutes. Cliquez sur « Arrêter le test » pour revenir à l’affichage normal.

## Langue et affichage

La langue est choisie selon les préférences du navigateur parmi les traductions disponibles. L’anglais est utilisé si aucune langue ne correspond. Les grandes heures et les grands décomptes sont centrés indépendamment des libellés.
