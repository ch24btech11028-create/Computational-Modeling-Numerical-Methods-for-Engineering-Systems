import numpy as np
import scipy.special as sp
import matplotlib.pyplot as plt
from scipy.linalg import eigh_tridiagonal 

def gauss_legendre_golub_welsch(n,shifted=True):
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

def solve_heat_ode_collocation(n: int = 32, eta_max: float = 5.0):
    """
    Solve heat ODE f'' + 2*η*f' = 0 with boundary conditions f(0)=0, f(∞)=1
    using Gauss-Legendre collocation method.
    
    Args:
        n: Number of collocation points
        eta_max: Maximum eta value (approximates infinity)
    
    Returns:
        tuple: (eta_nodes, f_numerical, f_analytical, max_error, rms_error)
    """
    from numpy.polynomial.legendre import leggauss
    from scipy.special import erf
    
    # Get Gauss-Legendre nodes on [-1, 1]
    nodes, _ = leggauss(n)
    
    # Map nodes from [-1, 1] to [0, eta_max]
    # Linear transformation: eta = 0.5 * (eta_max - 0) * (x + 1) + 0
    # Simplified: eta = 0.5 * eta_max * (x + 1)
    eta_nodes = 0.5 * eta_max * (nodes + 1.0)
    eta_nodes = np.sort(eta_nodes)
    
    n_points = len(eta_nodes)
    
    # Construct second derivative matrix D2 using finite differences
    D2 = np.zeros((n_points, n_points))
    for i in range(1, n_points - 1):
        h_prev = eta_nodes[i] - eta_nodes[i - 1]
        h_next = eta_nodes[i + 1] - eta_nodes[i]
        D2[i, i - 1] = 2 / (h_prev * (h_prev + h_next))
        D2[i, i] = -2 / (h_prev * h_next)
        D2[i, i + 1] = 2 / (h_next * (h_prev + h_next))
    
    # Construct first derivative matrix D1 using finite differences
    D1 = np.zeros((n_points, n_points))
    for i in range(1, n_points - 1):
        h_prev = eta_nodes[i] - eta_nodes[i - 1]
        h_next = eta_nodes[i + 1] - eta_nodes[i]
        D1[i, i - 1] = -h_next / (h_prev * (h_prev + h_next))
        D1[i, i] = (h_next - h_prev) / (h_prev * h_next)
        D1[i, i + 1] = h_prev / (h_next * (h_prev + h_next))
    
    # Build system matrix A for interior points
    # ODE: f'' + 2*η*f' = 0
    # At interior points: (D2 + 2*η*D1) * f = 0
    A = np.zeros((n_points - 2, n_points - 2))
    b = np.zeros(n_points - 2)
    
    for i in range(1, n_points - 1):
        row = i - 1
        for j in range(1, n_points - 1):
            col = j - 1
            A[row, col] = D2[i, j] + 2 * eta_nodes[i] * D1[i, j]
        
        # Apply boundary conditions: f(0) = 0, f(eta_max) = 1
        # Move boundary terms to RHS
        b[row] = -(D2[i, 0] + 2 * eta_nodes[i] * D1[i, 0]) * 0.0  # f(0) = 0
        b[row] -= (D2[i, -1] + 2 * eta_nodes[i] * D1[i, -1]) * 1.0  # f(eta_max) = 1
    
    # Solve for interior values
    f_interior = np.linalg.solve(A, b)
    
    # Construct full solution vector
    f_full = np.zeros(n_points)
    f_full[0] = 0.0  # Boundary condition at eta = 0
    f_full[-1] = 1.0  # Boundary condition at eta = eta_max (approximates infinity)
    f_full[1:-1] = f_interior
    
    # Analytical solution
    f_analytical = erf(eta_nodes)
    
    # Calculate errors
    errors = np.abs(f_full - f_analytical)
    max_error = float(np.max(errors))
    rms_error = float(np.sqrt(np.mean(errors**2)))
    
    return eta_nodes, f_full, f_analytical, max_error, rms_error

