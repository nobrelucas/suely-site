# Suely Produtos Gourmet — Landing Page

## Estrutura de pastas

```
suely/
├── index.html              ← Página principal (estrutura e conteúdo)
├── README.md               ← Este arquivo
│
├── css/
│   ├── base.css            ← Reset, variáveis CSS, tipografia, botões
│   ├── header.css          ← Pré-header e navbar
│   ├── hero.css            ← Seção banner principal
│   ├── sections.css        ← Produtos, Como pedir, Sobre, Revenda, Galeria, Localização, CTA
│   └── footer.css          ← Rodapé e botão flutuante do WhatsApp
│
├── js/
│   └── main.js             ← Scroll reveal, navbar shadow, smooth scroll, active nav
│
└── assets/
    ├── icons/
    │   └── logo.jpeg       ← Logo/ícone da marca (pré-header, navbar, footer, favicon)
    ├── video/
    │   └── mascote.mp4     ← Vídeo do mascote (hero)
    └── images/             ← Pasta para fotos reais (galeria, sobre, produtos)
        └── (vazia — adicione as fotos aqui)
```

---

## Como fazer manutenção no VS Code

### Alterar cores da marca
Abra `css/base.css` e edite as variáveis em `:root`:
```css
--pink:    #E91E8C;   /* rosa principal */
--yellow:  #F5C400;  /* amarelo principal */
```
A alteração propaga automaticamente para todo o site.

### Adicionar fotos reais

1. Salve as fotos em `assets/images/`
2. Abra `index.html` e localize os comentários `<!-- FOTO DA LOJA -->` ou os `.gal-item`
3. Substitua o emoji pela tag de imagem:

```html
<!-- Antes -->
<div class="gal-item reveal">🏪</div>

<!-- Depois -->
<div class="gal-item reveal">
  <img src="assets/images/fachada.jpg" alt="Fachada da loja" />
</div>
```

### Adicionar o Google Maps

1. Acesse [maps.google.com](https://maps.google.com)
2. Busque o endereço da loja
3. Clique em **Compartilhar → Incorporar um mapa**
4. Copie o `<iframe>`
5. Em `index.html`, substitua o bloco `.map-frame` pelo iframe copiado:

```html
<iframe
  src="https://www.google.com/maps/embed?pb=SEU_ID_AQUI"
  width="100%"
  height="360"
  style="border:0; border-radius:20px; box-shadow:0 8px 32px rgba(43,26,0,.10);"
  allowfullscreen
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade">
</iframe>
```

### Atualizar preços ou textos
Todos os textos estão em `index.html`, dentro das seções identificadas por comentários `<!-- ══ NOME DA SEÇÃO ══ -->`.

### Adicionar novo produto
Copie um bloco `.produto-card` em `index.html` e ajuste o conteúdo. Para mudar a cor, altere a classe `.c-pink`, `.c-yellow` ou `.c-green` — ou crie uma nova variante em `css/sections.css`.

### Alterar o número do WhatsApp
Busque e substitua `5583993064889` em `index.html` pelo número correto (formato: `55` + DDD + número, sem espaços).

---

## Deploy no Netlify

1. Acesse [netlify.com](https://netlify.com) e crie uma conta gratuita
2. Na tela inicial, arraste **toda a pasta `suely/`**
3. O site sobe em menos de 1 minuto com URL temporária (ex: `suely.netlify.app`)
4. Para conectar o domínio `.com.br`:
   - Registre o domínio no [Registro.br](https://registro.br) (~R$40/ano)
   - No Netlify: **Site settings → Domain management → Add domain**
   - Configure os nameservers conforme indicado pelo Netlify

> ⚠️ O domínio deve estar registrado no **nome do dono do negócio**, não do desenvolvedor.
