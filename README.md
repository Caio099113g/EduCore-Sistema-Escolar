# Nexo Escolar-Sistema-Escolar

Nexo Escolar - Sistema de Gestão Escolar

1) O Nexo Escolar é uma plataforma web completa para gestão escolar, permitindo a administração de usuários (Alunos, Professores, Responsáveis), lançamento de notas/faltas e controle financeiro.

---

 2) Funcionalidades

- Autenticação de Usuários: Login e cadastro integrados via Firebase Auth com tratamentos de erros em tempo real
- Gestão de Usuários (CRUD): Criação, listagem, edição e remoção de contas cadastradas armazenadas no Firebase Firestore
- Lançamento de Notas e Faltas: Área para professores registrarem o desempenho acadêmico dos alunos
- Gestão Financeira: Controle de mensalidades, geração de boletos e histórico de status (Pago, Pendente, Inadimplente)

---

3) Tecnologias Utilizadas

- Frontend: HTML5, CSS3 (com Flexbox e Variáveis CSS), JavaScript ES6+ (Módulos)
- Backend & Database: Firebase Auth & Firebase Firestore
- Estilização e Responsividade: Google Fonts (Montserrat), Design Moderno com suporte CSS Grid/Flexbox
- Testes Unitários: Foram pedidos 5 e aqui na Nexo Escolar, voce vai encontrar todos eles.

---

4) Aplicabilidade de Clean Code e Refatoração

1. Separação de Responsabilidades: Separação entre manipulação do DOM e serviços de banco de dados (`auth.js`, `inicio.js`, `validador.js`).
2. Nomenclatura Clara: Variáveis e funções nomeadas declarativamente em português para facilidade de leitura.
3. Refatoração de Funções: Redução do acoplamento em manipuladores de tabelas, migrando para criação limpa baseada em elementos puros do DOM em vez de concatenação manual de strings `innerHTML`.

---

5) Tratamento de Exceções

O sistema previne e instrui erros do usuário em entradas de formulários:
Exemplo de Entrada Incorreta: Se o usuário tentar logar digitando apenas a palavra `Aluno` no campo reservado para e-mail.
Retorno Visual: O sistema intercepta o evento, impede a requisição e exibe a mensagem detalhada:
  > E-mail inválido: "Aluno". O campo de e-mail exige o formato com "@" e domínio (Exemplo correto: aluno@escola.com).
