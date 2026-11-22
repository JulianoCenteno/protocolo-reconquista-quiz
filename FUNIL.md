# Funil completo: Protocolo de la Reconquista

```
Quiz (/)  ──►  Checkout Digital Hub ($19,90)  + 2 order bumps
   │                    │
   │ (sai)              ▼
   ▼             Upsell  /oferta-especial/      ($27)
Back-redirect           │ "No gracias"
 /back/ ($12,90)        ▼
                 Downsell /ultima-oportunidad/  ($17)
                        │
                        ▼
                 App  /app/  (acesso com código)
```

## 1. Produtos para criar na Digital Hub

| Produto | Preço sugerido | Tipo na Digital Hub | Código de acesso no app |
|---|---|---|---|
| Protocolo de la Reconquista (principal) | $19,90 | Produto principal | `RECONQUISTA` |
| Pack de Mensajes para Cada Situación | $7,90 | Order bump | `MENSAJES` |
| Plan Anti-Recaída | $9,90 | Order bump | `ANTIRECAIDA` |
| Hombre Inolvidable: Desafío de 30 Días | $27 | Upsell | `INOLVIDABLE` |
| Hombre Inolvidable (downsell) | $17 | Downsell (mesmo conteúdo) | `INOLVIDABLE` |

`RECONQUISTAVIP` libera tudo (para suporte e testes, não divulgue).

Os códigos ficam em `app/index.html`, no bloco `CONFIG.codes`. Dá para trocar a qualquer momento.

## 2. Entrega (área de membros / e-mail da Digital Hub)

Em cada produto, configure a entrega como **link externo** e coloque no e-mail de acesso:

- **Principal:** `https://SEU-USUARIO.github.io/SEU-REPO/app/?code=RECONQUISTA`
  O `?code=` já libera o acesso automaticamente. A pessoa só digita o nome.
- **Bumps / upsell:** mande o mesmo link do app + o código do produto, por exemplo:
  "Abre el app → Mi acceso → ingresa el código **MENSAJES**". Também funciona o link direto `.../app/?code=MENSAJES`.

## 3. Order bumps: textos prontos para o checkout

**Bump 1 · Pack de Mensajes para Cada Situación · $7,90**
> ✅ **¡SÍ! Quiero +40 mensajes extra listos para copiar.** Qué escribir si responde seco, si está enojada, si te escribe primero, en su cumpleaños y en fechas especiales. Nunca más te quedas sin saber qué decir. *Solo hoy por $7,90.*

**Bump 2 · Plan Anti-Recaída · $9,90**
> ✅ **¡SÍ! Quiero que cuando vuelva, sea para siempre.** El plan para construir una relación nueva y más fuerte: la conversación de los acuerdos, cómo discutir sin destruir y las señales de alerta de una recaída. *Solo hoy por $9,90.*

## 4. Upsell e downsell

- Em `oferta-especial/index.html` e `ultima-oportunidad/index.html`, troque o `checkoutUrl` no bloco `OFFER` pelos links da Digital Hub.
- Se quiser **upsell de 1 clique** (se a Digital Hub tiver): cole o script/botão que ela gera dentro de `<div id="upsell-1clic">`. O botão padrão some sozinho quando o script está lá.
- Na Digital Hub, configure:
  - a página de obrigado do principal → `.../oferta-especial/`
  - o "recusar" do upsell → `.../ultima-oportunidad/`
  - o obrigado final → `.../app/`

## 5. Links de compra dentro do app

Quando a pessoa toca num conteúdo bloqueado, o app abre os links de `CONFIG.buy` em `app/index.html` (`bump1`, `bump2`, `upsell`). Coloque aí os checkouts avulsos desses produtos: venda extra para quem não pegou no funil.

## 6. O app (PWA)

- Funciona no navegador e pode ser **instalado na tela inicial** (Android e iPhone). As instruções estão em "Mi acceso" dentro do app.
- Funciona offline depois do primeiro acesso.
- O progresso (aulas, Ruta 15 Días, diário, pontos) fica salvo no próprio celular.
- Conteúdo: `app/content-core.js` (10 módulos + Ruta 15 Días), `app/content-bonus.js` (7 bônus + mensagens), `app/content-extras.js` (bumps e upsell). Para editar um texto, edite direto nesses arquivos.

> ⚠️ Os códigos são simples (ficam no próprio site). Servem para organizar o acesso, não como proteção forte: quem tiver o link e o código entra. Para o ticket desse produto isso é normal. Se um dia vazar, é só trocar o código em `CONFIG.codes` e atualizar o e-mail da Digital Hub.

## 7. Ebooks em PDF (entregáveis)

Cada produto tem o seu ebook, para baixar dentro do app ("Tus ebooks en PDF" na tela inicial e no fim de cada módulo):

| Ebook | Páginas | Produto |
|---|---|---|
| Manual: Protocolo de la Reconquista | 41 | Principal |
| Bônus 1 a 6 + Regalo Sorpresa | 9–14 cada | Principal |
| Pack de Mensajes para Cada Situación | 12 | Order bump 1 |
| Plan Anti-Recaída | 14 | Order bump 2 |
| Hombre Inolvidable: Desafío de 30 Días | 20 | Upsell/downsell |

Os PDFs ficam em `app/ebooks/`. Se a plataforma tiver área de membros, dá para subir os PDFs lá também.
Os textos ficam em `ebooks-src/books/`; para gerar de novo: `node ebooks-src/build.js`.
