# 📂 Espace de partage Ordinateur ↔ Téléphone

Ce dossier sert à échanger des fichiers entre ton **ordinateur** et ton **téléphone**, en passant par GitHub. Tout ce que tu déposes ici est synchronisé sur le serveur et accessible depuis les deux appareils.

## Organisation des dossiers

| Dossier | Usage |
|---|---|
| `Documents/` | Fichiers texte, PDF, Word, etc. |
| `Photos/` | Images et captures d'écran |
| `Notes/` | Petites notes rapides (fichiers `.md` ou `.txt`) |
| `Divers/` | Tout le reste |

Tu peux bien sûr créer d'autres dossiers selon tes besoins.

---

## 💻 Depuis l'ordinateur

### Première fois (installation)

1. Installe [Git](https://git-scm.com/downloads) si ce n'est pas déjà fait.
2. Ouvre un terminal et clone le dépôt :
   ```bash
   git clone https://github.com/Markize666/Markize666.git
   cd Markize666
   ```

### Envoyer des fichiers vers le téléphone

1. Copie tes fichiers dans le bon dossier (par exemple `Partage/Documents/`).
2. Dans le terminal :
   ```bash
   git add .
   git commit -m "Ajout de fichiers"
   git push
   ```

### Récupérer les fichiers envoyés depuis le téléphone

```bash
git pull
```

💡 **Alternative sans terminal** : tu peux aussi utiliser [GitHub Desktop](https://desktop.github.com/) (interface graphique, plus simple) ou même déposer les fichiers directement sur le site github.com avec le bouton **« Add file » → « Upload files »**.

---

## 📱 Depuis le téléphone

### Option 1 : l'application GitHub (recommandée)

1. Installe l'application **GitHub** ([Android](https://play.google.com/store/apps/details?id=com.github.android) / [iPhone](https://apps.apple.com/app/github/id1477376905)).
2. Connecte-toi avec ton compte.
3. Ouvre le dépôt **Markize666** → dossier `Partage/` : tu peux consulter et télécharger tous les fichiers.

### Option 2 : le site web mobile

1. Va sur `github.com/Markize666/Markize666` dans le navigateur du téléphone.
2. Pour **récupérer** un fichier : ouvre-le puis appuie sur le bouton de téléchargement (⤓).
3. Pour **envoyer** un fichier : ouvre le dossier voulu → menu **« + »** ou **« Add file » → « Upload files »** → choisis le fichier dans ton téléphone → **« Commit changes »**.

### Option 3 : une application Git complète (pour les gros besoins)

Si tu veux une vraie synchronisation de dossiers sur le téléphone :
- **Android** : [MGit](https://play.google.com/store/apps/details?id=com.manichord.mgit) ou Termux avec Git
- **iPhone** : [Working Copy](https://apps.apple.com/app/working-copy/id896694807)

---

## ⚠️ À savoir

- **Taille des fichiers** : GitHub refuse les fichiers de plus de **100 Mo**. Pour les grosses vidéos, il faudra une autre solution (Google Drive, etc.).
- **Confidentialité** : vérifie que le dépôt est bien en **privé** si tu partages des fichiers personnels (Settings → General → Danger Zone → Change visibility).
- **Toujours faire `git pull` avant de travailler** sur l'ordinateur, pour récupérer les derniers fichiers envoyés depuis le téléphone.
