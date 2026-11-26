# Casa Prática: catálogo estático

Uma demonstração feita com HTML, CSS e JavaScript puros. Não precisa instalar nada nem compilar. Todos os arquivos necessários ficam no repositório; não há API nem serviço obrigatório. Funciona em endereços de projeto como `https://usuario.github.io/nome-do-repositorio/` porque os caminhos são relativos.

## Arquivos

- `index.html`: estrutura, textos fixos, título e metadados.
- `styles.css`: cores e visual.
- `script.js`: configuração, produtos e recursos interativos.
- `assets/icone.svg`: ícone próprio; adicione imagens de produtos nesta pasta.

## Publicar gratuitamente no GitHub Pages

1. Entre em https://github.com e acesse sua conta. Crie uma conta gratuita se necessário. Em contas gratuitas, use um repositório público para o Pages. O conteúdo publicado poderá ser visto por qualquer pessoa.
2. Toque em **New repository**, escolha um nome, por exemplo `casa-pratica`, marque **Public** e crie o repositório. Não coloque senhas, chaves ou informações privadas nele.
3. Na página do repositório, selecione **Add file > Upload files**. Envie `index.html`, `styles.css`, `script.js`, `README.md` e a pasta `assets` com seu conteúdo. Se o navegador não enviar a pasta, use **Add file > Create new file**, digite `assets/icone.svg` como nome e cole o conteúdo do ícone; envie as outras imagens individualmente pelo navegador. Em seguida confirme com **Commit changes**.
4. Confira que `index.html` está na raiz do repositório, não dentro de uma pasta extra. Confira também que `assets/icone.svg` existe e que os nomes usam as mesmas letras maiúsculas e minúsculas.
5. Abra **Settings > Pages**. Em **Build and deployment**, selecione **Deploy from a branch**; em **Branch**, escolha `main` e `/ (root)` e salve em **Save**.
6. Aguarde alguns minutos e volte a **Settings > Pages** para obter o endereço. Em geral ele será `https://SEU-USUARIO.github.io/casa-pratica/`. Abra o endereço informado pelo GitHub e teste no celular e computador. O GitHub pode exigir verificação da conta. A interface pode mudar.

## Atualizar depois

No repositório, abra o arquivo, toque no lápis, faça a alteração e escolha **Commit changes**. Para adicionar ou substituir imagens, use **Add file > Upload files** na pasta `assets`. O GitHub Pages republica após o commit; aguarde alguns minutos e recarregue. Para muitos arquivos, mantenha os nomes e a estrutura originais.

## Personalização

1. No começo de `script.js`, edite `CONFIG.marca`, `titulo`, `apresentacao`, `sobre` e a lista `produtos`. Nomes, descrições, categorias e preços atuais são apenas exemplos. Preços são números em reais, por exemplo `79.90`, sem `R$` e com ponto decimal. Cada produto deve ter nome, categoria, preço, ícone, imagem e descrição. Mantenha aspas e vírgulas. Não adicione produtos ou preços reais antes de confirmá-los.
2. Para fotos próprias ou autorizadas, coloque-as em `assets/` e preencha `imagem` com caminho relativo, por exemplo `assets/foto.webp`. Use nomes simples sem espaços. Se ficar vazio, aparece o ícone. As imagens são marcadas como ilustrativas; ajuste o texto alternativo no código se usar fotos reais.
3. No `script.js`, preencha apenas contatos reais: `email`, `whatsapp` (país + DDD + número, só dígitos), `instagram` (URL completa `https://www.instagram.com/...`). Em branco, os links não aparecem. Esses links são opcionais e abrem serviços externos; não são necessários para o catálogo.
4. Em `styles.css`, altere as variáveis de cores em `:root`. Preserve contraste legível.
5. Em `index.html`, revise o `<title>`, `description`, `og:title`, `og:description`, textos fixos, respostas da Clara, avisos de demonstração e rodapé. Eles não são atualizados automaticamente pelo `CONFIG`. O site inclui metadados básicos de compartilhamento; não há imagem social configurada. Para adicionar uma, publique uma imagem autorizada e use sua URL pública absoluta em `og:image` após saber o endereço do site.
6. Substitua `assets/icone.svg` por um SVG próprio com o mesmo nome ou altere o caminho em `index.html`.
7. Teste busca, categoria, sacola, contatos, links e navegação por teclado. Confirme custos, estoque, produtos, fornecedores, frete e regras com um responsável antes de vender. Remova a indicação de demonstração somente quando as informações forem verdadeiras e as funções necessárias estiverem prontas.

## Limitações

O GitHub Pages só hospeda arquivos estáticos. Não há recebimento de pedidos, estoque, login, conta, painel, cobrança, PIX, cálculo de frete, banco de dados ou envio de formulários. A sacola é uma simulação na memória da página e se perde ao recarregar. A Clara usa textos fixos; não é IA e não envia nem salva conversas. Contatos configurados abrem o aplicativo de e-mail ou WhatsApp do visitante, que escolhe se envia a mensagem; a loja não recebe automaticamente os itens da sacola. Vendas reais precisam de processos e, se houver checkout ou dados persistentes, serviços adicionais adequados. Nunca coloque dados secretos em arquivos públicos.