def solve_analytical(eta_values):
    """
    Calculates the analytical solution f(eta) = erf(eta).
    
    Args:
        eta_values (np.ndarray): An array of eta points.
        
    Returns:
        np.ndarray: The analytical values of f(eta).
    """
    return sp.erf(eta_values)


# -----------------------------------------------------------
# Summary wrapper function for API
# -----------------------------------------------------------

def summarise_ode_solution(eta_min: float = 0.0, eta_max: float = 3.0, n_points: int = 100, n_quadrature: int = 32) -> dict:
    """
    Solve the ODE f''(eta) + 2*eta*f'(eta) = 0 using Gauss-Legendre collocation method
    and compare with analytical solution f(eta) = erf(eta).
    
    For smaller n_quadrature values, the numerical solution will be less accurate,
    which is expected behavior for collocation methods.
    
    Args:
        eta_min: Minimum eta value (must be 0.0 for this problem)
        eta_max: Maximum eta value (approximates infinity, typically 3.0-5.0)
        n_points: Number of evaluation points for plotting (not used in collocation, kept for API compatibility)
        n_quadrature: Number of Gauss-Legendre collocation points (default 32)
                     Smaller values (e.g., 8, 16) will show larger errors
    
    Returns:
        Dictionary with numerical and analytical solutions, errors, and plot data
    """
    if eta_min < 0:
        raise ValueError("eta_min must be non-negative.")
    if eta_max <= eta_min:
        raise ValueError("eta_max must be greater than eta_min.")
    if n_quadrature < 3:
        raise ValueError("n_quadrature must be at least 3 for collocation method.")
    
    # Solve using collocation method
    # Note: For smaller n_quadrature, errors will be larger (expected behavior)
    eta_nodes, f_numerical, f_analytical, max_error, rms_error = solve_heat_ode_collocation(
        n=n_quadrature, 
        eta_max=eta_max
    )
    
    # Calculate errors
    absolute_error = np.abs(f_numerical - f_analytical)
    
    # For relative error, handle division by zero more carefully
    threshold = 1e-20
    relative_error = np.where(
        np.abs(f_analytical) > threshold,
        np.abs((f_numerical - f_analytical) / f_analytical),
        np.abs(f_numerical - f_analytical)  # Use absolute error when analytical is near zero
    )
    # Ensure all relative errors are finite
    relative_error = np.where(np.isfinite(relative_error), relative_error, absolute_error)
    
    # Format for JSON serialization - preserve very small values using higher precision
    def format_value(val):
        """Format float for JSON, preserving very small values."""
        if not np.isfinite(val):
            return 0.0
        return float(val)
    
    return {
        "etaMin": float(eta_min),
        "etaMax": float(eta_max),
        "nPoints": len(eta_nodes),  # Actual number of collocation points
        "nQuadrature": n_quadrature,
        "message": f"Solved ODE using {n_quadrature}-point Gauss-Legendre collocation on [0, {eta_max}]. "
                   f"For smaller n values, numerical accuracy decreases (expected behavior).",
        "solutions": {
            "eta": [format_value(float(x)) for x in eta_nodes],
            "numerical": [format_value(float(x)) for x in f_numerical],
            "analytical": [format_value(float(x)) for x in f_analytical],
        },
        "errors": {
            "absolute": [format_value(float(x)) for x in absolute_error],
            "relative": [format_value(float(x)) for x in relative_error],
            "maxAbsolute": format_value(float(np.max(absolute_error))),
            "maxRelative": format_value(float(np.max(relative_error))),
            "meanAbsolute": format_value(float(np.mean(absolute_error))),
            "meanRelative": format_value(float(np.mean(relative_error))),
        },
    }


# -----------------------------------------------------------
# Run interactively
# -----------------------------------------------------------

if __name__ == "__main__":
    import json
    eta_min = float(input("Enter eta_min (default 0.0): ") or "0.0")
    eta_max = float(input("Enter eta_max (default 3.0): ") or "3.0")
    n_points = int(input("Enter number of evaluation points (default 100): ") or "100")
    n_quadrature = int(input("Enter number of quadrature points (default 32): ") or "32")
    summary = summarise_ode_solution(eta_min, eta_max, n_points, n_quadrature)
    print(json.dumps(summary, indent=2))

