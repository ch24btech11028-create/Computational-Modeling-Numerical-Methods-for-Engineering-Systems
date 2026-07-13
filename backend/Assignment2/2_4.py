import math
from fractions import Fraction

import numpy as np
from scipy.linalg import LinAlgError, lu_factor, lu_solve


def get_fast_monic_shifted_legendre_coeffs(N: int):
    """
    Analytically calculates the coefficients of the MONIC shifted Legendre polynomial P*_N(x).
    Returns ascending-order coefficients: [b0, b1, ..., b_{N-1}]
    so that P*_N(x) = x^N + b_{N-1}x^{N-1} + ... + b0
    """
    coeff_dict = {}
    for k in range(N, -1, -1):
        sign = (-1) ** (N + k)
        if k == 0:
            coeff_dict[0] = (-1) ** N
        else:
            term1 = math.comb(N + k, 2 * k)
            term2 = math.comb(2 * k, k)
            coeff_dict[k] = sign * term1 * term2

    leading = coeff_dict[N]
    ascending_coeffs = []
    for k in range(N):
        coeff_fraction = Fraction(coeff_dict[k], leading)
        ascending_coeffs.append(coeff_fraction)
    return ascending_coeffs


def companion_matrix_from_monic_coeffs(coeffs_asc):
    """
    Build the companion matrix for a monic polynomial with coefficients in ascending order.
    coeffs_asc = [b0, b1, ..., b_{n-1}] representing x^n + b_{n-1}x^{n-1} + ... + b0.
    """
    n = len(coeffs_asc)
    C = np.zeros((n, n), dtype=float)
    for i in range(1, n):
        C[i, i - 1] = 1.0
    for i in range(n):
        C[i, n - 1] = -float(coeffs_asc[i])
    return C


def solve_via_lu_scipy(C):
    """
    Solve C x = b where b = [1,2,...,n]^T using LU factorization (LAPACK).
    Returns x, residual_norm, cond_number
    """
    n = C.shape[0]
    if C.shape[0] != C.shape[1]:
        raise ValueError("Matrix C must be square")
    b = np.arange(1, n + 1, dtype=float)

    try:
        lu, piv = lu_factor(C)
        x = lu_solve((lu, piv), b)
    except LinAlgError as exc:
        raise RuntimeError("LU factorization failed: " + str(exc)) from exc

    residual = C.dot(x) - b
    res_norm = np.linalg.norm(residual)
    cond_est = np.linalg.cond(C)

    return x, res_norm, cond_est


def summarise_lu_solution(order: int) -> dict:
    if order <= 0:
        raise ValueError("Order must be a positive integer.")

    coeffs = get_fast_monic_shifted_legendre_coeffs(order)
    companion = companion_matrix_from_monic_coeffs(coeffs)
    solution, residual_norm, cond_number = solve_via_lu_scipy(companion)

    matrix_formatted = [[float(f"{value:.12f}") for value in row] for row in companion]

    return {
        "order": order,
        "dimension": [companion.shape[0], companion.shape[1]],
        "matrix": matrix_formatted,
        "rhs": list(range(1, companion.shape[0] + 1)),
        "solution": [float(f"{value:.12f}") for value in solution],
        "residualNorm": float(f"{residual_norm:.12e}"),
        "conditionNumber": float(f"{cond_number:.12e}"),
    }


if __name__ == "__main__":
    try:
        N = int(input("Enter order N for the shifted Legendre polynomial: "))
        summary = summarise_lu_solution(N)
        print(summary)
    except Exception as exc:
        print(f"Error: {exc}")