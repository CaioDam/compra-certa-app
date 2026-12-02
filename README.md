# Compra Certa — App Mobile (React Native / Expo)

App mobile em React Native/Expo com API em Django REST Framework.

A comparação de ofertas usa preços simulados determinísticos, sem consultar lojas. A tela inicial apresenta oito produtos de demonstração e permite comparar preços por loja; os valores e a economia são fictícios, e os links das lojas abrem buscas pelo produto. Cada cartão também tem o link da página do fabricante e créditos/licenças das imagens ilustrativas. Dúvidas sobre produtos podem ser enviadas ao Gemini pela chave configurada em `backend/.env`; a chave permanece no backend e o uso pode consumir a cota da API. O Gemini não consulta preços atuais. O perfil salva o CEP padrão e a preferência de alertas; notificações de preço ainda não são enviadas.

## Publicar o site na Vercel

Importe este repositório na Vercel. A configuração em `vercel.json` gera e publica a versão web do Expo. Para login e outros recursos da API funcionarem, publique também o backend Django no Render usando o Blueprint `render.yaml`.

### Publicar a API no Render

1. No Render, crie um **Blueprint** e conecte este repositório. O arquivo `render.yaml` configura a API Django e um banco PostgreSQL.
2. Quando solicitado, informe em `CORS_ALLOWED_ORIGINS` a origem do site Vercel, por exemplo `https://seu-projeto.vercel.app` (sem barra no final). Para habilitar as dúvidas com Gemini, adicione `GEMINI_API_KEY` nas variáveis do serviço Render.
3. Após o deploy, confirme que `https://<servico>.onrender.com/api/health/` retorna `{"status":"ok"}`.
4. Nas variáveis de ambiente do projeto Vercel, configure `EXPO_PUBLIC_API_URL` como `https://<servico>.onrender.com/api` para Preview e Production. Faça um novo deploy para essa variável entrar no bundle web.

Para evitar problemas de CORS, compartilhe o domínio estável de produção da Vercel. Se publicar um Preview, adicione também a origem exata desse Preview em `CORS_ALLOWED_ORIGINS` no Render. O plano gratuito é para demonstrações: o serviço pode levar cerca de um minuto para despertar após 15 minutos sem acessos, o PostgreSQL gratuito expira após 30 dias e arquivos enviados ao backend não ficam persistidos.


