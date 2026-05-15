# Projeto: Verificador de Números Primos e Refatoração de Código

## Descrição

Este projeto contém duas partes principais:

1. Um programa Python que verifica se um número é primo com validações robustas e relatórios claros.
2. Um exemplo de refatoração de código que mostra como melhorar legibilidade, eficiência e organização em Python.

O projeto está documentado com explicações técnicas sobre o cálculo de números primos e o processo de refatoração.

## Estrutura do Projeto

- `num_primo.py` - Código principal que implementa a verificação de números primos e uma interface interativa para o usuário.
- `refatoracao.py` - Exemplo de código refatorado que calcula estatísticas básicas de uma lista de números.
- `explicação_num_primo.md` - Documentação técnica do verificador de números primos e das boas práticas aplicadas.
- `explicacao__refatoracao.md` - Análise e explicação da refatoração de código, comparando versão original e versão refatorada.

## Funcionalidades Principais

### `num_primo.py`

- Verifica se um número é primo usando uma estratégia eficiente de checagem até a raiz quadrada do número.
- Aceita entradas inteiras ou floats representando inteiros (por exemplo, `7.0`).
- Valida o tipo de dado e trata casos inválidos com mensagens claras.
- Fornece exemplos de testes simples, testes validados e demonstração de tratamento de erros.
- Interface de linha de comando amigável para o usuário.

### `refatoracao.py`

- Exemplo simples de refatoração de código Python.
- Calcula total, média, maior e menor valor de uma lista de números.
- Demonstra o uso de nomes significativos, funções built-in e estrutura `if __name__ == "__main__"`.

## Como Executar

### Requisitos

- Python 3.7 ou superior

### Usar o verificador de números primos

1. Abra um terminal.
2. Navegue até a pasta do projeto:

```bash
cd c:\Users\LUCASMARTINSVIEIRALI\Desktop\imagemodel2\test-assistent-programing2
```

3. Execute o script:

```bash
python num_primo.py
```

4. Siga as instruções para informar um número inteiro.

### Rodar o exemplo de refatoração

```bash
python refatoracao.py
```

## O que o projeto demonstra

### Boas práticas em `num_primo.py`

- Uso de anotações de tipo (`type hints`).
- Mensagens de erro informativas (`TypeError`, `ValueError`).
- Validação de entrada e tratamento interativo de erros.
- Estrutura modular com funções separadas para responsabilidades específicas.
- Docstrings completas explicando comportamento, argumentos, retornos e exceções.

### Boas práticas em `refatoracao.py`

- Nomenclatura clara e descritiva de funções e variáveis.
- Uso de funções built-in como `sum()`, `max()` e `min()`.
- Estrutura padrão de execução com `main()`.
- Resultados formatados para melhor legibilidade.

## Exemplos de Uso

### Verificar número primo

```text
Digite um número inteiro para verificar se é primo: 17
==================================================
✓ 17 É UM NÚMERO PRIMO
==================================================
```

### Entrada inválida

```text
Digite um número inteiro para verificar se é primo: 3.14
⚠️  Erro: '3.14' não é um número inteiro válido. Tente novamente.
```

## Sugestões de Melhoria

- Adicionar testes automatizados com `unittest` ou `pytest`.
- Implementar suporte para processar vários números de uma só vez.
- Criar uma versão que leia números de um arquivo.
- Adicionar métricas de desempenho para números muito grandes.

## Licença

Este projeto é um exemplo didático e pode ser adaptado livremente para estudo e aprendizado.
