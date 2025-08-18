# Contexte — Fonctionnement en mode hybride pour Slidepop

L’application Slidepop doit fonctionner en **mode hybride** pour générer des carrousels (ex. Instagram/LinkedIn) à l’aide de l’IA.

## Fonctionnement général

1. **Génération initiale par l’IA**
   - L’IA produit une **proposition complète** de carrousel :
     - **Contenu** : plan des slides, titres, textes, CTA.
     - **Design** : couleurs, typographies, mise en page (layout), éléments graphiques.
   - Le résultat est renvoyé dans un format JSON structuré (ex. `slides[]` avec `content` et `layout`).

2. **Actions possibles pour l’utilisateur**
   Après avoir reçu la proposition IA, l’utilisateur peut :
   - **Garder tel quel** → utiliser directement le carrousel généré.
   - **Éditer uniquement le texte** → modifier manuellement les titres, phrases, CTA sans toucher au design.
   - **Éditer uniquement le design** → changer couleurs, polices, placement des blocs, images, etc., sans modifier le texte.
   - **Régénérer certaines slides** :
     - Re-génération **texte uniquement** (le design est conservé).
     - Re-génération **design uniquement** (le contenu est conservé).
     - Re-génération **complète** (texte + design).

3. **Approche technique recommandée**
   - Utiliser une orchestration en plusieurs étapes (via **LangGraph** avec **LangChain** pour les LLM).
   - Découper en 3 nœuds principaux :
     - **Plan/Contenu** → génère la structure du carrousel et les textes.
     - **Thème/Design System** → génère palette, polices, style visuel global.
     - **Layout par slide** → génère la mise en page détaillée (positions, tailles, couches).
   - Chaque étape est **idempotente** → on peut régénérer uniquement le texte, le design ou le layout sans perdre le reste.
   - Le JSON final est affiché dans un **éditeur graphique** (Canvas/SVG) côté frontend.

## Avantage du mode hybride

- L’IA apporte un **effet magique** en produisant tout automatiquement.
- L’utilisateur garde un **contrôle total** en pouvant affiner le texte, le design, ou régénérer seulement certaines parties.
- Cela combine **automatisation** et **flexibilité**, ce qui est souvent la meilleure approche pour un SaaS créatif.

