import numpy as np
from scipy.linalg import eigh_tridiagonal
from scipy.integrate import quad
from scipy.special import eval_legendre
import matplotlib.pyplot as plt

def gauss_legendre_golub_welsch(n):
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
    
    return nodes, weights

def shifted_gauss_legendre_nodes_weights(n):
    # get standard nodes/weights on [-1,1]
    nodes, weights = gauss_legendre_golub_welsch(n)
    
    # shift to [0,1]
    shifted_nodes = 0.5 * (nodes + 1)
    shifted_weights = 0.5 * weights
    
    return shifted_nodes, shifted_weights

def calculate_weights_lagrange(nodes):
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
        weight, error = quad(lagrange_basis_i, -1, 1)
        weights[i] = weight
        
    return weights

def legendre_collocation_matrices(n,shifted=False):
    """
    Computes the first (A) and second (B) derivative orthogonal
    collocation matrices using the n Gauss-Legendre nodes.
    
    Args:
        n (int): The number of collocation points.
        
    Returns:
        tuple: (A, B)
               - A (np.ndarray): The (n x n) first derivative matrix D^(1).
               - B (np.ndarray): The (n x n) second derivative matrix D^(2).
    """
    # 1. Get the n collocation points (Gauss-Legendre nodes)
    if shifted==False:
        nodes, _ = gauss_legendre_golub_welsch(n)
        x_nodes = x_nodes = np.concatenate(([-1.00000000000], nodes, [1.00000000]))
    
    if shifted==True:
        nodes,_ = shifted_gauss_legendre_nodes_weights(n)
        x_nodes = x_nodes = np.concatenate(([0.00000000000000], nodes, [1.0]))
        
        

    x_nodes = np.asarray(x_nodes, dtype=float)
    m = x_nodes.size
    A = np.zeros((m, m), dtype=float)
    B = np.zeros((m, m), dtype=float)

    for j in range(m):
        # polynomial with roots at all nodes except x_j
        others = np.delete(x_nodes, j)
        numer_coeffs = np.poly(others)
        denom = np.polyval(numer_coeffs, x_nodes[j])
        lj_coeffs = numer_coeffs / denom  # L_j(x)

        # derivatives of L_j(x)
        dlj = np.polyder(lj_coeffs, 1)
        ddlj = np.polyder(lj_coeffs, 2)

        # evaluate at all collocation points
        A[:, j] = np.polyval(dlj, x_nodes)
        B[:, j] = np.polyval(ddlj, x_nodes) if ddlj.size > 0 else 0.0
        
    return A, B

def compute_AB_matrices(n,shifted=False):
    """Compute A and B matrices for orthogonal collocation using polynomial basis"""
    # Get collocation points (Gauss-Legendre nodes)
    
    
    # Add boundary points for N+2 points total (as shown in your images)
    if shifted==False:
        nodes, _ = gauss_legendre_golub_welsch(n)
        collocation_points = np.concatenate([[-1.0], nodes, [1.0]])
    if shifted==True:
        nodes, _ = shifted_gauss_legendre_nodes_weights(n)
        collocation_points = np.concatenate([[0.0], nodes, [1.0]])
    N_total = len(collocation_points)  # = N + 2
    
    # Construct Vandermonde matrix V (polynomial basis)
    V = np.zeros((N_total, N_total))
    for i in range(N_total):
        for j in range(N_total):
            V[i, j] = collocation_points[i]**j
    
    # Construct derivative matrix V_prime (first derivative)
    V_prime = np.zeros((N_total, N_total))
    for i in range(N_total):
        for j in range(N_total):
            if j >= 1:
                V_prime[i, j] = j * collocation_points[i]**(j-1)
    
    # Construct second derivative matrix V_double_prime
    V_double_prime = np.zeros((N_total, N_total))
    for i in range(N_total):
        for j in range(N_total):
            if j >= 2:
                V_double_prime[i, j] = j * (j-1) * collocation_points[i]**(j-2)
    
    # A matrix: transformation from coefficients to derivatives
    # A = V_prime * V^{-1}
    A = V_prime @ np.linalg.inv(V)
    
    # B matrix: transformation matrix (could be V_double_prime * V^{-1} for second order problems)
    # Based on your images, B might represent the second derivative operator
    B = V_double_prime @ np.linalg.inv(V)
    
    return A, B


# -----------------------------------------------------------
# Summary wrapper function for API
# -----------------------------------------------------------

def summarise_collocation_matrices(n: int, shifted: bool = False) -> dict:
    """
    Compute orthogonal collocation matrices A and B for Gauss-Legendre nodes.
    
    Args:
        n: Order of Gauss-Legendre polynomial
        shifted: If True, compute on [0,1], else on [-1,1]
    
    Returns:
        Dictionary with matrices A and B
    """
    if n <= 0:
        raise ValueError("Order n must be a positive integer.")
    
    A, B = compute_AB_matrices(n, shifted=shifted)
    
    # Format matrix for JSON (round to reasonable precision)
    def format_matrix(mat):
        """Format matrix values for JSON."""
        formatted = []
        for row in mat:
            formatted_row = []
            for val in row:
                if abs(val) < 1e-12:
                    formatted_row.append(0.0)
                else:
                    formatted_row.append(float(f"{val:.10f}".rstrip("0").rstrip(".")))
            formatted.append(formatted_row)
        return formatted
    
    return {
        "order": n,
        "shifted": shifted,
        "interval": "[0, 1]" if shifted else "[-1, 1]",
        "message": f"Computed orthogonal collocation matrices A and B for order {n} ({'shifted' if shifted else 'standard'}).",
        "matrices": {
            "A": {
                "data": format_matrix(A),
                "shape": list(A.shape),
                "description": "First derivative matrix D^(1)",
            },
            "B": {
                "data": format_matrix(B),
                "shape": list(B.shape),
                "description": "Second derivative matrix D^(2)",
            },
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
    summary = summarise_collocation_matrices(n, shifted)
    print(json.dumps(summary, indent=2))
