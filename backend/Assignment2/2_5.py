import math
import numpy as np

# Use long double if available for extra stability on large N
float_type = getattr(np, "longdouble", float)

def legendre_P_and_Pprime(n: int, x):
    """
    Evaluate P_n(x) and P_n'(x) for standard Legendre polynomial on [-1,1]
    using stable three-term recurrence. Returns (P_n, P_n_prime).
    Uses dtype float_type for higher precision when available.
    """
    x = float_type(x)
    if n == 0:
        return float_type(1.0), float_type(0.0)
    if n == 1:
        return x, float_type(1.0)

    P_nm1 = float_type(1.0)   # P_0
    P_n = float_type(x)       # P_1

    # recurrence to compute P_n, also keep P_{n-1} for derivative formula
    for k in range(1, n):
        # recurrence: (k+1) P_{k+1} = (2k+1) x P_k - k P_{k-1}
        P_np1 = ((2*k + 1) * x * P_n - k * P_nm1) / (k + 1)
        P_nm1, P_n = P_n, P_np1

    # derivative using stable relation:
    # P_n'(x) = n/(x^2 - 1) * (x P_n(x) - P_{n-1}(x))
    # be careful when x is near ±1 (but our initial guesses avoid exact ±1)
    denom = x*x - 1.0
    if abs(denom) < 1e-20:
        # fallback finite-difference-like safe derivative estimate
        h = 1e-8
        P_plus, _ = legendre_P_and_Pprime(n, float(x + h))
        P_minus, _ = legendre_P_and_Pprime(n, float(x - h))
        Pn_prime = (P_plus - P_minus) / (2*h)
    else:
        Pn_prime = (n * (x * P_n - P_nm1)) / denom

    return P_n, Pn_prime


def newton_for_legendre_root(n: int, x0: float, tol=1e-14, max_iter=60):
    """
    Newton-Raphson for root of P_n(x) (standard legendre) starting from x0.
    Returns root in [-1,1].
    """
    x = float_type(x0)
    for _ in range(max_iter):
        Pn, Pn_prime = legendre_P_and_Pprime(n, x)
        if Pn_prime == 0:
            break
        dx = Pn / Pn_prime
        x_new = x - dx
        # keep x_new inside [-1,1]
        if x_new > 1.0:
            x_new = 1.0
        elif x_new < -1.0:
            x_new = -1.0
        if abs(x_new - x) < tol:
            return float(x_new)
        x = x_new
    return float(x)


def standard_legendre_initial_guess(n: int, k: int):
    """
    Cosine-based initial guess for k-th largest root (k=1 -> largest positive root).
    k in 1..n.
    Returns x0 in (-1,1).
    """
    # formula: x_k ≈ cos( (4k-1)/(4n+2) * pi )
    theta = math.pi * (4*k - 1) / (4*n + 2)
    return math.cos(theta)


def shifted_min_max_roots(N: int):
    """
    Compute smallest and largest roots of the shifted Legendre P*_N(x) on [0,1].
    Returns (min_root_shifted, max_root_shifted).
    """
    # For standard Legendre on [-1,1]:
    # largest positive root ~ k=1, smallest negative root ~ k=n
    # compute standard roots then map: x_shifted = (x_standard + 1)/2

    # Largest standard root (closest to +1): k = 1
    x0_max = standard_legendre_initial_guess(N, 1)
    root_max_std = newton_for_legendre_root(N, x0_max)

    # Smallest standard root (closest to -1): k = N
    x0_min = standard_legendre_initial_guess(N, N)
    root_min_std = newton_for_legendre_root(N, x0_min)

    # Map to [0,1]
    root_min_shifted = 0.5 * (root_min_std + 1.0)
    root_max_shifted = 0.5 * (root_max_std + 1.0)

    # clip (safety)
    root_min_shifted = max(0.0, min(1.0, root_min_shifted))
    root_max_shifted = max(0.0, min(1.0, root_max_shifted))

    return root_min_shifted, root_max_shifted


# -----------------------------------------------------------
# Summary wrapper function for API
# -----------------------------------------------------------

def summarise_newton_raphson_roots(N: int) -> dict:
    """
    Compute smallest and largest roots of shifted Legendre polynomial P*_N(x)
    using Newton-Raphson method.
    Returns a dictionary with formatted results.
    """
    if N <= 0:
        raise ValueError("Order N must be a positive integer.")
    
    min_root, max_root = shifted_min_max_roots(N)
    
    # Format roots with appropriate precision
    def format_root(value: float) -> str:
        """Format root to avoid scientific notation when possible."""
        if abs(value) < 1e-10:
            return "0.0"
        # Try fixed-point first with high precision
        formatted = f"{value:.15f}".rstrip("0").rstrip(".")
        # If the number is very small or has many leading zeros, use scientific notation
        if abs(value) < 1e-4 or (abs(value) < 1 and "." in formatted and len(formatted.split(".")[1]) > 12):
            return f"{value:.10e}"
        return formatted
    
    return {
        "order": N,
        "message": f"Computed smallest and largest roots for shifted Legendre polynomial of order {N}.",
        "roots": {
            "min": {
                "value": min_root,
                "formatted": format_root(min_root),
                "label": "Smallest Root",
            },
            "max": {
                "value": max_root,
                "formatted": format_root(max_root),
                "label": "Largest Root",
            },
        },
        "range": {
            "min": 0.0,
            "max": 1.0,
            "description": "Roots are computed on the interval [0, 1]",
        },
    }


# -----------------------------------------------------------
# Run interactively
# -----------------------------------------------------------

if __name__ == "__main__":
    import json
    N = int(input("Enter N (order of shifted Legendre polynomial): "))
    summary = summarise_newton_raphson_roots(N)
    print(json.dumps(summary, indent=2))

