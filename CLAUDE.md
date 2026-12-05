# Mémoire du dépôt mon-agent-immobilier

Dépôt d'Ahmed (`Ah6259`). Toute la mémoire et les règles sont dans le dépôt général `Ah6259/projets-ahmed`.

## EN TOUT PREMIER (24/11/2026, problème vu par Ahmed)
- La mémoire générale, les « update workflow » et le journal de TOUS les sites sont dans le dépôt PRIVÉ **`Ah6259/projets-ahmed`**
  (le dépôt général), PAS ici. Une session ouverte sur ce seul dépôt ne voit donc pas le dernier travail d'Ahmed (le 24/11, une session
  a répondu « dernier update workflow : 22/11 » alors qu'il y en avait deux le jour même dans projets-ahmed).
- **Au début de CHAQUE session, avant de répondre quoi que ce soit** : si `../projets-ahmed` n'existe pas, le brancher
  (`add_repo` Ah6259/projets-ahmed, puis `git clone --depth 30 https://github.com/Ah6259/projets-ahmed ../projets-ahmed`) ; sinon `git pull` ;
  puis `python3 "debut de session.py"` dans `../projets-ahmed` et en résumer le résultat à Ahmed.
- « Dernier workflow / dernière mise à jour » = regarder `git log` de projets-ahmed ET de ce dépôt (toutes branches), jamais un seul.


- **05/12/2026 — DESIGN.1 (§ 77, une amélioration = tous les sites ; modèle voiture.clicvia.com)** : lien « Aller à la recherche » (`.sauter`) caché AU-DESSUS de la page jusqu'au clavier (il était posé sur le logo) ; liens du tableau des gouvernorats (`.reperes-tableau a`) à 32 px à toucher (marge négative, tableau inchangé). Fin d'assets/agent.css (`?v=8`), modifié dans mai-moteur ET mon-agent-immobilier ; 2 tests « DESIGN.1 » de tools/test_site.mjs (mai-moteur, vérifiés par sabotage). Contrôle `audit_accueils.mjs` : 0 défaut.
