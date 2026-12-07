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

## Estrutura acrescentada

- `supabase/migrations/0001_initial_schema.sql`: primeira proposta de esquema PostgreSQL, perfis, produtos, afiliados, encomendas, comprovativos, comissões, comunidades e políticas RLS.
- `docs/PLATFORM_SPEC.md`: requisitos funcionais, fluxos de compra, regras de afiliados, pagamentos e critérios de segurança.

A migração SQL é uma base inicial para revisão e aplicação num projecto Supabase; ainda não foi aplicada a uma base de dados activa nem testada num ambiente de produção.

## Próximas etapas

1. Criar projecto Supabase e configurar variáveis de ambiente.
2. Rever e aplicar a migração SQL num ambiente de desenvolvimento.
3. Ligar autenticação e formulários reais ao painel React.
4. Implementar Edge Functions para criação de encomendas, atribuição de afiliados e cálculo de comissões.
5. Configurar armazenamento privado para comprovativos e ficheiros digitais.
6. Integrar gateway de pagamentos autorizado e Meta Pixel/Conversions API com segredos apenas no backend.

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
