🎓 Nexo Escolar

Sistema de Gestão Escolar

O Nexo Escolar é uma plataforma web completa para gestão escolar, permitindo a administração de usuários (Alunos, Professores e Responsáveis), lançamento de notas e faltas e controle financeiro.

O objetivo do projeto é centralizar diferentes processos de uma instituição de ensino em uma única plataforma, proporcionando maior organização e facilidade no gerenciamento das informações escolares.



📑 Índice

- "Sobre o Projeto" (#-sobre-o-projeto)
- "Funcionalidades" (#-funcionalidades)
- "Tecnologias Utilizadas" (#-tecnologias-utilizadas)
- "Clean Code e Refatoração" (#-clean-code-e-refatoração)
- "Tratamento de Exceções" (#-tratamento-de-exceções)
- "Testes Unitários" (#-testes-unitários)
- "Estrutura do Projeto" (#-estrutura-do-projeto)



📌 Sobre o Projeto

O Nexo Escolar foi desenvolvido como um sistema de gestão escolar utilizando tecnologias web e integração com o Firebase.

A plataforma reúne funcionalidades acadêmicas, administrativas e financeiras, permitindo que diferentes tipos de usuários utilizem o sistema de acordo com suas necessidades.



⚙️ Funcionalidades

🔐 Autenticação de Usuários

Login e cadastro integrados via Firebase Auth, com tratamentos de erros em tempo real.

👥 Gestão de Usuários — CRUD

Criação, listagem, edição e remoção de contas cadastradas armazenadas no Firebase Firestore.

📚 Lançamento de Notas e Faltas

Área para professores registrarem o desempenho acadêmico dos alunos.

💰 Gestão Financeira

Controle de mensalidades, geração de boletos e histórico de status:

- Pago
- Pendente
- Inadimplente



🛠️ Tecnologias Utilizadas

Front-end

- HTML5
- CSS3
- Flexbox
- CSS Grid
- Variáveis CSS
- JavaScript ES6+
- JavaScript Modules

Back-end e Banco de Dados

- Firebase Authentication
- Firebase Firestore

Estilização e Responsividade

- Google Fonts — Montserrat
- CSS Grid
- Flexbox
- Design moderno e responsivo

Testes

Foram solicitados 5 testes unitários e, no projeto Nexo Escolar, você encontrará todos eles implementados.



🧹 Clean Code e Refatoração

Durante o desenvolvimento do projeto foram aplicados conceitos de Clean Code com o objetivo de tornar o código mais organizado, legível e fácil de manter.

1. Separação de Responsabilidades

Separação entre manipulação do DOM e serviços de banco de dados:

auth.js
inicio.js
validador.js

Cada arquivo possui responsabilidades específicas dentro do funcionamento do sistema.

2. Nomenclatura Clara

Variáveis e funções foram nomeadas declarativamente em português para facilitar a leitura e compreensão do código.

3. Refatoração de Funções

Foi realizada a redução do acoplamento em manipuladores de tabelas, migrando para uma criação mais limpa baseada em elementos puros do DOM em vez da concatenação manual de strings utilizando "innerHTML".



⚠️ Tratamento de Exceções

O sistema previne e instrui erros do usuário durante o preenchimento dos formulários.

Exemplo de entrada incorreta

Caso o usuário tente realizar o login digitando apenas:

Aluno

no campo reservado para e-mail, o sistema identifica que a informação inserida não possui um formato válido.

Retorno visual do sistema

A requisição é impedida e o usuário recebe a seguinte mensagem:

«E-mail inválido: "Aluno". O campo de e-mail exige o formato com "@" e domínio (Exemplo correto: aluno@escola.com).»

Dessa forma, além de impedir uma entrada inválida, o sistema informa ao usuário como corrigir o problema.



🧪 Testes Unitários

O projeto contém os 5 testes unitários solicitados, responsáveis por verificar funcionalidades individuais do sistema.

Os testes foram adicionados para ajudar a garantir que determinadas funções apresentem os resultados esperados e para facilitar a identificação de possíveis erros durante o desenvolvimento.



📂 Estrutura do Projeto

O projeto foi organizado separando as responsabilidades entre os diferentes arquivos utilizados no sistema.

Nexo-Escolar/
│
├── index.html
├── inicio.html
│
├── css/
│   ├── estilo.css
│   └── inicio.css
│
├── js/
│   ├── auth.js
│   ├── firebase-config.js
│   ├── inicio.js
│   ├── script.js
│   └── validador.js
│
└── README.md

«A estrutura pode variar de acordo com a organização atual dos arquivos no repositório.»



🎯 Objetivo

O Nexo Escolar busca reunir em um único sistema funcionalidades importantes para a administração de uma instituição de ensino, facilitando o gerenciamento de usuários, informações acadêmicas e processos financeiros.



🎓 Nexo Escolar

Gestão acadêmica, administrativa e financeira em uma única plataforma.
