# Elo X — Xguiler

Widget transparente para StreamElements/OBS. Apenas símbolo e barra, centralizados.

## Comandos
- `!elo +20`
- `!elo -20`

Somente o usuário `xguiler` pode alterar os pontos. Começa em Prata I, 0/100. Cada 100 pontos sobe uma divisão. Sem persistência: ao recarregar o overlay volta ao início.

## Instalação
Crie um Custom Widget no StreamElements e cole os conteúdos de `widget.html`, `widget.css` e `widget.js` nas abas correspondentes. O fundo permanece transparente.

**Imagens:** os PNGs estão incluídos no ZIP do projeto. O conector GitHub disponível nesta sessão permite publicar arquivos de texto, mas não transferir os PNGs binários diretamente; por isso, a pasta `imagens/` do repositório ainda precisa receber os PNGs do ZIP para que o caminho de hospedagem configurado em `widget.js` funcione.
