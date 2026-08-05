# Markize666

## 📂 Partage de fichiers Ordinateur ↔ Téléphone

Le dossier [`Partage/`](Partage/) sert d'espace d'échange entre l'ordinateur et le téléphone.
👉 **[Voir le guide d'utilisation](Partage/README.md)** pour savoir comment envoyer et récupérer des fichiers depuis chaque appareil.

---

## Divers

- curl --location "https://api.mistral.ai/v1/chat/completions" \
     --header 'Content-Type: application/json' \
     --header 'Accept: application/json' \
     --header "Authorization: Bearer $MISTRAL_API_KEY" \
     --data '{
    "model": "mistral-tiny",
    "messages": [{"role": "user", "content": "Who is the most renowned French painter?"}]
  }'
