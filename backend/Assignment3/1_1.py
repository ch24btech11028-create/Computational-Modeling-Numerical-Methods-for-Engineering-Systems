import numpy as np
from scipy.linalg import eigh_tridiagonal
from scipy.integrate import quad
from scipy.special import eval_legendre
import matplotlib.pyplot as plt

def gauss_legendre_golub_welsch(n,shifted=False):
    """
    Computes Gauss-Legendre nodes and weights using the Golub-Welsch algorithm
    (eigenvalue method) as described in the 1969 paper.
    
    Args:
        n (int): The number of quadrature points.
        
    Returns:
        tuple: (nodes, weights)
               - nodes (np.ndarray): The n quadrature nodes (eigenvalues of J).
               - weights (np.ndarray): The n quadrature weights (from eigenvectors).
    """
    # 1. Construct the Jacobi Matrix (J) for Gauss-Legendre
    # The diagonal elements (alpha_i) are all 0.
    diagonal = np.zeros(n)
    
    # The sub-diagonal elements (beta_i) for normalized Legendre polynomials
    # beta_i = i / sqrt(4*i^2 - 1) for i=1..n-1
    # For 0-indexing (i = 0...n-2):
    i = np.arange(n - 1)
    sub_diagonal = (i + 1) / np.sqrt((2 * i + 1) * (2 * i + 3))
    
    # 2. Find eigenvalues (nodes) and orthonormal eigenvectors
    # eigh_tridiagonal is optimized for this exact problem.
    nodes, eigenvectors = eigh_tridiagonal(diagonal, sub_diagonal)
    
    # 3. Compute weights from eigenvectors using Equation (2.6)
    # w_j = mu_0 * (q_1,j)^2
    # mu_0 = integral from -1 to 1 of omega(x)dx = integral of 1.0 dx = 2.
    # q_1,j is the first component of the j-th eigenvector.
    weights = 2 * (eigenvectors[0, :])**2
    
    if shifted==True:
        nodes = 0.5 * (nodes + 1)
        weights = 0.5 * weights
    
    return nodes, weights

def calculate_weights_lagrange(nodes,shifted=False):
    """
    Calculates quadrature weights by numerically integrating
    the Lagrange basis polynomials L_i(x).
    
    This is the classical definition, not the Golub-Welsch method.
    w_i = integral from -1 to 1 of L_i(x) dx
    
    Args:
        nodes (np.ndarray): The quadrature nodes.
        
    Returns:
        np.ndarray: The n quadrature weights.
    """
    n = len(nodes)
    weights = np.zeros(n)
    
    for i in range(n):
        # Define the i-th Lagrange basis polynomial L_i(x)
        def lagrange_basis_i(x):
            L_i = 1.0
            for j in range(n):
                if i != j:
                    L_i *= (x - nodes[j]) / (nodes[i] - nodes[j])
            return L_i
        
        # Calculate the weight by integrating the basis polynomial
        # If shifted, integrate over [0,1], else over [-1,1]
        if shifted:
            weight, error = quad(lagrange_basis_i, 0, 1)
        else:
            weight, error = quad(lagrange_basis_i, -1, 1)
        weights[i] = weight
        
    return weights


# -----------------------------------------------------------
# Summary wrapper function for API
# -----------------------------------------------------------

def summarise_gauss_legendre_roots_weights(n: int, shifted: bool = False) -> dict:
    """
    Compute Gauss-Legendre roots and weights using Golub-Welsch algorithm,
    and compare with Lagrange-calculated weights.
    
    Args:
        n: Order of Gauss-Legendre polynomial
        shifted: If True, compute on [0,1], else on [-1,1]
    
    Returns:
        Dictionary with roots, weights, and comparison
    """
    if n <= 0:
        raise ValueError("Order n must be a positive integer.")
    
    # Get roots and weights from Golub-Welsch
    nodes_gw, weights_gw = gauss_legendre_golub_welsch(n, shifted=shifted)
    
    # Get weights from Lagrange interpolation
    weights_lag = calculate_weights_lagrange(nodes_gw, shifted=shifted)
    
    # Format for JSON serialization
    def format_value(val):
        """Format float to avoid scientific notation when possible."""
        if abs(val) < 1e-10:
            return 0.0
        formatted = f"{val:.12f}".rstrip("0").rstrip(".")
        if "." in formatted and len(formatted.split(".")[1]) > 10:
            return float(f"{val:.6e}")
        return float(formatted)
    
    # Compare weights (compute differences)
    weight_differences = np.abs(weights_gw - weights_lag)
    max_diff = float(np.max(weight_differences))
    mean_diff = float(np.mean(weight_differences))
    
    return {
        "order": n,
        "shifted": shifted,
        "interval": "[0, 1]" if shifted else "[-1, 1]",
        "message": f"Computed Gauss-Legendre roots and weights for order {n} ({'shifted' if shifted else 'standard'}).",
        "roots": [format_value(float(x)) for x in nodes_gw],
        "weights": {
            "golub_welsch": [format_value(float(w)) for w in weights_gw],
            "lagrange": [format_value(float(w)) for w in weights_lag],
        },
        "comparison": {
            "maxDifference": format_value(max_diff),
            "meanDifference": format_value(mean_diff),
            "areEqual": max_diff < 1e-10,
        },
    }


# -----------------------------------------------------------
# Run interactively
# -----------------------------------------------------------

if __name__ == "__main__":
    import json
    n = int(input("Enter n (order of Gauss-Legendre): "))
    shifted_input = input("Shifted? (y/n): ").strip().lower()
    shifted = shifted_input == "y" or shifted_input == "yes"
    summary = summarise_gauss_legendre_roots_weights(n, shifted)
    print(json.dumps(summary, indent=2))

