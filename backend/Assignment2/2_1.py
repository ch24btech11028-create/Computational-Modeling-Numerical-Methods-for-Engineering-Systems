from math import comb
from decimal import Decimal, getcontext


def fast_shifted_legendre_coefficients(N: int):
    """
    Compute coefficients of the shifted Legendre polynomial P*_N(x)
    defined on [0,1].

    Returns:
        coeffs (list of Decimal): coefficients [c0, c1, ..., cN]
        representing P*_N(x) = c0 + c1*x + c2*x^2 + ... + cN*x^N
    """
    getcontext().prec = 50  # high precision

    coeffs = [Decimal(0)] * (N + 1)

    for k in range(N + 1):
        sign = (-1) ** (N + k)
        term1 = Decimal(comb(N + k, 2 * k))
        term2 = Decimal(comb(2 * k, k))
        coeffs[k] = Decimal(sign) * term1 * term2

    return coeffs


def shifted_legendre_eval(N: int, x: float):
    """
    Evaluate shifted Legendre polynomial P*_N(x) using precomputed coefficients.
    Args:
        N (int): order of polynomial
        x (float): point in [0, 1]
    Returns:
        Decimal value of P*_N(x)
    """
    coeffs = fast_shifted_legendre_coefficients(N)
    x_dec = Decimal(str(x))
    val = Decimal(0)
    for k, ck in enumerate(coeffs):
        val += ck * (x_dec ** k)
    return val


def format_decimal(value: Decimal) -> str:
    """Format Decimal: plain string, but switch to scientific if trailing zeros ≥ 4."""
    plain = format(value, 'f')
    if '.' in plain:
        stripped = plain.rstrip('0')
        trailing_zeros = len(plain) - len(stripped)
        if trailing_zeros >= 4:
            return f"{value:.10E}".replace('E+', 'e+').replace('E-', 'e-')
        plain = stripped.rstrip('.')
    return plain


def format_polynomial(coeffs):
    """Create a human readable polynomial string."""
    terms = []
    for power, coeff in enumerate(coeffs):
        coeff_str = format_decimal(coeff) if isinstance(coeff, Decimal) else str(coeff)
        if power == 0:
            terms.append(f"{coeff_str}")
        elif power == 1:
            terms.append(f"{coeff_str}·x")
        else:
            terms.append(f"{coeff_str}·x^{power}")
    return " + ".join(terms)


def summarise_shifted_legendre(order: int, x_value: float | None = None) -> dict:
    if order < 0:
        raise ValueError("Order must be a non-negative integer.")

    coeffs = fast_shifted_legendre_coefficients(order)
    coeff_strings = [
        format_decimal(c) if isinstance(c, Decimal) else str(c) for c in coeffs
    ]

    response = {
        "order": order,
        "coefficients": coeff_strings,
        "polynomial": format_polynomial(coeffs),
    }

    if x_value is not None:
        value = shifted_legendre_eval(order, x_value)
        value_str = format_decimal(value)
        response["evaluation"] = {
            "x": x_value,
            "value": value_str,
        }

    return response


if __name__ == "__main__":
    try:
        N = int(input("Enter order N of shifted Legendre polynomial: "))
        x_input = input("Enter x in [0,1] to evaluate (optional): ").strip()
        x_val = float(x_input) if x_input else None
        summary = summarise_shifted_legendre(N, x_val)
        print(summary)
    except Exception as exc:
        print(f"Error: {exc}")