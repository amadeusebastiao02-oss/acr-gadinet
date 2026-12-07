# ACR GADINET — Especificação funcional

## Objectivo
Plataforma angolana de comércio de produtos digitais, com produtores, clientes, afiliados e administração central. A experiência deve ser mobile-first, em português de Portugal, com valores em Kz.

## Perfis e permissões
- **Cliente:** consultar ofertas, comprar, submeter comprovativo, consultar encomendas e aceder aos produtos pagos.
- **Afiliado:** candidatar-se ao programa, obter código/link por produto, acompanhar cliques, vendas atribuídas, comissões e levantamentos.
- **Produtor:** criar e gerir produtos próprios, definir preço e comissão dentro dos limites permitidos, consultar vendas e gerir comunidades associadas.
- **Moderador:** apoiar a análise de conteúdos e pedidos, sem acesso a segredos de pagamento nem permissões de administrador.
- **Administrador:** gerir utilizadores, produtos, encomendas, comprovativos, comissões, comunidades e configurações.

## Fluxo de compra
1. O visitante abre a página de um produto e pode usar um link de afiliado.
2. A aplicação regista a atribuição no servidor, com validade e regras anti-fraude.
3. O comprador preenche nome, telefone e, opcionalmente, e-mail.
4. É criada uma encomenda com estado `pending_payment`.
5. O comprador paga por um método apresentado pela plataforma e pode enviar comprovativo.
6. A encomenda passa a `under_review`; o administrador verifica o pagamento.
7. Só após confirmação, a encomenda passa a `paid`, a comissão é calculada no servidor e o acesso digital é libertado.

## Pagamentos em Angola
- Multicaixa Express: 937 397 971.
- Entidade de referência informada: 10116.
- Não simular referências variáveis nem confirmação automática. A integração de referências deve ser feita com um prestador autorizado.
- Até existir integração, manter pagamento pendente e permitir validação manual por administrador.
- Não recolher nem guardar números completos de cartões, PIN ou códigos de segurança.

## Programa de afiliados
- Cada afiliado aprovado recebe um código único.
- Cada link identifica produto e afiliado.
- A atribuição final deve ser validada no backend; nunca confiar num valor de comissão enviado pelo navegador.
- Comissão por produto, com estados pendente, aprovada, paga e revertida.
- Reverter comissão em caso de reembolso/cancelamento conforme regras publicadas.

## Produtos digitais
- Campos: nome, slug, descrição, categoria, preço em Kz, imagem de capa, estado, produtor e percentagem de comissão.
- O ficheiro de entrega deve ficar em armazenamento privado.
- O acesso é emitido através de URL temporário ou endpoint autenticado após confirmação de pagamento.

## Segurança e privacidade
- Supabase Auth para autenticação.
- PostgreSQL com RLS em todas as tabelas expostas.
- Papéis atribuídos apenas por fluxo administrativo seguro; nunca aceitar role enviado pelo utilizador no registo.
- Comprovativos em bucket privado, com validação de tipo, tamanho e autorização.
- Segredos, chaves privadas e Meta Conversions API apenas no servidor.
- Registar acções administrativas importantes e limitar tentativas de login e submissão de comprovativos.

## Interface
- Identidade visual: azul-marinho/preto, dourado metálico e branco.
- Layout responsivo, prioridade a telemóveis Android.
- Painel administrativo com visão geral, produtos, afiliados, encomendas, comissões, comunidades e definições.
- Estados vazios claros e dados de demonstração sempre identificados como demonstração.

## Critérios mínimos de aceitação
- Um utilizador não consegue consultar encomendas, comprovativos ou comissões de terceiros.
- Um cliente não consegue marcar a própria encomenda como paga.
- Um afiliado não consegue alterar a própria taxa de comissão nem aprovar a própria conta.
- Um produto digital não é entregue antes de pagamento confirmado.
- O painel não apresenta métricas fictícias como vendas reais.
