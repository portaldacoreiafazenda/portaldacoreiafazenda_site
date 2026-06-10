# Portal da Coreia — Website Oficial

**Restaurante coreano autêntico | Fazenda Rio Grande, Paraná**

Site estático pronto para deploy no GitHub Pages ou Vercel.

---

## 🗂️ Estrutura do Projeto

```
portal-da-coreia/
│
├── index.html          ← Home
├── cardapio.html       ← Cardápio online
├── contato.html        ← Contato e localização
├── style.css           ← Todos os estilos
├── script.js           ← JavaScript (nav, animações, form)
│
└── assets/
    ├── logo/
    │   └── logo.png         ← LOGO PRINCIPAL (PNG transparente)
    │
    ├── galeria/
    │   ├── galeria1.jpg     ← Foto galeria 1
    │   ├── galeria2.jpg     ← Foto galeria 2
    │   ├── galeria3.jpg     ← Foto galeria 3
    │   ├── galeria4.jpg     ← Foto galeria 4
    │   ├── galeria5.jpg     ← Foto galeria 5
    │   └── galeria6.jpg     ← Foto galeria 6
    │
    ├── menu/
    │   ├── haemul_pajeon.jpg
    │   ├── anchova.jpg
    │   ├── bossam.jpg
    │   ├── sundae.jpg
    │   ├── bulgogi_jeongol.jpg
    │   ├── haemul_jeongol.jpg
    │   ├── budae_jjigae.jpg
    │   ├── mandu_jeongol.jpg
    │   ├── doenjang_jjigae.jpg
    │   ├── gochujang_jjigae.jpg
    │   ├── sundubu_jjigae.jpg
    │   ├── kimchi_jjigae.jpg
    │   ├── bulgogi_carne.jpg
    │   ├── yangnyeom_galbi.jpg
    │   ├── kkotdeung_sim.jpg
    │   ├── usol.jpg
    │   ├── samgyeopsal.jpg
    │   ├── daeji_galbi_apm.jpg
    │   └── daeji_galbi_suave.jpg
    │
    └── pdf/
        └── cardapio.pdf     ← PDF DO CARDÁPIO (substitua aqui)
```

---

## 🔄 Como trocar imagens no GitHub

### Trocar o logo

1. Prepare o novo logo como **PNG com fundo transparente**
2. Nomeie o arquivo como `logo.png`
3. Faça upload em `assets/logo/logo.png` (substitua o arquivo existente)

### Trocar fotos da galeria

1. Prepare as fotos em formato JPG
2. Nomeie como `galeria1.jpg`, `galeria2.jpg`, etc.
3. Faça upload em `assets/galeria/` (substitua os arquivos)

### Trocar fotos dos pratos

1. Prepare a foto do prato
2. Use o mesmo nome do arquivo existente (ex: `bulgogi_carne.jpg`)
3. Faça upload em `assets/menu/`

### Trocar o PDF do cardápio

1. Exporte o cardápio como PDF
2. Nomeie como `cardapio.pdf`
3. Faça upload em `assets/pdf/cardapio.pdf`

---

## 🚀 Deploy na Vercel

1. Faça login em [vercel.com](https://vercel.com)
2. Clique em **New Project**
3. Importe o repositório do GitHub
4. Configure:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./` (raiz)
   - **Build Command:** *(deixe vazio)*
   - **Output Directory:** `./`
5. Clique em **Deploy**

Pronto! A Vercel detecta automaticamente sites estáticos HTML/CSS/JS.

---

## 🗺️ Atualizar o mapa do Google Maps

Em `contato.html`, localize o `<iframe>` e substitua o `src`:

1. Acesse [maps.google.com](https://maps.google.com)
2. Pesquise: `R. Manuel Claudino Barbosa, 1355, Fazenda Rio Grande, PR`
3. Clique em **Compartilhar** → **Incorporar mapa**
4. Copie o `src` do iframe gerado
5. Substitua no `contato.html`

---

## 📬 Ativar formulário de contato

Em `script.js`, localize o bloco **ENVIO REAL COM FORMSPREE** e:

1. Crie uma conta gratuita em [formspree.io](https://formspree.io)
2. Crie um novo formulário e copie o ID
3. Descomente o bloco `fetch()` no `script.js`
4. Substitua `SEU_FORM_ID` pelo ID do Formspree
5. Comente ou remova o bloco `setTimeout` abaixo

---

## 🎨 Personalizar cores

Todas as cores estão como variáveis CSS em `style.css`:

```css
:root {
  --c-paper:    #F0E8DC;   /* bege principal */
  --c-teal:     #4A9090;   /* verde petróleo */
  --c-orange:   #C8623E;   /* laranja queimado */
  --c-gold:     #C9A44A;   /* dourado */
  --c-brown:    #5A3C20;   /* marrom quente */
}
```

---

## 📞 Contato do restaurante

- **Endereço:** R. Manuel Claudino Barbosa, 1355 — Pioneiros, Fazenda Rio Grande, PR
- **WhatsApp:** +55 41 8785‑6778
- **Telefone:** +55 41 3539‑6778
- **E-mail:** portaldacoreia.restaurante@outlook.com
- **Instagram:** @portaldacoreia_fazenda
- **Horário:** Segunda a Sábado, 18h às 21h
