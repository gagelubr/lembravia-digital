# Lembravia Digital

Crie a estrutura inicial de uma aplicação web SaaS chamada Lembravia, destinada ao gerenciamento de homenagens digitais personalizadas.



A loja virtual, os pagamentos e o checkout serão gerenciados externamente pela Yampi. Esta aplicação será exclusivamente operacional.



Nesta primeira etapa, implemente apenas as funcionalidades abaixo.



1. Integração com Supabase



Utilize um projeto Supabase externo como backend principal.



Configure:



- Supabase Database (PostgreSQL).

- Supabase Auth.

- Supabase Storage.

- Variáveis de ambiente.

- Migrations SQL.

- Row Level Security (RLS).



Utilize React, TypeScript, Tailwind CSS e shadcn/ui.



Não utilize dados simulados ou localStorage como banco de dados.



2. Estrutura inicial do banco de dados



Crie as seguintes tabelas:



profiles



- id (UUID vinculado ao auth.users).

- full_name.

- email.

- phone.

- status (active ou inactive).

- created_at.

- updated_at.



user_roles



- id.

- user_id.

- role (admin ou customer).

- created_at.



audit_logs



- id.

- user_id.

- action.

- entity_type.

- entity_id.

- metadata.

- created_at.



Configure chaves estrangeiras, índices, restrições de integridade e atualização automática dos campos updated_at.



Prepare a estrutura para expansão futura, sem criar tabelas de pedidos, produtos ou homenagens nesta etapa.



3. Sistema de autenticação



Implemente utilizando Supabase Auth:



- Login com e-mail e senha.

- Recuperação de senha.

- Redefinição de senha.

- Verificação de e-mail.

- Encerramento de sessão.

- Persistência segura da sessão.

- Redirecionamento conforme o perfil do usuário.

- Tratamento de sessões expiradas.

- Alteração de senha.



Não permitir cadastro público nesta etapa.



Os clientes futuramente receberão acesso após realizarem uma compra na Yampi.



O primeiro administrador deverá ser configurado manualmente e de maneira segura pelo responsável do projeto.



Não utilizar credenciais padrão ou senhas fixas no código.



4. Perfis de acesso



Administrador:



- Acesso ao painel administrativo.

- Gerenciamento de usuários.

- Visualização dos registros de auditoria.

- Ativação e desativação de contas.



Cliente:



- Acesso exclusivo à própria área.

- Visualização e edição dos próprios dados autorizados.

- Alteração de senha.

- Sem acesso ao painel administrativo.



Impedir que usuários alterem suas próprias permissões ou status.



5. Segurança



Implemente segurança desde a fundação do projeto:



- RLS em todas as tabelas expostas.

- Isolamento dos dados entre usuários.

- Validação de permissões no backend.

- Proteção das rotas administrativas.

- Princípio do menor privilégio.

- Proteção contra escalonamento de privilégios.

- Bloqueio de operações protegidas para contas desativadas, inclusive com sessões existentes.

- Proteção contra acesso indevido por manipulação de IDs.

- Limitação de tentativas de autenticação.

- Mensagens de erro que não revelem a existência de contas.

- Registro de operações administrativas relevantes.



Nunca exponha a chave service_role no frontend.



Não utilize metadados editáveis pelo usuário para determinar permissões administrativas.



Não permita que clientes escrevam ou alterem registros de auditoria.



Utilize Edge Functions para operações administrativas privilegiadas, quando necessário.



Prepare o Supabase Storage para utilização futura com armazenamento privado. Não implemente uploads nesta etapa.



6. Rotas iniciais



Crie as seguintes rotas:



- /login

- /recuperar-senha

- /redefinir-senha

- /admin

- /admin/usuarios

- /admin/auditoria

- /admin/configuracoes

- /minha-conta



Usuários não autenticados devem ser redirecionados para o login ao tentar acessar áreas protegidas.



Usuários autenticados devem acessar somente as rotas autorizadas para seu perfil.



7. Identidade visual



Nome: Lembravia.



Slogan: Momentos passam. Memórias ficam.



Paleta de cores:



- Dourado: #D4A843

- Dourado escuro: #AD8B49

- Branco: #FFFFFF

- Bege: #F5F0E8

- Preto: #202020

- Cinza claro: #F4F4F4



Utilize fontes Inter e Playfair Display.



Crie uma interface elegante, minimalista e profissional, totalmente responsiva.



Evite gradientes excessivos e elementos visuais genéricos.



Toda a aplicação deverá estar em português do Brasil.



8. Tela de login



A tela deverá possuir:



- Logotipo tipográfico da Lembravia.

- Campo de e-mail.

- Campo de senha.

- Botão para mostrar ou ocultar senha.

- Botão Entrar.

- Link Esqueci minha senha.

- Indicador de carregamento.

- Mensagens de erro.

- Layout responsivo.



Não exibir opção de cadastro público.



9. Painel administrativo inicial



Crie uma estrutura de painel SaaS com menu lateral recolhível e cabeçalho contendo o perfil do administrador.



Menu inicial:



- Visão geral.

- Usuários.

- Auditoria.

- Configurações.

- Sair.



O dashboard deverá apresentar apenas informações reais disponíveis no banco de dados.



Não criar indicadores fictícios, módulos de vendas ou funcionalidades que ainda não foram implementadas.



10. Testes e conclusão



Antes de finalizar, valide:



- Login administrativo.

- Login de cliente.

- Recuperação de senha.

- Encerramento de sessão.

- Proteção das rotas.

- Bloqueio de contas desativadas.

- Isolamento entre usuários.

- Políticas RLS.

- Impossibilidade de um cliente se tornar administrador.

- Ausência de chaves secretas no frontend.

- Responsividade.



Ao concluir, informe quais tabelas, políticas e funcionalidades foram implementadas, quais testes foram realizados e quais configurações precisam ser feitas manualmente no Supabase.



Não invente resultados de testes.



Não implemente funcionalidades adicionais. Finalize apenas a fundação do sistema e aguarde o próximo prompt.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ab34dce6-d9ac-41e2-b0a1-c8bb519ec673).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
