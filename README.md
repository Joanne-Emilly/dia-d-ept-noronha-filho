# Seu futuro em Desenvolvimento de Sistemas
Aplicação da Feira das Profissões do CETI Dr. Noronha Filho. O conteúdo é ilustrativo e a distribuição por série depende de validação da escola.

## Executar
Abra public/index.html no navegador, inclusive offline. Para usar um servidor, execute `python -m http.server 8000 --directory public` na raiz e visite http://localhost:8000.

## Editar
- public/trilha.js reúne as três etapas na ordem de exibição, com título, aprendizado, prática e entrega.
- public/perguntas.js contém as perguntas, quatro alternativas por item, índice correto (0 para a primeira, 3 para a última) e explicação. Mantenha pelo menos cinco perguntas diferentes.
- public/site.js contém componentes, projetos, carreiras e lógica do jogo. Para apresentar trabalhos reais, edite o bloco “Trabalhos reais das turmas” em public/index.html.
- public/estilo.css define cores, tipografia e layout responsivo.

## Publicar
Importe o repositório na Vercel, selecione o preset Other e mantenha a raiz do projeto. O arquivo vercel.json define public como diretório de saída. A aplicação dispensa build, variáveis de ambiente e banco de dados.

## No estande
Cada rodada sorteia cinco questões sem repetição. A confirmação bloqueia a escolha. Confira presencialmente a tela de cinco acertos e use “Iniciar nova partida” para o próximo visitante. Recarregar a página encerra a sessão em memória. Nenhum dado pessoal é solicitado.
