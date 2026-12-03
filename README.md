Leviathan Robotics
Acesse [aqui](https://leviathanroboticsbr.github.io/WebSite_Leviathan/)

Site institucional da equipe Leviathan Robotics, desenvolvido com HTML, CSS e JavaScript puro.
O site apresenta a equipe, seus projetos, conquistas, apoiadores e canais de contato. A interface utiliza um tema visual inspirado no oceano e inclui animações e ajustes para telas menores.
Estrutura dos arquivos
```text
leviathan_site/
├── index.html          # Estrutura e conteúdo das páginas
├── styles.css          # Aparência, layout e animações
├── script.js           # Interações e comportamentos
├── leviathan-logo.png  # Imagem da logo (adicione este arquivo)
└── README.md           # Este guia
```
> **Importante:** a pasta do projeto precisa conter a imagem `leviathan-logo.png`, pois o HTML a utiliza no menu. O arquivo da logo não está incluído neste pacote; coloque a imagem com esse nome na mesma pasta do `index.html`.
Como executar
Não é necessário instalar dependências nem utilizar um servidor para visualizar a versão estática.
Baixe e extraia os arquivos do projeto.
Confira se `index.html`, `styles.css` e `script.js` estão na mesma pasta.
Adicione `leviathan-logo.png` à pasta.
Abra o arquivo `index.html` em um navegador atualizado.
Para desenvolver, você pode abrir a pasta em um editor como o Visual Studio Code e editar os arquivos. Uma extensão de servidor local, como o Live Server, é opcional.
Tecnologias utilizadas
HTML5: organiza o conteúdo e as seções do site.
CSS3: define cores, tipografia, posicionamento, responsividade e animações.
JavaScript: controla efeitos de entrada durante a rolagem, navegação e formulário de contato.
Google Fonts: carrega as fontes Chakra Petch, IBM Plex Sans e IBM Plex Mono.
O site não utiliza frameworks ou bibliotecas JavaScript externas. As fontes do Google precisam de conexão com a internet para serem carregadas.
Recursos do site
Navegação por seções: Sobre, Equipe, Projetos, Conquistas, Patrocinadores e Contato.
Efeitos visuais e animações ao rolar a página.
Destaque no menu conforme a seção visualizada.
Menu adaptado para telas menores.
Links para redes sociais e GitHub.
Formulário que prepara uma mensagem no Gmail.
Como editar o conteúdo
Textos, nomes, projetos e links: edite o arquivo `index.html`.
Cores, fontes, espaçamentos e animações: edite o arquivo `styles.css`.
Interações, menu e formulário: edite o arquivo `script.js`.
Mantenha os três arquivos na mesma pasta, a menos que você também atualize os caminhos indicados no HTML.
Alterar o e-mail de contato
No `script.js`, procure a variável `recipient` e substitua o endereço pelo e-mail correto da equipe. O formulário abre uma janela do Gmail com os campos preenchidos; ele não envia a mensagem diretamente e depende de o visitante conseguir acessar o Gmail.
O link de e-mail exibido na seção de contato também está no `index.html`. Confira o endereço do atributo `href` do link `mailto:` e mantenha-o igual ao e-mail oficial da equipe.
Publicação
Por ser um site estático, ele pode ser hospedado em serviços de hospedagem de páginas estáticas, como GitHub Pages. Para publicar:
Envie os arquivos do projeto para um repositório.
Inclua também a imagem `leviathan-logo.png`.
Ative a hospedagem de páginas estáticas nas configurações do serviço escolhido.
Acesse o endereço gerado e teste os links, imagens e formulário.
Manutenção
Antes de publicar alterações, teste o site em computador e celular. Verifique especialmente os caminhos dos arquivos, os links externos, o endereço de e-mail e a exibição da logo.
