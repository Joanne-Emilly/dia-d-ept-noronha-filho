# Dia D EPT · Seu futuro em Desenvolvimento de Sistemas

Site da Feira das Profissões do CETI Dr. Noronha Filho. Estudantes do 9º ano podem explorar os três anos do Curso Técnico em Desenvolvimento de Sistemas, conhecer trabalhos das turmas e participar do desafio de informática básica.

[Acessar o site da feira](https://dia-d-ept-noronha-filho.vercel.app/)

## O que o visitante encontra

- **Curso e carreiras.** Apresentação da Profª Joanne Emilly, trilha por série com disciplinas, carga horária, habilidades e exemplos de projetos, além de caminhos profissionais e uma seção sobre a Campus Party Weekend Piauí. Os exemplos de atividades são ilustrativos. A escola deve validar a distribuição curricular por série.
- **Galeria.** A aba Projetos dos alunos reúne os trabalhos publicados. A aba Jogos dos alunos aguarda os primeiros jogos das turmas. A aba de ideias apresenta propostas para desenvolver em aula.
- **Mural de ideias.** Na abertura, o visitante pode sugerir um jogo, site ou aplicativo para a escola. O formulário aceita até 1.000 caracteres e confirma o recebimento na tela.
- **Quiz do estande.** Cada rodada sorteia cinco questões sem repetição. Depois de confirmar cada resposta, o visitante recebe uma explicação. Quem acertar todas deve mostrar o resultado à equipe para receber o brinde. Use **Iniciar nova partida** para o próximo visitante.

## Projetos dos alunos

| Projeto | Acesso |
| --- | --- |
| Bugdroid · A história do mascote do Android | [Visitar o site](https://bugdroid-tan.vercel.app/) |
| Sistema de Reserva de Espaços e Recursos Escolares | [Abrir o sistema com login](https://sistema-de-agendamentos-seven.vercel.app/src/html/login.html) |
| Porteiro Digital | [Acessar o projeto](https://porteiro-digital-cetidrnoronhafilho.netlify.app/) |

## Executar no computador

Para testar a navegação, as abas e o quiz, execute na raiz do repositório com Python 3 instalado:

```sh
python -m http.server 8000 --directory public
```

Abra <http://localhost:8000>. Para testar também o envio de ideias, use `vercel dev` na raiz com o projeto Vercel vinculado e acesso ao armazenamento configurado. O servidor do Python serve apenas os arquivos estáticos.

## Onde editar

| Arquivo | Conteúdo |
| --- | --- |
| [public/index.html](public/index.html) | Textos de apresentação, eventos e cartões da galeria. Para incluir um trabalho, acrescente um `article` com título, descrição e link no painel `trabalhos-reais`. Para publicar o primeiro jogo, substitua a mensagem do painel `jogos-dos-alunos`. |
| [public/trilha.js](public/trilha.js) | Etapas da trilha e componentes curriculares por série. |
| [public/perguntas.js](public/perguntas.js) | Banco do quiz. Cada item contém pergunta, quatro alternativas, índice da correta (0 a 3) e explicação. Mantenha pelo menos cinco perguntas distintas. |
| [public/site.js](public/site.js) | Navegação pelas séries e abas, sugestões de projetos, carreiras, tema e lógica do quiz. |
| [public/estilo.css](public/estilo.css) | Cores, tipografia e layout responsivo. |
| [public/ideias.js](public/ideias.js) | Validação do formulário, envio e mensagens de confirmação ou falha. |
| [api/ideias.js](api/ideias.js) | Recebimento das ideias, gravação privada no Vercel Blob e exportação em CSV protegida pela chave `IDEIAS_EXPORT_KEY`. |

## Publicação na Vercel

Use o projeto existente `dia-d-ept-noronha-filho`, com a raiz do repositório como diretório do projeto. O [vercel.json](vercel.json) define `public` como saída do front-end em HTML, CSS e JavaScript. A função em `api/` atende o formulário. Mantenha o armazenamento privado e a chave de exportação configurados na Vercel.

Após publicar, abra o endereço público e confira a seção alterada. Para mudanças na galeria, abra a aba correspondente e teste o link do cartão.
