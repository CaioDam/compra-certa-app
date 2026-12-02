# Compra Certa — App Mobile (React Native / Expo)

App mobile em React Native/Expo com API em Django REST Framework.

A comparação de ofertas usa preços simulados determinísticos, sem consultar lojas. A tela inicial apresenta produtos de demonstração e permite comparar preços por loja; os valores e a economia são fictícios, e os links abrem buscas nas lojas. Dúvidas sobre produtos podem ser enviadas ao Gemini pela chave configurada em `backend/.env`; a chave permanece no backend e o uso pode consumir a cota da API. O Gemini não consulta preços atuais. O perfil salva o CEP padrão e a preferência de alertas; notificações de preço ainda não são enviadas.

## Publicar na Vercel

Importe este repositório no Vercel. A configuração em `vercel.json` gera e publica a versão web do Expo.

Para login e demais recursos que usam a API funcionarem no site publicado, configure `EXPO_PUBLIC_API_URL` nas variáveis de ambiente do projeto Vercel com a URL pública do backend, terminando em `/api`, e permita o domínio Vercel em `CORS_ALLOWED_ORIGINS` no Django. Sem um backend publicado, o site ainda abre, mas as chamadas de API apontam para `127.0.0.1` e não estarão disponíveis para quem acessar o link.


