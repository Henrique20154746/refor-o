# Página de vendas do Reforço que Rende

React, TypeScript e Tailwind CSS, pronta para a Vercel.

## A trava de segurança
A página nasce em **modo prévia**: os botões mostram um aviso e o Google não a indexa. Ela só abre as vendas quando estes campos estiverem preenchidos:

| Variável | O que colocar |
|---|---|
| `VITE_CHECKOUT_URL` | Link do checkout, copiado da Kirvano |
| `VITE_PRODUTO_PRONTO` | `true`, depois de revisar e subir todos os materiais na entrega |
| `VITE_CONTATO_EMAIL` ou `VITE_CONTATO_WHATSAPP` | Seu atendimento |
| `VITE_VENDEDOR_NOME` e `VITE_VENDEDOR_DOCUMENTO` | Seu nome ou empresa, e CPF ou CNPJ |

Preencha também `VITE_VENDEDOR_ENDERECO` e `VITE_SITE_URL`. A lista completa está em `.env.example`.

## Publicar na Vercel
1. Envie esta pasta para um repositório do GitHub.
2. Na Vercel, escolha **Add New > Project** e importe o repositório.
3. Em **Settings > Environment Variables**, cadastre as variáveis.
4. Publique. Sempre que mudar uma variável, faça um novo deploy.

## Medir vendas na Meta
O navegador envia PageView, ViewContent, InitiateCheckout, Contact, AmostraAmpliada e FaqAberta, só depois que a visitante permite. **Purchase nunca sai do navegador**: só é registrado quando a Kirvano confirma o pagamento.

1. Cadastre `VITE_META_PIXEL_ID` (número do pixel) e `META_CAPI_TOKEN` (token secreto).
2. Invente uma senha longa e cadastre em `KIRVANO_WEBHOOK_TOKEN`.
3. Na Kirvano, em **Integrações > Webhooks**, crie um webhook com:
   - URL: `https://SEU-DOMINIO/api/kirvano-webhook`
   - Token: a mesma senha
   - Evento: **Compra aprovada**
4. Teste com `META_TEST_EVENT_CODE`. Apague essa variável ao terminar.

**Evite contar a venda duas vezes:** se o pixel também estiver ligado dentro da Kirvano, desative lá o evento de compra ou não use este webhook. Escolha um dos dois. Dentro do webhook, reenvios da mesma venda usam o mesmo código e a Meta os trata como um só evento.

Não coloque tokens em variáveis que começam com `VITE_`: elas aparecem no navegador. A única exceção é o ID do pixel, que é público.

## No computador
```
npm install
npm run dev      # abre a página para editar
npm test         # testa valores, token, UTMs e regra do Purchase
npm run build    # gera a versão final em dist/
```

Textos: `src/conteudo.ts` e `src/sections/Partes.tsx`. Preço: `src/config.ts` (mude também no checkout, em `src/conteudo.ts` e nas imagens, se houver). Páginas legais: `src/Legal.tsx`; peça a revisão do seu advogado.

Fontes Playfair Display e Inter: licença SIL Open Font License.
