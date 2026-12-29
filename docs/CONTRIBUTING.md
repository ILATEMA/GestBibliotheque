# Guide de contribution

## Principe

Personne ne travaille directement sur `main`. Chaque fonctionnalité a sa propre branche, relue par un autre membre avant la fusion.

## Workflow

1. Se mettre à jour :

```bash
git checkout main
git pull origin main
```

2. Créer sa branche :

```bash
git checkout -b feature/nom-fonctionnalite
```

3. Développer et faire des commits réguliers :

```bash
git add fichier
git commit -m "Message descriptif"
```

4. Envoyer la branche :

```bash
git push origin feature/nom-fonctionnalite
```

5. Créer une Pull Request sur GitHub et choisir un relecteur.
6. Après l'approbation, fusionner la Pull Request.
7. Mettre à jour son dossier local :

```bash
git checkout main
git pull origin main
```

## Conventions

| Élément | Convention |
| --- | --- |
| Branche de fonctionnalité | `feature/nom-fonctionnalite` |
| Branche de correction | `fix/nom-bug` |
| Branche de documentation | `docs/nom-document` |
| Message de commit | Verbe à l'infinitif, suivi d'une description |
| Pull Request | Titre descriptif, description des changements, au moins un relecteur |
| Délai de relecture | 24 heures maximum |

## Relecture de code

- Vérifier que le code fonctionne
- Vérifier que le nom du projet est correct
- Rester constructif : on critique le code, jamais la personne

## Règle importante

Ne jamais forcer un envoi avec `git push -f`. Cela peut effacer le travail des autres.