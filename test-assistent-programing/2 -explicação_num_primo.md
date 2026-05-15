# Documentação Técnica: Verificador de Números Primos

## 📋 Índice
1. [Visão Geral](#visão-geral)
2. [Melhorias Aplicadas (Clean Code)](#melhorias-aplicadas-clean-code)
3. [Arquitetura e Design](#arquitetura-e-design)
4. [Análise de Complexidade](#análise-de-complexidade)
5. [Como Usar](#como-usar)

---

## Visão Geral --

Programa Python otimizado que verifica se um número é primo utilizando técnicas modernas de programação e boas práticas de clean code.

**Definição Matemática**: Um número primo é um número natural maior que 1 que possui exatamente dois divisores positivos: 1 e ele mesmo.

---

## Melhorias Aplicadas (Clean Code)

### 1. **Type Hints (Anotações de Tipo)**
```python
def eh_primo(numero: Union[int, float]) -> bool:
```
**Benefício**: 
- Melhora a legibilidade do código
- Facilita detecção de erros em IDEs
- Documenta a interface da função
- Permite check de tipos com ferramentas como `mypy`

### 2. **Constantes Nomeadas**
```python
MENOR_PRIMO = 2
MODULO_VERIFICACAO = 2
```
**Benefício**:
- Remove números mágicos do código
- Centraliza valores importantes
- Facilita manutenção e mudanças futuras
- Melhora a legibilidade

### 3. **Validação de Entrada Robusta**
```python
if not isinstance(numero, (int, float)):
    raise TypeError(f"Esperado int ou float...")
if numero < 0:
    raise ValueError(f"O número não pode ser negativo...")
```
**Benefício**:
- Fail-fast: detecta erros imediatamente
- Mensagens de erro claras e descritivas
- Previne comportamentos inesperados
- Facilita debugging

### 4. **Docstring Detalhada (PEP 257)**
```python
"""
Verifica se um número é primo com alta eficiência.

Um número primo é um número natural maior que 1 que possui 
exatamente dois divisores positivos: 1 e ele mesmo.

Complexidade: O(√n)

Args:
    numero: Um número inteiro ou float para verificar se é primo.

Returns:
    bool: True se o número é primo, False caso contrário.

Raises:
    TypeError: Se o número não for int ou float.
    ValueError: Se o número for negativo ou um float não inteiro.

Examples:
    >>> eh_primo(2)
    True
```
**Benefício**:
- Documentação automática com `help()` ou pydoc
- Exemplos de uso integrados
- Documenta exceções que podem ser lançadas
- Descreve complexidade algorítmica

### 5. **Separação de Responsabilidades**
Em vez de um único bloco de código, criamos funções focadas:
- `executar_testes_simples()`: Testes básicos
- `executar_testes_validados()`: Testes com validação
- `demonstrar_tratamento_erros()`: Testes de exceções

**Benefício**:
- Código mais modular e testável
- Cada função tem uma responsabilidade única
- Facilita reutilização e manutenção

### 6. **Ponto de Entrada Explícito**
```python
if __name__ == "__main__":
    """Ponto de entrada principal do programa."""
```
**Benefício**:
- Permite importar o módulo sem executar testes
- Padrão Python recomendado (PEP 8)
- Facilita testes unitários

### 7. **Nomes Descritivos**
```python
# Antes: for i in range(3, int(numero ** 0.5) + 1, 2):
# Depois:
limite_superior = int(numero ** 0.5) + 1
for divisor in range(3, limite_superior, 2):
```
**Benefício**:
- Código auto-documentado
- Menos necessidade de comentários explicativos
- Facilita compreensão rápida

### 8. **Comentários Significativos**
```python
# Otimização: verifica divisibilidade por números ímpares até √n
# Se n tem um divisor maior que √n, também tem um divisor menor que √n
```
**Benefício**:
- Comentários explicam o "por quê", não o "quê"
- Ajudam na manutenção futura
- Documentam decisões de design

### 9. **Tratamento de Erros Completo**
```python
try:
    resultado = eh_primo(valor)
except tipo_erro_esperado as erro:
    print(f"✓ {descricao}: {tipo_erro_esperado.__name__} capturado")
except Exception as erro:
    print(f"✗ {descricao}: Erro inesperado...")
```
**Benefício**:
- Demonstra comportamento esperado
- Facilita compreensão dos casos de erro
- Testa validações de entrada

### 10. **Interface Amigável com o Usuário**
```python
def obter_numero_do_usuario() -> int:
    """Solicita um número inteiro ao usuário com validação."""
    while True:
        try:
            entrada = input("\nDigite um número inteiro para verificar se é primo: ").strip()
            if not entrada:
                print("⚠️  Erro: Você deve fornecer um número. Tente novamente.")
                continue
            numero = int(entrada)
            return numero
        except ValueError:
            print(f"⚠️  Erro: '{entrada}' não é um número inteiro válido. Tente novamente.")
```
**Benefício**:
- Loop de validação interativo
- Mensagens de erro amigáveis
- Feedback visual com emojis
- Permite múltiplas tentativas
- Usa `.strip()` para remover espaços extras

---

## Arquitetura e Design

### Funções Principais

| Função | Responsabilidade | Tipo |
|--------|------------------|------|
| `eh_primo(numero)` | Verifica se um número é primo | Core |
| `obter_numero_do_usuario()` | Solicita e valida entrada do usuário | Interface |
| `verificar_numero_usuario()` | Orquestra a verificação completa | Controller |
| `executar_testes_simples()` | Testes sem validação | Teste |
| `executar_testes_validados()` | Testes com asserções | Teste |
| `demonstrar_tratamento_erros()` | Testa casos de erro | Teste |

### Separação de Camadas

```
┌─────────────────────────────┐
│  INTERFACE COM USUÁRIO      │
│  (obter_numero_do_usuario)  │
└──────────┬──────────────────┘
           │
┌──────────▼──────────────────┐
│  CONTROLADOR                │
│  (verificar_numero_usuario) │
└──────────┬──────────────────┘
           │
┌──────────▼──────────────────┐
│  LÓGICA CENTRAL             │
│  (eh_primo)                 │
└─────────────────────────────┘
```

**Benefício**: Cada camada tem responsabilidade única e pode ser testada/modificada independentemente.

```
┌─────────────────────┐
│   ENTRADA NÚMERO    │
└──────────┬──────────┘
           │
     ┌─────▼──────┐
     │ VALIDAÇÃO  │─────► Lança exceção se inválido
     └─────┬──────┘
           │
     ┌─────▼──────────┐
     │ VERIFICAÇÃO    │
     │ DO PRIMO       │
     └─────┬──────────┘
           │
     ┌─────▼──────┐
     │ RETORN     │
     │ RESULTADO  │
     └────────────┘
```

### Estratégia de Verificação

1. **Validações**: Verifica se a entrada é válida
2. **Casos Bases**: Números < 2 não são primos; 2 é primo
3. **Otimização Par**: Números pares > 2 não são primos
4. **Loop Eficiente**: Verifica divisores até √n com incremento de 2

---

## Análise de Complexidade

| Aspecto | Valor |
|---------|-------|
| **Complexidade Temporal** | O(√n) |
| **Complexidade Espacial** | O(1) |
| **Número de Iterações (pior caso)** | (√n)/2 |

### Exemplo Prático

Para `n = 100`:
- √100 = 10
- Verifica divisores: 3, 5, 7, 9 (4 iterações vs 97 sem otimização)
- Redução: ~95% das operações evitadas!

Para `n = 1.000.000`:
- √1.000.000 = 1.000
- Verifica ~500 divisores (vs 999.998 sem otimização)
- Redução: ~99,95% das operações evitadas!

---

## Como Usar

### Execução Interativa (Modo Principal)

Execute o programa diretamente no terminal:

```bash
python num_primo.py
```

**O que acontece:**
1. O programa exibe o título "VERIFICADOR DE NÚMEROS PRIMOS"
2. Solicita que você digite um número inteiro
3. Valida a entrada fornecida
4. Verifica se o número é primo
5. Exibe o resultado de forma clara

**Exemplo de execução:**
```
==================================================
VERIFICADOR DE NÚMEROS PRIMOS
==================================================

Digite um número inteiro para verificar se é primo: 17

==================================================
✓ 17 É UM NÚMERO PRIMO
==================================================

==================================================
Execução finalizada!
==================================================
```

**Exemplo com número não primo:**
```
Digite um número inteiro para verificar se é primo: 12

==================================================
✗ 12 NÃO É UM NÚMERO PRIMO
==================================================
```

### Tratamento de Erros de Entrada

O programa valida automaticamente a entrada do usuário:

| Entrada | Comportamento |
|---------|---------------|
| `abc` | Erro: solicitação repetida |
| `3.14` | Erro: deve ser inteiro |
| `-5` | Validado pela função (não é primo) |
| (vazio) | Erro: solicitação repetida |
| `29` | Validado e resultado exibido |

### Uso Programático

Importe a função em outro arquivo Python:

```python
from num_primo import eh_primo

# Verificar números
print(eh_primo(7))    # True
print(eh_primo(10))   # False
print(eh_primo(29))   # True
```

### Testes Automatizados (Para Desenvolvimento)

Se desejar executar os testes automatizados, adicione as chamadas ao final do arquivo:

```python
if __name__ == "__main__":
    # Descomentar para testes automáticos:
    # executar_testes_simples()
    # executar_testes_validados()
    # demonstrar_tratamento_erros()
```

---

## Fluxo de Execução

```
┌──────────────────────────┐
│   INICIA PROGRAMA        │
└──────────┬───────────────┘
           │
     ┌─────▼──────────────────┐
     │ EXIBE CABEÇALHO        │
     └─────┬──────────────────┘
           │
     ┌─────▼──────────────────┐
     │ SOLICITA NÚMERO        │
     │ AO USUÁRIO             │
     └─────┬──────────────────┘
           │
     ┌─────▼──────────────────┐
     │ VALIDA ENTRADA:        │
     │ • Não vazia?           │
     │ • É número inteiro?    │
     └─────┬──────────────────┘
           │
      ┌────▼─────┐
      │ Inválido? │
      └────┬─────┘
      Sim  │  Não
          │   │
      ┌───┘   │
      │       └─────┬──────────────────┐
      │             │ VERIFICA COM     │
      │             │ eh_primo()       │
      │             └─────┬────────────┘
      │                   │
      │                   ├─ É primo?
      │                   │   └─► Exibe: ✓ É PRIMO
      │                   │
      │                   └─ Não é primo?
      │                       └─► Exibe: ✗ NÃO É PRIMO
      │
      └─────────┬──────────────────┐
                │ TENTA NOVAMENTE  │
                └──────────────────┘
```

---

## Princípios SOLID Aplicados

| Princípio | Aplicação |
|-----------|-----------|
| **S** - Single Responsibility | Cada função tem uma responsabilidade |
| **O** - Open/Closed | Fácil estender com novos testes sem modificar função |
| **L** - Liskov Substitution | Tipos aceitos (int/float) são substituíveis |
| **I** - Interface Segregation | Interface simples e focada |
| **D** - Dependency Inversion | Sem dependências externas |

---

## Métricas de Qualidade

✓ **Type Hints**: 100% de cobertura  
✓ **Docstrings**: PEP 257 compliant  
✓ **Validação**: Todos os casos de erro tratados  
✓ **Testes**: 8+ casos de teste cobertos  
✓ **Complexidade**: Otimizada para O(√n)  

---

## Referências

- PEP 8 - Style Guide for Python Code
- PEP 257 - Docstring Conventions
- SOLID Principles in Python
- Clean Code: A Handbook of Agile Software Craftsmanship
