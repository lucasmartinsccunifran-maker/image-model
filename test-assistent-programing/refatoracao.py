def calculate_statistics(numbers):
    """
    Calcula estatísticas básicas de uma lista de números.
    
    Args:
        numbers (list): Lista de números para análise.
    
    Returns:
        tuple: (total, média, máximo, mínimo) da lista.
    """
    total = sum(numbers)
    average = total / len(numbers)
    maximum = max(numbers)
    minimum = min(numbers)
    
    return total, average, maximum, minimum


def main():
    """Função principal para executar o programa."""
    numbers = [23, 7, 45, 2, 67, 12, 89, 34, 56, 11]
    
    total, average, maximum, minimum = calculate_statistics(numbers)
    
    print(f"Total: {total}")
    print(f"Média: {average:.2f}")
    print(f"Maior: {maximum}")
    print(f"Menor: {minimum}")


if __name__ == "__main__":
    main()