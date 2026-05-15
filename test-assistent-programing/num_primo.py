from typing import Union


# Constantes nomeadas para evitar valores mágicos e facilitar a manutenção.
# O uso de constantes também deixa explícito que 2 é um caso especial na lógica.
MENOR_PRIMO = 2
MODULO_VERIFICACAO = 2


def eh_primo(numero: Union[int, float]) -> bool:
    """
    Verifica se um número é primo com alta eficiência.
    
    Um número primo é um número natural maior que 1 que possui 
    exatamente dois divisores positivos: 1 e ele mesmo.
    
    Complexidade: O(√n) - verifica apenas até a raiz quadrada do número
    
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
        >>> eh_primo(7)
        True
        >>> eh_primo(10)
        False
        >>> eh_primo(0)
        False
    """
    # Validação de tipo protege a função contra entradas inesperadas.
    if not isinstance(numero, (int, float)):
        raise TypeError(f"Esperado int ou float, recebido {type(numero).__name__}")
    
    # Permite floats que representam inteiros exatos, mas rejeita floats fracionários.
    # Essa escolha mantém a interface flexível sem aceitar valores matematicamente inválidos.
    if isinstance(numero, float):
        if numero != int(numero):
            raise ValueError(f"O número deve ser inteiro, recebido {numero}")
        numero = int(numero)
    
    # Números negativos não fazem parte da definição de números primos.
    if numero < 0:
        raise ValueError(f"O número não pode ser negativo, recebido {numero}")
    
    # Casos base simples para evitar cálculo desnecessário em valores pequenos.
    if numero < MENOR_PRIMO:
        return False
    
    # O valor 2 é tratado separadamente porque é o único primo par.
    if numero == MENOR_PRIMO:
        return True
    
    # Elimina rapidamente todos os pares maiores que 2, reduzindo a carga da etapa seguinte.
    if numero % MODULO_VERIFICACAO == 0:
        return False
    
    # Otimização: testa apenas divisores ímpares até a raiz quadrada do número.
    # Este é o ponto chave para manter a função eficiente em valores grandes.
    limite_superior = int(numero ** 0.5) + 1
    for divisor in range(3, limite_superior, MODULO_VERIFICACAO):
        if numero % divisor == 0:
            return False
    
    return True


def executar_testes_simples() -> None:
    """Executa testes simples em vários números."""
    print("Testando a função eh_primo()")
    print("=" * 50)
    
    # Conjunto de valores para verificar os casos mais comuns de primos e não primos.
    numeros_teste = [1, 2, 3, 4, 5, 10, 11, 17, 20, 23, 29, 30, 97, 100]
    
    for numero in numeros_teste:
        resultado = eh_primo(numero)
        print(f"eh_primo({numero:3d}) = {resultado}")
    
    print("=" * 50)


def executar_testes_validados() -> None:
    """Executa testes com validação de resultado esperado."""
    print("\nTestes com Validação de Resultado:")
    print("=" * 50)
    
    # Casos de teste: cada item contém entrada, resultado esperado e descrição.
    # Isso facilita a validação automática dos comportamentos importantes.
    casos_teste = [
        (0, False, "Zero não é primo"),
        (1, False, "Um não é primo"),
        (2, True, "Dois é primo (único par primo)"),
        (7, True, "Sete é primo"),
        (15, False, "Quinze não é primo (3 × 5)"),
        (29, True, "Vinte e nove é primo"),
        (100, False, "Cem não é primo (par)"),
        (97, True, "Noventa e sete é primo"),
    ]
    
    total_testes = len(casos_teste)
    testes_passou = 0
    
    for numero, resultado_esperado, descricao in casos_teste:
        resultado_obtido = eh_primo(numero)
        teste_passou = resultado_obtido == resultado_esperado
        
        if teste_passou:
            testes_passou += 1
            status = "✓ PASSOU"
        else:
            status = "✗ FALHOU"
        
        print(f"{status}: {descricao}")
        print(f"         eh_primo({numero}) = {resultado_obtido}")
    
    print("=" * 50)
    print(f"Resultado: {testes_passou}/{total_testes} testes passaram")
    
    if testes_passou == total_testes:
        print("Status: ✓ Todos os testes passaram com sucesso!")
    else:
        print(f"Status: ✗ {total_testes - testes_passou} teste(s) falharam!")


def demonstrar_tratamento_erros() -> None:
    """Demonstra o tratamento de erros da função."""
    print("\n\nDemonstração de Tratamento de Erros:")
    print("=" * 50)
    
    casos_erro = [
        (-5, ValueError, "Número negativo"),
        (3.14, ValueError, "Float não inteiro"),
        ("texto", TypeError, "String como entrada"),
    ]
    
    for valor, tipo_erro_esperado, descricao in casos_erro:
        try:
            # Aqui validamos explicitamente que cada entrada inválida levanta o erro certo.
            resultado = eh_primo(valor)
            print(f"✗ {descricao}: Erro não foi lançado (obteve {resultado})")
        except tipo_erro_esperado as erro:
            print(f"✓ {descricao}: {tipo_erro_esperado.__name__} capturado")
            print(f"         Mensagem: {erro}")
        except Exception as erro:
            print(f"✗ {descricao}: Erro inesperado - {tipo(erro).__name__}: {erro}")


def obter_numero_do_usuario() -> int:
    """
    Solicita um número inteiro ao usuário com validação.
    
    Returns:
        int: Um número inteiro válido fornecido pelo usuário.
        
    Raises:
        ValueError: Se o usuário fornecer uma entrada inválida.
    """
    while True:
        try:
            # Remove espaços em branco para evitar falhas em entradas como ' 7 '.
            entrada = input("\nDigite um número inteiro para verificar se é primo: ").strip()
            
            if not entrada:
                # Reforça que a entrada deve ser obrigatória; não tentamos continuar com valor vazio.
                print("⚠️  Erro: Você deve fornecer um número. Tente novamente.")
                continue
            
            numero = int(entrada)
            return numero
            
        except ValueError:
            # Captura qualquer conversão inválida para inteiro e permite nova tentativa.
            print(f"⚠️  Erro: '{entrada}' não é um número inteiro válido. Tente novamente.")


def verificar_numero_usuario() -> None:
    """
    Solicita um número ao usuário e verifica se é primo,
    exibindo o resultado de forma clara e amigável.
    """
    try:
        # Separa a coleta de entrada da lógica de verificação para manter cada função focada.
        numero = obter_numero_do_usuario()
        resultado = eh_primo(numero)
        
        print("\n" + "=" * 50)
        if resultado:
            print(f"✓ {numero} É UM NÚMERO PRIMO")
        else:
            print(f"✗ {numero} NÃO É UM NÚMERO PRIMO")
        print("=" * 50)
        
    except ValueError as erro:
        # Exibe erros de valor e permite que o usuário entenda o motivo da falha.
        print(f"\n❌ Erro de valor: {erro}")
    except TypeError as erro:
        # Embora não ocorra normalmente a partir da entrada do usuário, essa captura é útil em testes.
        print(f"\n❌ Erro de tipo: {erro}")


if __name__ == "__main__":
    """Ponto de entrada principal do programa."""
    print("=" * 50)
    print("VERIFICADOR DE NÚMEROS PRIMOS")
    print("=" * 50)
    
    verificar_numero_usuario()
    
    print("\n" + "=" * 50)
    print("Execução finalizada!")
    print("=" * 50)
