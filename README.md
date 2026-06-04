# AgroSmartApp

O AgroSmartApp e uma aplicacao Expo/React Native para monitoramento simples de uma fazenda. A aplicacao mostra a situacao atual da propriedade, calcula se temperatura e umidade estão dentro dos limites esperados e permite acessar uma tela de visão geral para ativar ou programar sprinklers.

## Segurança no Login

A tela de login possui dois cuidados principais com os dados digitados pelo usuario:

### Hash da senha

Ao tentar fazer login, a senha digitada pelo usuario passa por um processo de hash usando `expo-crypto` com SHA-256. A senha salva no sistema tambem e transformada em hash, e a autenticação acontece comparando os dois hashes.

Esse fluxo evita comparar diretamente a senha em texto puro durante a validação do login.

### Sanitização de inputs

Os campos de texto passam pela função `sanitizeInput`, definida em `Auth.tsx`. Essa função remove caracteres potencialmente perigosos, como:

```ts
< > { } " '
```

Ela e usada para reduzir o risco de entrada maliciosa nos campos da aplicação, especialmente nos fluxos de login e programação de sprinklers.

## Paginas da Aplicação

### Login

A pagina de login permite que o usuario entre no sistema usando nome de usuario e senha. Ela possui:

- Card branco centralizado.
- Logo da aplicacao.
- Campos de usuario e senha.
- Sanitizacao dos textos digitados.
- Hash da senha antes da verificacao.
- Navegacao para a Home quando as credenciais estao corretas.

### Home

A Home apresenta o estado geral da fazenda em um card com fundo claro sobre um fundo verde escuro. Ela exibe:

- Nome da fazenda.
- Temperatura atual.
- Status da temperatura.
- Umidade atual.
- Status da umidade.
- Indicador de operacao normal ou irregular.
- Botao para acessar a ativacao dos sprinklers.

As regras usadas para o status sao:

- Temperatura OK entre `15 graus` e `35 graus`.
- Temperatura fora desse intervalo fica como `Alta` ou `Baixa`.
- Umidade OK entre `30%` e `80%`.
- Umidade fora desse intervalo fica como `Alta` ou `Baixa`.

Se qualquer medida estiver irregular, a operação geral passa a ser exibida como irregular.

### Map

A pagina Map mostra uma visão geral visual da fazenda usando a imagem `assets/Fazenda.png`. Ela possui:

- Botao de voltar para a Home.
- Imagem da fazenda.
- Marcador vermelho sobre a imagem quando existe alguma irregularidade.
- Botao para ativar sprinklers.
- Mensagem de confirmação quando os sprinklers sao ativados.
- Alerta de confirmação quando a umidade esta alta.
- Area para programar sprinklers.

Na programação, o usuario pode informar:

- Quantas vezes por dia os sprinklers devem ser ativados.
- Quais horarios devem ser usados.
- Confirmar a programação.
- Cancelar a programação depois que ela estiver ativa.

## Dados da Fazenda

As informações principais da fazenda ficam em `SaveInformation.tsx`, no objeto `situacaoFazenda`. Atualmente ele armazena:

```ts
temperatura
umidade
```

Esses valores sao usados pela Home e pela Map para calcular os status e decidir se a operacao esta normal ou irregular.

## Tecnologias

- Expo SDK 56
- React Native
- TypeScript
- AsyncStorage
- Expo Crypto
- React Navigation

## Participantes

- Lucas Sobral Roxo RM98188 
- Maitê Savicius Menezes RM98435 
- Murilo Henrique Obinata RM99855 
- Pedro Henrique Oliveira Ananias RM550689 
- Vitor da Silva Sant ana RM99586
