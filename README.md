# Raia · Centro de desempenho

O Raia é um protótipo acadêmico do grupo **Master of Codes**, da Universidade de Vassouras, para acompanhar atletas de futebol de base. A comissão pode abrir a ficha de um jogador e relacionar o que aconteceu no treino com suas avaliações físicas, seu plano alimentar e seu acompanhamento psicológico.

![Campo de futebol visto de cima](assets/banner-pitch.jpg)

## Por onde começar

[Abra o Raia online](https://samirgedeon.github.io/raia-centro-de-desempenho/) ou abra o `index.html` no navegador. O primeiro acesso carrega um elenco fictício. Escolha um perfil no canto superior da tela para experimentar as ferramentas de cada profissional.

| Perfil | O que dá para fazer |
| --- | --- |
| Preparador físico | Registrar treinos individuais ou coletivos, comparar jogadores, acompanhar a carga e revisar alertas com base no histórico. |
| Nutricionista | Registrar dobras e circunferências, calcular composição corporal, organizar refeições e acompanhar macros, energia e hidratação. |
| Psicólogo | Registrar consultas e retornos, acompanhar humor, ansiedade, confiança e motivação e consultar o histórico por tipo de atendimento. |

**Demonstração rápida** — Em Nutricionista, abra Antropometria e registre uma avaliação fictícia. Para experimentar a área de Psicologia, escolha Psicólogo, use o PIN de demonstração `2468` e registre uma consulta fictícia. Os atletas começam com fichas vazias.

## Recursos do elenco

- Cadastro com foto, posição, categoria, camisa e objetivo individual.
- Evolução por período, comparação entre dois atletas e agenda de atividades.
- Relatório individual pela opção de impressão do navegador, com saída em PDF.
- Exportação e restauração de backup em JSON, incluindo fotos e registros.

## Como funciona

O projeto usa HTML, CSS e JavaScript e pode ser servido como site estático. Os dados ficam no `localStorage` do navegador. Cada visitante começa com seu próprio elenco de demonstração. Para levar alterações a outro dispositivo, use a área **Backup**.

O PIN apenas simula a troca de perfil. Use dados fictícios, inclusive nas notas e nos backups. Uma implantação com atletas reais exigiria autenticação individual, autorização no servidor e armazenamento adequado para informações de saúde.

## Organização do código

| Arquivo | Responsabilidade |
| --- | --- |
| `app.js` e `forms.js` | Navegação, painel, cadastro com foto e sessões. |
| `data.js` | Elenco de exemplo, persistência e leitura dos indicadores. |
| `metrics.js` | Fórmulas de antropometria, energia, carga, hidratação e bem-estar. |
| `specialties.js` e `psychology.js` | Fluxos por profissional, consultas, relatórios e backup. |
| `style.css` e `assets/` | Layout responsivo, impressão e imagens do protótipo. |

## Créditos

Projeto de extensão do grupo Master of Codes. Esta versão utiliza as funções de cálculo do projeto do grupo e amplia os fluxos de acompanhamento. [Repositório de referência](https://github.com/ArthurMonsores001/Sistema_Atleta)

