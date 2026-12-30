CLEITIN ENTERTAIMENTS — PRIMEIROS PASSOS

O QUE VEM NESTA PASTA
- index.html: estrutura das páginas e seções.
- style.css: visual escuro, azul e responsivo.
- games.js: catálogo que você edita para adicionar jogos.
- app.js: código que mostra os jogos automaticamente.

PUBLICAR PELO CELULAR
1. Entre em https://github.com e abra sua conta.
2. Toque no + e escolha New repository.
3. Nome sugerido: cleitin-entertaimentS (sem espaços).
4. Marque Public e crie o repositório.
5. Abra o repositório, escolha Add file > Upload files.
6. Envie TODOS os arquivos desta pasta para a raiz do repositório.
7. Faça Commit changes.
8. Abra Settings > Pages.
9. Em Build and deployment, escolha Deploy from a branch.
10. Selecione a branch main e a pasta /(root), depois Save.
11. Aguarde a publicação. O GitHub mostrará o endereço do site na seção Pages.

PUBLICAR UM APK
1. Abra o repositório e entre em Releases.
2. Crie uma nova release, informe uma etiqueta como v1.0.0.
3. Anexe o arquivo APK e publique a release.
4. Copie o endereço de download do APK.
5. Edite games.js e adicione um objeto no array GAMES, por exemplo:

const GAMES = [
  {
    title: "Nome do jogo",
    description: "Descrição do jogo.",
    version: "1.0.0",
    genre: "Aventura",
    downloadUrl: "COLE_AQUI_O_LINK_DO_APK"
  }
];

6. Salve games.js no GitHub com Commit changes. O jogo aparecerá no catálogo.

EQUIPE DE ADMINISTRAÇÃO
- O proprietário do repositório deve convidar cada administrador em Settings > Collaborators.
- Conceda acesso Write somente a pessoas de confiança.
- Administradores com acesso Write poderão alterar o site e os arquivos. Não compartilhe sua senha.
- O GitHub Pages não oferece painel privado de upload por si só; a publicação é feita pelo próprio GitHub.

IMPORTANTE
- O site é público. Não coloque senhas, tokens ou dados privados nos arquivos.
- Teste cada APK antes de publicar e informe versão e requisitos.
- A hospedagem do site pelo GitHub Pages é gratuita dentro dos limites e regras do GitHub. Arquivos APK devem ser anexados às Releases, não guardados na pasta do site.
