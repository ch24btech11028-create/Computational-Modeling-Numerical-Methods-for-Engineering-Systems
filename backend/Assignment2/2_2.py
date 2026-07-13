import numpy as np
from math import comb
from decimal import Decimal, getcontext
from fractions import Fraction


def fast_shifted_legendre_coefficients(N: int):
    """
    Compute coefficients of the shifted Legendre polynomial P*_N(x)
    defined on [0,1].
    Returns a list of Decimal coefficients [c0, c1, ..., cN].
    """
    getcontext().prec = 50
    coeffs = [Decimal(0)] * (N + 1)

    for k in range(N + 1):
        sign = (-1) ** (N + k)
        term1 = Decimal(comb(N + k, 2 * k))
        term2 = Decimal(comb(2 * k, k))
        coeffs[k] = Decimal(sign) * term1 * term2

    return coeffs


def companion_matrix_shifted_legendre(N: int):
    """
    Returns the companion matrix for the shifted Legendre polynomial P*_N(x).
    Coefficients are assumed to be in ascending order: [c0, c1, ..., cN].
    """
    coeffs = fast_shifted_legendre_coefficients(N)
    coeffs = [float(c) for c in coeffs]

    # Normalize to make polynomial monic
    leading_coeff = coeffs[-1]
    coeffs = [Fraction(c / leading_coeff) for c in coeffs]

    # Drop the leading coefficient (x^N term)
    a = coeffs[:-1]
    n = len(a)

    # Build companion matrix
    C = np.zeros((n, n))
    for i in range(1, n):
        C[i, i - 1] = 1.0

    # Use coefficients in ascending order (do NOT reverse)
    C[:, -1] = -np.array(a)

    return C


def summarise_companion_matrix(order: int) -> dict:
    if order <= 0:
        raise ValueError("Order must be a positive integer.")

    matrix = companion_matrix_shifted_legendre(order)
    formatted = [[float(f"{value:.12f}") for value in row] for row in matrix]

    return {
        "order": order,
        "dimension": [matrix.shape[0], matrix.shape[1]],
        "matrix": formatted,
    }


if __name__ == "__main__":
    try:
        N = int(input("Enter order N for the shifted Legendre companion matrix: "))
        summary = summarise_companion_matrix(N)
        print(summary)
    except Exception as exc:
        print(f"Error: {exc}")
