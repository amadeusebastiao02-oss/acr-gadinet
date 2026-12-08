# ACR GADINET V2 — Plano de implementação

## Objectivo
Evoluir a base existente para uma plataforma independente de marketplace e academia online, orientada para Angola, em português, mobile-first e com moeda AOA/Kz.

## Princípios
- Construir sobre a aplicação React + TypeScript + Vite já existente.
- Não depender da Cursinha nem da Kambafy.
- Não apresentar dados de demonstração como transacções reais.
- Não conceder acessos com base apenas na página de obrigado do checkout.
- Não activar pagamentos automáticos sem credenciais, contrato e confirmação do fornecedor.
- Não permitir auto-elevação de privilégios para administrador.
- Não publicar nem activar serviços pagos sem autorização do proprietário.

## Áreas da plataforma
1. Painel do proprietário: receitas, despesas, saldo, vendas, encomendas, comissões, saques, reembolsos, relatórios e exportação.
2. Gestão de utilizadores: alunos, clientes, produtores, afiliados, moderadores e administradores.
3. Marketplace: criação e gestão de produtos, preços, páginas, afiliados e regras de comissão.
4. Academia: cursos, módulos, aulas, vídeos, materiais, progresso e downloads privados.
5. Comunidade: membros, publicações, comunicados, calendário, aulas ao vivo e gravações.
6. Checkout e pagamentos: arquitectura preparada para PayPay Angola, Multicaixa Express, referências e transferências, dependente de credenciais e webhooks verificados.
7. Segurança: Supabase Auth, Postgres, Storage privado, RLS, controlo de acesso por função, registos de auditoria e segredos apenas no backend.

## Fluxo de compra e acesso
- Receber a notificação de pagamento no backend e validar assinatura/estado junto do prestador.
- Só depois de confirmação válida marcar a encomenda como paga.
- Criar a conta com o email do checkout ou associar a compra a uma conta existente.
- Enviar convite seguro para definição de palavra-passe.
- Conceder apenas os cursos, conteúdos e comunidades incluídos no produto comprado.
- Processar notificações repetidas de forma idempotente, sem duplicar contas, encomendas ou acessos.

## Painel financeiro
- Registar receitas e despesas com data, categoria, método, referência, estado e descrição.
- Separar movimentos reais, pendentes e dados de teste.
- Calcular saldo a partir dos movimentos persistidos.
- Permitir filtros e exportação CSV.
- Registar saques, comissões, reembolsos e reconciliações com trilho de auditoria.

## Interface
- Identidade visual azul-marinho/preto, dourado e branco.
- Experiência optimizada para telemóveis Android.
- Área do aluno com catálogo visual de cursos, continuar a assistir, progresso, aulas ao vivo, gravações e materiais.

## Critérios de conclusão
- Autenticação funcional e permissões verificadas no servidor.
- Persistência real na base de dados.
- Políticas RLS testadas em todas as tabelas expostas.
- Uploads privados e links temporários.
- Fluxos de compra e acesso testados com pagamentos em sandbox ou estados manuais claramente identificados.
- Build sem erros e documentação das variáveis de ambiente necessárias.
