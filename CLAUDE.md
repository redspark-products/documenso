@AGENTS.md

# Fork da Holmes

Este repositório é um fork do [Documenso](https://github.com/documenso/documenso), projeto open source licenciado sob a **AGPL-3.0** (ver [LICENSE](LICENSE)). O remote `upstream` aponta para o projeto original e o `origin` para o nosso fork.

## O código precisa continuar aberto

A AGPL-3.0 exige que o código-fonte de qualquer versão modificada fique disponível para quem usa o sistema, inclusive pela rede. Como oferecemos o Documenso como serviço, tudo o que muda aqui também precisa ser público.

- O repositório é público. Trate todo commit, branch, PR, issue e log de CI como algo que qualquer pessoa pode ler.
- Não tire nem altere o `LICENSE`, os avisos de copyright ou os créditos ao Documenso.
- Código novo entra sob a mesma licença. Não traga código ou dependências com licença incompatível com a AGPL-3.0.
- Nada de lógica proprietária escondida fora do repositório (submódulos privados, pacotes privados, código baixado no build) que mude o comportamento da aplicação.
- A imagem Docker aponta para este repositório no label `org.opencontainers.image.source`. Mantenha esse label.

## Nunca exponha dados sensíveis

Como tudo aqui é público, nenhum dado sensível de infraestrutura ou credencial pode entrar no repositório, nem no histórico do git.

Não commite, não escreva em código, comentário, doc, mensagem de commit ou descrição de PR:

- Account IDs da AWS, ARNs (roles, state machines, secrets, buckets), URLs de registries ECR, IDs de VPC, subnet e security group, hostnames internos.
- Access keys, secret keys, session tokens, tokens de API, chaves de telemetria, senhas, connection strings, certificados e chaves privadas.
- Arquivos `.env`, `credentials`, `*.pem`, `*.key` ou dumps de banco.
- Nomes de profiles da AWS de pessoas do time.

Como fazer em vez disso:

- No código e nos scripts, leia esses valores de variáveis de ambiente e falhe com uma mensagem clara quando faltarem. Não use valor real como padrão.
- No CircleCI, guarde os valores em variáveis de ambiente do projeto ou em contexts. Na AWS, entre por OIDC, nunca com chave estática.
- Não imprima esses valores nos logs do CI (`echo`, `set -x`, mensagens de sucesso com a URL do registry). Os logs de um projeto público podem ser públicos.
- Em docs e exemplos, use placeholders como `<aws-account-id>` e `<role-arn>`.
- Se um segredo for commitado por engano, apagar o arquivo não resolve: ele continua no histórico e no GitHub. Revogue ou rotacione a credencial antes de qualquer outra coisa e avise o time.
