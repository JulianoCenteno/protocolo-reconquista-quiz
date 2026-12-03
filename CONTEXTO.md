# Contexto do projeto: Protocolo de la Reconquista

Este documento resume tudo o que foi feito na conversa com o Claude (nov–dez 2026), para continuar o trabalho no Claude Code, no Codex ou em qualquer outro assistente.

## O que é

Funil completo de um infoproduto em **espanhol**, preço em **dólares**, para homens que querem reconquistar a ex-parceira:

1. **Quiz gamificado** (`index.html`): recriação mais gamificada do quiz original de protocolodelreconquista.shop.
2. **Back-redirect** (`back/`): oferta com desconto para quem tenta sair do quiz.
3. **Checkout** com 2 order bumps (na plataforma Digital Hub, ainda não configurada).
4. **Upsell** (`oferta-especial/`) e **downsell** (`ultima-oportunidad/`).
5. **App de entrega** (`app/`): PWA com acesso por código, aulas, Ruta de 15 Días, mensagens, diário, botão 🆘 e ebooks em PDF.

- Hospedagem: GitHub Pages, repositório `julianocenteno/protocolo-reconquista-quiz` (branch `main`, raiz).
- Quiz: https://julianocenteno.github.io/protocolo-reconquista-quiz/
- App: https://julianocenteno.github.io/protocolo-reconquista-quiz/app/?code=RECONQUISTA
- Para testar tudo liberado: `?code=RECONQUISTAVIP` (não divulgar).

## Estrutura

```
index.html              Quiz (HTML/CSS/JS num arquivo só). Bloco CONFIG no topo do script.
back/index.html         Back-redirect. Config: const BACK = {checkoutUrl, priceOld, priceNew}
oferta-especial/        Upsell "Hombre Inolvidable" $27. Config: const OFFER = {...}
ultima-oportunidad/     Downsell, mesmo produto, $17
app/index.html          PWA. CONFIG.codes (códigos -> produtos), CONFIG.buy (links de compra)
app/content-core.js     10 módulos do Protocolo + Ruta de 15 Días
app/content-bonus.js    7 bônus + 21 mensagens
app/content-extras.js   Pack de Mensajes (bump1), Plan Anti-Recaída (bump2), Hombre Inolvidable (upsell) + 30 desafios
app/ebooks/*.pdf        11 ebooks gerados
app/manifest.json, sw.js, icon-192/512.png
ebooks-src/             Textos dos ebooks (books/*.js) + build.js (Node + Playwright -> PDF)
images/                 site/logo.webp, quiz-source/*, bonos/bono-1..7.webp, depoimentos/
FUNIL.md                Guia de configuração do funil (produtos, códigos, entrega, bumps)
```

## Quiz: detalhes técnicos

- `CONFIG`:
  - `checkoutUrl`: ainda **Kiwify** `https://pay.kiwify.com/9H0h1AJ`. **Trocar pela Digital Hub.**
  - `price` "$19,90", `priceOld` "$297", `vslEmbed` "" (vídeo a subir), `musicUrl` "" (opcional).
  - `testimonials`: `images/depoimentos/depoimento-1..6.webp`. O usuário sobe as imagens.
  - `bonusImages`, `painImages`, `logo`.
- Motor: array `STEPS` + objeto de renderers `R` (intro, q, grid, analyze, result, proof, build, chest = jogo de 6 cartas, offer). Estado em `S`.
- Gamificação:
  - O saldo acumula em dólares (não XP e não aparece como desconto); não mostrar valores nos botões de resposta.
  - Sons WebAudio em cada etapa e trilha generativa (`MUSIC`, Am–F–C–G).
  - Confete, badges, jogo de 6 cartas em que sempre sai o jackpot.
  - Gatilhos: reta final, espelho das respostas, perfil bloqueado, bônus surpresa, validação, modal de saída, popstate leva ao `back/`.
- Back-redirect: checkout ainda Kiwify `https://pay.kiwify.com/nuteROc`, de $19,90 por $12,90. **Trocar pela Digital Hub.**

## App: códigos de acesso

| Código | Libera |
|---|---|
| RECONQUISTA | Produto principal (10 módulos, Ruta 15, 7 bônus, mensagens) |
| MENSAJES | Order bump 1: Pack de Mensajes ($7,90) |
| ANTIRECAIDA | Order bump 2: Plan Anti-Recaída ($9,90) |
| INOLVIDABLE | Upsell/downsell: Hombre Inolvidable ($27 / $17) |
| RECONQUISTAVIP | Tudo (suporte/testes) |

- O link com `?code=XXX` ativa o acesso automaticamente.
- O progresso fica em `localStorage` (`prq_app_v1`).
- Os códigos ficam no próprio site: são proteção fraca, e isso é aceito.

## Estilo visual

- Fundo escuro `#09090b`, vermelho `#ef4444`, dourado `#fbbf24`, verde nos CTAs.
- Fontes: Inter + Bricolage Grotesque. Nos ebooks: Cinzel + Inter.
- Capas dos bônus feitas no Canva (design `DAHbMMkgR4o`, 7 páginas, todas com o mesmo padrão: preto, moldura dourada, título vermelho).
- O logo é um coração sem fundo, com brilho vermelho em volta (sem card).

## Limites de conteúdo (combinados e mantidos)

- Nada de táticas de ciúmes ou "medo de perder" ("Truco de los Celos" virou "Vida Propia").
- Nada de "frases hipnóticas" ou manipulação ("Frases para el Reencuentro", "Mensajes que Reconectan").
- Bloqueio se respeita: nada de contornar bloqueio (Bônus 2 = "Qué Hacer si Te Bloqueó").
- Bônus 6 = "Intimidad y Conexión en la Pareja" (consentimento, sem "obsessão sexual").
- Sem depoimentos fabricados, sem card falso de psicóloga verificada, sem card falso de reportagem. O carrossel de depoimentos é genérico e o usuário coloca depoimentos reais.

## Pendências

1. **Digital Hub** (plataforma do usuário):
   - criar os 5 produtos (principal $19,90, bump1 $7,90, bump2 $9,90, upsell $27, downsell $17);
   - colocar os checkouts no quiz (`CONFIG.checkoutUrl`), em `back/` (`BACK.checkoutUrl`), em `oferta-especial/` e `ultima-oportunidad/` (`OFFER.checkoutUrl`, hoje com o marcador `COLE-AQUI-...`) e no app (`CONFIG.buy`);
   - configurar os redirecionamentos: obrigado do principal → upsell, recusa → downsell, final → app;
   - colocar o link do app + código no e-mail de entrega.
2. Subir o vídeo da VSL e colocar em `CONFIG.vslEmbed`.
3. Subir as imagens de depoimentos reais em `images/depoimentos/`.
4. Pixels/UTMify: há marcadores nas páginas de upsell e downsell.

## Como rodar localmente

```bash
python3 -m http.server 8765      # na raiz do repositório
# quiz: http://localhost:8765/   app: http://localhost:8765/app/?code=RECONQUISTAVIP
node ebooks-src/build.js          # gera os PDFs de novo (precisa de: npm i playwright)
```

Observação: o `build.js` usa a fonte Inter instalada no sistema (`/usr/share/fonts/opentype/inter/`). Em outro computador, ajuste a função `IN` para o caminho da Inter local.
