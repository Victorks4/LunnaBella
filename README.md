# Luna Bella

Loja virtual demonstrativa de moda feminina. O catálogo reúne as coleções Atemporal, Jovem e Modesta, com busca, filtros, ordenação, favoritos e sacola salva no navegador.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Executar localmente

```bash
npm install
npm run dev
```

O Vite informa o endereço local no terminal. Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Entrega e CEP

Na finalização, a consulta ViaCEP preenche rua, bairro, cidade e estado. Número e complemento são informados pelo cliente. O pedido de demonstração é aberto no WhatsApp da loja para confirmação de valores e frete.

## Tecnologias

- HTML, CSS e JavaScript
- Vite e Tailwind CSS
- GSAP para animações sutis, respeitando a preferência por movimento reduzido
- ViaCEP para consulta de endereço

O carrinho e os favoritos são guardados no armazenamento local do navegador. O catálogo e o checkout não usam banco de dados nem processam pagamentos.
