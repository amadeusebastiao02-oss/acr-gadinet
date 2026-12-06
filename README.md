# ACR GADINET

Plataforma de comércio digital, produtores e afiliados, preparada para o mercado angolano.

## Estado actual

Esta primeira entrega contém a base visual em React + TypeScript + Vite:
- Painel administrativo responsivo.
- Navegação para produtos, afiliados, encomendas, comissões, comunidades e definições.
- Catálogo inicial demonstrativo.
- Área de definições com instruções de pagamento em Angola.
- Estrutura preparada para ligação posterior a autenticação e base de dados.

**Importante:** os dados apresentados no painel são demonstrativos. Ainda não existe autenticação, persistência de encomendas, cálculo efectivo de comissões nem processamento automático de pagamentos.

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Para validar a compilação:

```bash
npm run build
```

## Próximas etapas

1. Ligar Supabase Auth e base de dados PostgreSQL.
2. Criar perfis e permissões: cliente, afiliado, produtor, moderador e administrador.
3. Implementar catálogo, encomendas e comprovativos de pagamento.
4. Implementar links de afiliado, atribuição de vendas e comissões no servidor.
5. Implementar comunidades e entrega de produtos digitais.
6. Integrar Meta Pixel e Conversions API com consentimento e segredos protegidos no backend.

## Pagamentos em Angola

As instruções fornecidas para configuração inicial são:
- Multicaixa Express: 937 397 971
- Entidade de referência: 10116

Não são geradas referências oficiais nesta aplicação. A emissão de referências variáveis exige integração com um prestador de pagamentos autorizado. Até essa integração, pagamentos devem permanecer pendentes até validação manual do administrador.

## Segurança

- Nunca colocar tokens secretos no frontend.
- Não armazenar dados de cartões bancários.
- Validar permissões e estado de pagamentos no servidor.
- Activar políticas RLS nas tabelas Supabase antes de expor dados.
- Configurar limites e validação para uploads e formulários.
