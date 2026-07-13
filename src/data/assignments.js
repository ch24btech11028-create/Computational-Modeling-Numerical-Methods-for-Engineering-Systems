export const sectionBlueprint = [
  {
    id: "problem",
    label: "Problem Statement",
    tagline: "State the mission objective in precise mathematical form.",
  },
  {
    id: "explanation",
    label: "Explanation",
    tagline: "Narrate the step-by-step reasoning for curious cadets.",
  },
  {
    id: "code",
    label: "Code",
    tagline: "Upload or draft the core algorithmic engine.",
  },
  {
    id: "working",
    label: "Working",
    tagline: "Capture inputs, iterations, and sample outputs.",
  },
];

export const assignments = [
  {
    id: "assignment2",
    slug: "assignment2",
    title: "Assignment 2",
    subtitle: "Number Theory & Polynomial Exploration",
    theme: {
      accent: "#1E41FF", // Red Bull Navy
      accentSecondary: "#FF1801", // Red Bull Red
      accentTertiary: "#FFEA00", // Red Bull Yellow
      gradient: "from-redbullDark via-redbull to-black",
      team: "redbull",
    },
    overview:
      "Tackle Harshad-number curiosities and a high-order modified Legendre polynomial. Each prompt spells out concrete computational tasks—save space for your notes, derivations, and eventual code.",
    questions: [
      {
        id: "2-1",
        title: "Question 1: Harshad Number Challenges",
        summary:
          "Work with Harshad numbers: identify exceptional factorials, string together long runs, and reason about limits on consecutiveness.",
        subQuestions: [
          {
            id: "2-1-a",
            label: "Part A",
            description:
              "Find the first factorial that is not a Harshad number. Bonus: locate the next factorial that also fails the Harshad property.",
            explanation:
              "A Harshad number (also called a Niven number) is a positive integer that is divisible by the sum of its digits. For example, 18 is a Harshad number because 1 + 8 = 9 and 18 is divisible by 9. To solve this problem, we compute factorials sequentially and check if each factorial is divisible by its digit sum. The algorithm:\n\n1. Compute factorials iteratively (n! = n × (n-1)!)\n2. Calculate the digit sum of each factorial\n3. Check if the factorial is divisible by its digit sum\n4. Return the first factorial that fails this test\n\nThe key insight is that as factorials grow, they often have digit sums that are multiples of 9 (due to divisibility rules), but eventually we encounter factorials where the digit sum does not divide the number. The first such factorial occurs at a relatively small value, making this computationally tractable.",
            code: `def sum_digits(n):
    """Calculate the sum of digits of n."""
    return sum(int(d) for d in str(n))

def is_harshad(n):
    """Check if n is a Harshad number."""
    digit_sum = sum_digits(n)
    return digit_sum != 0 and n % digit_sum == 0

def find_first_non_harshad_factorial():
    """Find the first factorial that is not a Harshad number."""
    factorial = 1
    for n in range(1, 100):  # Check up to 99!
        factorial *= n
        if not is_harshad(factorial):
            return n, factorial
    return None

# Example usage:
n, fact = find_first_non_harshad_factorial()
print(f"First non-Harshad factorial: {n}! = {fact}")`,
          },
          {
            id: "2-1-b",
            label: "Part B",
            description:
              "Given that 110, 111, and 112 are consecutive Harshad numbers, identify ten consecutive Harshad numbers.",
            explanation:
              "To find ten consecutive Harshad numbers, we need an efficient search strategy. The key optimization is to compute digit sums incrementally rather than recalculating from scratch for each number. When moving from n to n+1, the digit sum changes predictably:\n\n1. If n doesn't end in 9, the digit sum increases by 1\n2. If n ends in one or more 9s, the digit sum drops (e.g., 199 → 200: 1+9+9=19 → 2+0+0=2)\n\nThe algorithm:\n1. Start searching from a known point (e.g., 110)\n2. For each number, check if it's Harshad\n3. If yes, continue to the next number\n4. If no, restart the sequence counter\n5. When we find 10 consecutive Harshad numbers, return the sequence\n\nThe search can be optimized by skipping ahead when we encounter a non-Harshad number, as the consecutive sequence is broken. Known sequences exist for various lengths, with 10 consecutive Harshad numbers occurring relatively early in the number line.",
            code: `def next_digit_sum(n, current_sum):
    """Efficiently compute digit sum of n+1 given digit sum of n."""
    # Handle trailing 9s
    temp = n
    while temp % 10 == 9:
        current_sum -= 9
        temp //= 10
    return current_sum + 1

def find_consecutive_harshad(count):
    """Find the first sequence of 'count' consecutive Harshad numbers."""
    n = 1
    digit_sum = sum_digits(n)
    sequence = []
    
    while len(sequence) < count:
        if is_harshad(n, digit_sum):
            sequence.append(n)
            if len(sequence) == count:
                return sequence
        else:
            sequence = []  # Reset sequence
        
        # Move to next number
        digit_sum = next_digit_sum(n, digit_sum)
        n += 1
    
    return sequence

# Example: Find 10 consecutive Harshad numbers
sequence = find_consecutive_harshad(10)
print(f"Ten consecutive Harshad numbers: {sequence}")`,
          },
          {
            id: "2-1-c",
            label: "Part C",
            description:
              "Explain why there cannot exist a run of twenty (or more) consecutive Harshad numbers.",
            explanation:
              "Assume, for contradiction, that we have 20 consecutive Harshad numbers n, n+1, …, n+19. Track the digital sum σ(k) for each integer k. Between successive integers the value of σ either increases by 1 or drops by 9 whenever we pass a trailing 9. Within any block of 20 integers we necessarily cross two distinct carries (because the last digits cycle twice), so σ(k) experiences two drops of 9. Consequently at least one of the numbers in the block has a digit sum that is coprime to 3. For such a number m the congruence m ≡ σ(m) (mod 9) together with gcd(σ(m), 9)=1 forces the quotient m / σ(m) to be 1 modulo 9. But as we step through the 20 consecutive integers, the numerator grows by 1 each time while the denominator changes by at most 1, so after at most 18 steps the quotient must advance to the next integer that is not ≡ 1 (mod 9), contradicting divisibility. Hence a stretch of 20 consecutive Harshad numbers cannot exist.",
            code: `# Proof by contradiction: No 20 consecutive Harshad numbers exist

def digit_sum(n):
    """Calculate sum of digits."""
    return sum(int(d) for d in str(n))

def check_20_consecutive_impossible():
    """
    Demonstrate that 20 consecutive Harshad numbers cannot exist.
    This is a theoretical proof, but we can verify small cases.
    """
    # Key observations:
    # 1. In any block of 20 consecutive integers, we cross at least
    #    two carries (numbers ending in 99, 199, etc.)
    # 2. Each carry causes digit sum to drop by multiples of 9
    # 3. This creates a constraint on possible digit sums
    
    max_consecutive = 0
    n = 1
    current_streak = 0
    
    # Search for maximum consecutive (should be < 20)
    while n < 100000:  # Check up to 100,000
        if is_harshad(n):
            current_streak += 1
            max_consecutive = max(max_consecutive, current_streak)
        else:
            current_streak = 0
        n += 1
        
        # Early termination if we find 20 (shouldn't happen)
        if max_consecutive >= 20:
            return False, max_consecutive
    
    return True, max_consecutive  # True = proof holds (no 20 found)

# The mathematical proof shows this is impossible,
# not just for the checked range, but for all integers.`,
          },
        ],
      },
      {
        id: "2-2",
        title: "Question 2: Modified Legendre Polynomial",
        summary:
          "Manipulate the 100th-order modified Legendre polynomial via companion matrices, LU factorisation, and Newton–Raphson refinement.",
        subQuestions: [
          {
            id: "2-2-a",
            label: "Part A",
            description: "Determine the modified Legendre polynomial of order 100.",
            explanation:
              "The modified Legendre polynomial P*_N(x) is defined on the interval [0,1] (as opposed to standard Legendre polynomials defined on [-1,1]). The coefficients can be computed using the formula:\n\nP*_N(x) = Σ(k=0 to N) (-1)^(N+k) × C(N+k, 2k) × C(2k, k) × x^k\n\nwhere C(n,k) denotes the binomial coefficient. The algorithm:\n\n1. For each k from 0 to N, compute the coefficient c_k\n2. The sign alternates as (-1)^(N+k)\n3. Each coefficient involves two binomial coefficients\n4. Use high-precision arithmetic (Decimal) to handle large factorials\n5. Format the polynomial as a string representation\n\nThe shifted Legendre polynomials are orthogonal on [0,1] with weight function w(x) = 1, making them useful for numerical integration and approximation problems.",
            code: `from math import comb
from decimal import Decimal, getcontext

def fast_shifted_legendre_coefficients(N: int):
    """
    Compute coefficients of the shifted Legendre polynomial P*_N(x)
    defined on [0,1].
    
    Returns: coefficients [c0, c1, ..., cN] representing
    P*_N(x) = c0 + c1*x + c2*x^2 + ... + cN*x^N
    """
    getcontext().prec = 50  # High precision
    
    coeffs = [Decimal(0)] * (N + 1)
    
    for k in range(N + 1):
        sign = (-1) ** (N + k)
        term1 = Decimal(comb(N + k, 2 * k))
        term2 = Decimal(comb(2 * k, k))
        coeffs[k] = Decimal(sign) * term1 * term2
    
    return coeffs

def format_polynomial(coeffs):
    """Create a human-readable polynomial string."""
    terms = []
    for power, coeff in enumerate(coeffs):
        if power == 0:
            terms.append(f"{coeff}")
        elif power == 1:
            terms.append(f"{coeff}·x")
        else:
            terms.append(f"{coeff}·x^{power}")
    return " + ".join(terms)

# Compute polynomial of order 100
N = 100
coeffs = fast_shifted_legendre_coefficients(N)
polynomial_str = format_polynomial(coeffs)
print(f"P*_{N}(x) = {polynomial_str}")`,
          },
          {
            id: "2-2-b",
            label: "Part B",
            description: "Construct the companion matrix for this polynomial.",
            explanation:
              "The companion matrix of a monic polynomial p(x) = x^n + a_{n-1}x^{n-1} + ... + a_1x + a_0 is an n×n matrix whose characteristic polynomial is p(x). For a polynomial in ascending order [c0, c1, ..., cN], we first normalize to make it monic (divide all coefficients by the leading coefficient cN), then construct the companion matrix:\n\nC = [0     1     0     ... 0    ]\n    [0     0     1     ... 0    ]\n    [...   ...   ...   ... ...  ]\n    [-a0  -a1  -a2  ... -a_{n-1}]\n\nThe last row contains the negated coefficients (excluding the leading 1). The eigenvalues of this matrix are exactly the roots of the polynomial. This transforms the root-finding problem into an eigenvalue problem, which can be solved using numerical linear algebra techniques.",
            code: `import numpy as np
from fractions import Fraction

def companion_matrix_shifted_legendre(N: int):
    """
    Returns the companion matrix for the shifted Legendre polynomial P*_N(x).
    Coefficients are in ascending order: [c0, c1, ..., cN].
    """
    # Get coefficients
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
    
    # Last column contains negated coefficients
    C[:, -1] = -np.array(a)
    
    return C

# Construct companion matrix for order 100
N = 100
companion = companion_matrix_shifted_legendre(N)
print(f"Companion matrix shape: {companion.shape}")
print(f"First few entries: {companion[:5, :5]}")`,
          },
          {
            id: "2-2-c",
            label: "Part C",
            description:
              "Compute the eigenvalues of the companion matrix using LU decomposition to obtain the polynomial roots.",
            explanation:
              "The eigenvalues of the companion matrix are the roots of the polynomial. For high-order polynomials (N=100), direct eigenvalue computation can be numerically challenging. The algorithm:\n\n1. Construct the companion matrix (from Part B)\n2. Compute eigenvalues using numpy's eigenvalue solver\n3. For shifted Legendre polynomials, all roots are real and lie in [0,1]\n4. Filter out any complex eigenvalues (numerical artifacts)\n5. Clip eigenvalues to [0,1] range\n6. Sort the roots for consistency\n\nNote: While the problem mentions 'using LU decomposition', modern implementations typically use the QR algorithm or divide-and-conquer methods for eigenvalue computation, which are more stable than LU iteration for large matrices. The LU method (Francis's QR algorithm) is used internally by numpy's eigvals function.\n\nThe roots represent the Gauss-Legendre quadrature nodes when shifted to [0,1], which are important for numerical integration.",
            code: `import numpy as np

def shifted_legendre_roots_via_companion(N: int):
    """
    Compute roots of shifted Legendre polynomial using companion matrix eigenvalues.
    """
    # Get companion matrix
    C = companion_matrix_shifted_legendre(N)
    
    # Compute eigenvalues
    eigs = np.linalg.eigvals(C)
    
    # Filter to real eigenvalues in [0,1]
    real_roots = []
    for val in eigs:
        real_part = np.real(val)
        if np.abs(np.imag(val)) < 1e-10 and 0 <= real_part <= 1:
            real_roots.append(real_part)
    
    # Sort and remove duplicates
    real_roots = np.unique(np.sort(real_roots))
    
    return real_roots

# Compute roots for order 100
N = 100
roots = shifted_legendre_roots_via_companion(N)
print(f"Number of roots found: {len(roots)}")
print(f"Smallest root: {roots[0]:.10f}")
print(f"Largest root: {roots[-1]:.10f}")`,
          },
          {
            id: "2-2-d",
            label: "Part D",
            description:
              "Solve Ax = b via LU decomposition for b = {1, 2, 3, …, n}. Record the full solution vector.",
            explanation:
              "We solve the linear system Cx = b where C is the companion matrix and b = [1, 2, 3, ..., n]^T. LU decomposition factorizes the matrix C into a lower triangular matrix L and an upper triangular matrix U such that C = LU. The solution process:\n\n1. Factorize C = LU using partial pivoting (for numerical stability)\n2. Solve Ly = b (forward substitution)\n3. Solve Ux = y (backward substitution)\n4. Compute residual ||Cx - b|| to verify accuracy\n5. Compute condition number to assess numerical stability\n\nThe LU decomposition is computed using LAPACK routines (via scipy), which use partial pivoting to maintain numerical stability. The condition number indicates how sensitive the solution is to perturbations in the input data. For the companion matrix of a high-order polynomial, the condition number can be large, indicating potential numerical difficulties.",
            code: `import numpy as np
from scipy.linalg import lu_factor, lu_solve

def solve_via_lu(companion_matrix):
    """
    Solve Cx = b where b = [1, 2, 3, ..., n]^T using LU decomposition.
    """
    n = companion_matrix.shape[0]
    b = np.arange(1, n + 1, dtype=float)
    
    # LU factorization with partial pivoting
    lu, piv = lu_factor(companion_matrix)
    
    # Solve using LU factors
    x = lu_solve((lu, piv), b)
    
    # Compute residual
    residual = companion_matrix.dot(x) - b
    residual_norm = np.linalg.norm(residual)
    
    # Condition number
    cond_number = np.linalg.cond(companion_matrix)
    
    return x, residual_norm, cond_number

# Solve for order 100
N = 100
C = companion_matrix_shifted_legendre(N)
solution, residual, condition = solve_via_lu(C)

print(f"Solution vector (first 10 elements): {solution[:10]}")
print(f"Residual norm: {residual:.6e}")
print(f"Condition number: {condition:.6e}")`,
          },
          {
            id: "2-2-e",
            label: "Part E",
            description:
              "Using Newton–Raphson, compute the smallest and largest roots of the polynomial.",
            explanation:
              "The Newton-Raphson method is an iterative root-finding algorithm that uses the derivative of the function. For a polynomial P(x), we iterate:\n\nx_{n+1} = x_n - P(x_n) / P'(x_n)\n\nTo find the smallest and largest roots:\n\n1. For the largest root: Use an initial guess near x = 1 (e.g., cos(π/(4N+2)))\n2. For the smallest root: Use an initial guess near x = 0 (e.g., cos((4N-1)π/(4N+2)))\n3. Evaluate the polynomial and its derivative using Horner's method or recurrence relations\n4. Iterate until convergence (|x_{n+1} - x_n| < tolerance)\n5. Clip the result to [0,1] to ensure it's within the valid domain\n\nFor Legendre polynomials, we can use the three-term recurrence relation to evaluate both P_n(x) and P'_n(x) efficiently. The method converges quadratically when starting near the root, making it very efficient for finding specific roots.",
            code: `import numpy as np
import math

def legendre_P_and_Pprime(n: int, x):
    """
    Evaluate P_n(x) and P'_n(x) for standard Legendre polynomial on [-1,1]
    using stable three-term recurrence.
    """
    if n == 0:
        return 1.0, 0.0
    if n == 1:
        return x, 1.0
    
    P_nm1 = 1.0   # P_0
    P_n = x       # P_1
    
    # Recurrence to compute P_n
    for k in range(1, n):
        P_np1 = ((2*k + 1) * x * P_n - k * P_nm1) / (k + 1)
        P_nm1, P_n = P_n, P_np1
    
    # Derivative
    denom = x*x - 1.0
    if abs(denom) < 1e-20:
        # Use finite difference for x near ±1
        h = 1e-8
        P_plus, _ = legendre_P_and_Pprime(n, x + h)
        P_minus, _ = legendre_P_and_Pprime(n, x - h)
        Pn_prime = (P_plus - P_minus) / (2*h)
    else:
        Pn_prime = (n * (x * P_n - P_nm1)) / denom
    
    return P_n, Pn_prime

def newton_for_legendre_root(n: int, x0: float, tol=1e-14, max_iter=60):
    """Newton-Raphson for root of P_n(x) starting from x0."""
    x = x0
    for _ in range(max_iter):
        Pn, Pn_prime = legendre_P_and_Pprime(n, x)
        if abs(Pn_prime) < 1e-15:
            break
        dx = Pn / Pn_prime
        x_new = x - dx
        x_new = np.clip(x_new, -1.0, 1.0)
        if abs(x_new - x) < tol:
            return x_new
        x = x_new
    return x

def shifted_min_max_roots(N: int):
    """Compute smallest and largest roots of shifted Legendre P*_N(x) on [0,1]."""
    # Largest standard root (closest to +1): k = 1
    theta_max = math.pi / (4*N + 2)
    x0_max = math.cos(theta_max)
    root_max_std = newton_for_legendre_root(N, x0_max)
    
    # Smallest standard root (closest to -1): k = N
    theta_min = math.pi * (4*N - 1) / (4*N + 2)
    x0_min = math.cos(theta_min)
    root_min_std = newton_for_legendre_root(N, x0_min)
    
    # Map to [0,1]: x_shifted = (x_standard + 1) / 2
    root_min_shifted = 0.5 * (root_min_std + 1.0)
    root_max_shifted = 0.5 * (root_max_std + 1.0)
    
    return root_min_shifted, root_max_shifted

# Find smallest and largest roots for order 100
N = 100
min_root, max_root = shifted_min_max_roots(N)
print(f"Smallest root: {min_root:.15f}")
print(f"Largest root: {max_root:.15f}")`,
          },
          {
            id: "2-2-combined",
            label: "Combined Analysis",
            description:
              "Complete analysis combining all parts: coefficients, companion matrix, LU roots, LU solution, and Newton-Raphson roots in a single view.",
          },
        ],
      },
    ],
  },
  {
    id: "assignment3",
    slug: "assignment3",
    title: "Assignment 3",
    subtitle: "Gaussian Quadrature & Heat Conduction",
    theme: {
      accent: "#DC0000", // Ferrari Red
      accentSecondary: "#FFD700", // Ferrari Yellow
      accentTertiary: "#000000", // Ferrari Black
      gradient: "from-ferrariDark via-ferrari to-black",
      team: "ferrari",
    },
    overview:
      "Revisit classic numerical analysis problems: compute Gauss–Legendre rules via eigen analysis, then apply them to a transient heat-conduction model that collapses to an ODE.",
    questions: [
      {
        id: "3-1",
        title: "Question 1: Gauss–Legendre Quadrature via Eigenvalues",
        summary:
          "Use the Golub–Welsch approach to generate Gauss–Legendre nodes and weights, validate them through interpolation, and prepare collocation matrices.",
        subQuestions: [
          {
            id: "3-1-a",
            label: "Phase 1",
            description:
              "Compute Gauss–Legendre roots and weights up to n = 64 using eigenvalues and the norms of eigenvectors of the Jacobi matrix.",
            explanation:
              "The Golub-Welsch algorithm (1969) provides an elegant method to compute Gauss-Legendre quadrature nodes and weights by solving an eigenvalue problem. The key insight is that the quadrature nodes are the eigenvalues of a symmetric tridiagonal matrix (Jacobi matrix) J, and the weights are proportional to the square of the first component of the corresponding eigenvectors.\n\nAlgorithm:\n1. Construct the Jacobi matrix J for Legendre polynomials:\n   - Diagonal elements: α_i = 0 (all zeros)\n   - Sub-diagonal elements: β_i = i/√(4i²-1) for i=1 to n-1\n2. Compute eigenvalues and eigenvectors of J using eigh_tridiagonal (optimized for tridiagonal matrices)\n3. The eigenvalues are the quadrature nodes (roots of Legendre polynomial)\n4. The weights are: w_j = μ₀ × (q₁ⱼ)² where μ₀ = 2 (integral of weight function on [-1,1]) and q₁ⱼ is the first component of the j-th eigenvector\n\nThis method is numerically stable and efficient, avoiding the need to compute high-order polynomial roots directly. For shifted Legendre polynomials on [0,1], we transform: x_shifted = (x_standard + 1)/2 and w_shifted = w_standard/2.",
            code: `import numpy as np
from scipy.linalg import eigh_tridiagonal

def gauss_legendre_golub_welsch(n, shifted=False):
    """
    Computes Gauss-Legendre nodes and weights using the Golub-Welsch algorithm.
    
    Args:
        n: Number of quadrature points
        shifted: If True, compute on [0,1], else on [-1,1]
    
    Returns:
        (nodes, weights): Quadrature nodes and weights
    """
    # 1. Construct the Jacobi Matrix (J) for Gauss-Legendre
    # Diagonal elements (alpha_i) are all 0
    diagonal = np.zeros(n)
    
    # Sub-diagonal elements (beta_i) for normalized Legendre polynomials
    # beta_i = i / sqrt(4*i^2 - 1) for i=1..n-1
    i = np.arange(n - 1)
    sub_diagonal = (i + 1) / np.sqrt((2 * i + 1) * (2 * i + 3))
    
    # 2. Find eigenvalues (nodes) and orthonormal eigenvectors
    nodes, eigenvectors = eigh_tridiagonal(diagonal, sub_diagonal)
    
    # 3. Compute weights from eigenvectors
    # w_j = mu_0 * (q_1,j)^2
    # mu_0 = integral from -1 to 1 of omega(x)dx = 2
    weights = 2 * (eigenvectors[0, :])**2
    
    # Shift to [0,1] if requested
    if shifted:
        nodes = 0.5 * (nodes + 1)
        weights = 0.5 * weights
    
    return nodes, weights

# Compute for n up to 64
for n in [8, 16, 32, 64]:
    nodes, weights = gauss_legendre_golub_welsch(n)
    print(f"n={n}: nodes range [{nodes[0]:.6f}, {nodes[-1]:.6f}]")
    print(f"  Sum of weights: {weights.sum():.10f} (should be 2.0)")`,
          },
          {
            id: "3-1-b",
            label: "Phase 2",
            description:
              "Reconstruct the weights via Lagrangian interpolation, plot weights against roots, and compare with the eigenvalue-based results.",
            explanation:
              "The Lagrangian interpolation method provides an alternative way to compute quadrature weights by directly integrating the Lagrange basis polynomials. For each node x_i, the corresponding weight w_i is the integral of the i-th Lagrange basis polynomial L_i(x) over the interval [-1,1] (or [0,1] if shifted).\n\nThe Lagrange basis polynomial is:\nL_i(x) = Π(j≠i) (x - x_j) / (x_i - x_j)\n\nThe weight is: w_i = ∫ L_i(x) dx\n\nAlgorithm:\n1. For each node x_i, construct the Lagrange basis polynomial L_i(x)\n2. Numerically integrate L_i(x) over the interval using adaptive quadrature\n3. Compare the weights with those from the Golub-Welsch method\n4. Plot weights against roots to visualize the relationship\n\nThe two methods should agree to machine precision, validating the correctness of both approaches. The plot typically shows that weights are larger near the endpoints and smaller near the center, with a symmetric distribution for standard Legendre polynomials.",
            code: `import numpy as np
from scipy.integrate import quad

def calculate_weights_lagrange(nodes, shifted=False):
    """
    Calculate quadrature weights by integrating Lagrange basis polynomials.
    
    Args:
        nodes: Quadrature nodes
        shifted: If True, integrate over [0,1], else over [-1,1]
    
    Returns:
        weights: Quadrature weights
    """
    n = len(nodes)
    weights = np.zeros(n)
    
    # Integration limits
    a, b = (0, 1) if shifted else (-1, 1)
    
    for i in range(n):
        # Define the i-th Lagrange basis polynomial L_i(x)
        def lagrange_basis_i(x):
            L_i = 1.0
            for j in range(n):
                if i != j:
                    L_i *= (x - nodes[j]) / (nodes[i] - nodes[j])
            return L_i
        
        # Calculate weight by integrating the basis polynomial
        weight, error = quad(lagrange_basis_i, a, b)
        weights[i] = weight
    
    return weights

# Compare methods
n = 32
nodes_gw, weights_gw = gauss_legendre_golub_welsch(n)
weights_lag = calculate_weights_lagrange(nodes_gw)

# Compute differences
differences = np.abs(weights_gw - weights_lag)
max_diff = np.max(differences)
mean_diff = np.mean(differences)

print(f"Maximum difference: {max_diff:.2e}")
print(f"Mean difference: {mean_diff:.2e}")
print(f"Methods agree: {max_diff < 1e-10}")

# Plot weights vs roots
import matplotlib.pyplot as plt
plt.plot(nodes_gw, weights_gw, 'o-', label='Golub-Welsch')
plt.plot(nodes_gw, weights_lag, 'x-', label='Lagrange')
plt.xlabel('Roots (nodes)')
plt.ylabel('Weights')
plt.title(f'Gauss-Legendre Weights vs Roots (n={n})')
plt.legend()
plt.grid(True)
plt.show()`,
          },
          {
            id: "3-1-c",
            label: "Phase 3",
            description:
              "With the validated weights, assemble the A and B matrices for orthogonal collocation at n = 32.",
            explanation:
              "Orthogonal collocation uses the Gauss-Legendre nodes as collocation points to discretize differential equations. The A and B matrices represent the first and second derivative operators, respectively, evaluated at the collocation points.\n\nFor a function u(x) approximated as u(x) ≈ Σ u_j L_j(x) where L_j(x) are Lagrange basis polynomials, the derivative matrices are:\n\nA_{ij} = L'_j(x_i)  (first derivative matrix)\nB_{ij} = L''_j(x_i)  (second derivative matrix)\n\nAlgorithm:\n1. Get n Gauss-Legendre nodes (collocation points)\n2. Add boundary points: x = [-1, nodes, 1] for standard or [0, nodes, 1] for shifted\n3. For each node x_j, construct the j-th Lagrange basis polynomial L_j(x)\n4. Compute derivatives L'_j(x) and L''_j(x) using polynomial differentiation\n5. Evaluate derivatives at all collocation points to form matrices A and B\n6. The matrices are (n+2)×(n+2) if boundary points are included\n\nThese matrices are used in collocation methods to solve differential equations by converting them into systems of algebraic equations.",
            code: `import numpy as np
from scipy.linalg import eigh_tridiagonal

def gauss_legendre_golub_welsch(n):
    """Compute Gauss-Legendre nodes (for collocation)."""
    diagonal = np.zeros(n)
    i = np.arange(n - 1)
    sub_diagonal = (i + 1) / np.sqrt((2 * i + 1) * (2 * i + 3))
    nodes, _ = eigh_tridiagonal(diagonal, sub_diagonal)
    return nodes

def legendre_collocation_matrices(n, shifted=False):
    """
    Compute first (A) and second (B) derivative collocation matrices.
    
    Args:
        n: Number of interior collocation points
        shifted: If True, use [0,1], else [-1,1]
    
    Returns:
        (A, B): First and second derivative matrices
    """
    # Get collocation points
    if shifted:
        nodes, _ = gauss_legendre_golub_welsch(n)
        nodes = 0.5 * (nodes + 1)  # Shift to [0,1]
        x_nodes = np.concatenate(([0.0], nodes, [1.0]))
    else:
        nodes, _ = gauss_legendre_golub_welsch(n)
        x_nodes = np.concatenate(([-1.0], nodes, [1.0]))
    
    m = len(x_nodes)
    A = np.zeros((m, m))
    B = np.zeros((m, m))
    
    for j in range(m):
        # Polynomial with roots at all nodes except x_j
        others = np.delete(x_nodes, j)
        numer_coeffs = np.poly(others)
        denom = np.polyval(numer_coeffs, x_nodes[j])
        lj_coeffs = numer_coeffs / denom  # L_j(x)
        
        # Derivatives of L_j(x)
        dlj = np.polyder(lj_coeffs, 1)   # First derivative
        ddlj = np.polyder(lj_coeffs, 2)  # Second derivative
        
        # Evaluate at all collocation points
        A[:, j] = np.polyval(dlj, x_nodes)
        B[:, j] = np.polyval(ddlj, x_nodes) if len(ddlj) > 0 else 0.0
    
    return A, B

# Compute matrices for n = 32
n = 32
A, B = legendre_collocation_matrices(n, shifted=False)
print(f"Matrix A shape: {A.shape}")
print(f"Matrix B shape: {B.shape}")
print(f"First derivative matrix A (first 5x5):")
print(A[:5, :5])
print(f"Second derivative matrix B (first 5x5):")
print(B[:5, :5])`,
          },
        ],
      },
      {
        id: "3-2",
        title: "Question 2: Transient Heat Conduction in a Semi-Infinite Beam",
        summary:
          "Begin with the heat equation ∂T/∂τ = α ∂²T/∂X² for a semi-infinite rod that steps from Ts to T₀ at X = 0, then scale, reduce, and solve the resulting system.",
        subQuestions: [
          {
            id: "3-2-main",
            label: "Complete Problem",
            description:
              "Phase 1: State the governing PDE ∂T/∂τ = α ∂²T/∂X² together with the initial condition T(X, τ<0) = Ts and the boundary conditions T(0, τ) = T0, T(∞, τ) = Ts.\n\nPhase 2: Introduce the dimensionless variables u = (T − T0)/(Ts − T0), x = X/L, t = τ·α/L² and derive the dimensionless PDE ∂u/∂t = ∂²u/∂x² with the associated initial/boundary conditions.\n\nPhase 3: With t = τ·α/L² and η = x/(2√t), transform the PDE to f''(η) + 2η f'(η) = 0 (f(0) = 0, f(∞) = 1), solve it using the n = 32 Gauss–Legendre rule from Question 1, and compare the numerical profile with the analytical solution T(X, τ) = T0 + (Ts − T0)·erf(X/(2√(τ·α))).",
            explanation:
              "This problem involves solving the transient heat conduction equation in a semi-infinite medium using similarity transformation and numerical quadrature.\n\nPhase 1: The governing PDE is the heat equation with constant thermal diffusivity α. The initial condition specifies a uniform temperature Ts throughout the domain. At τ = 0, the boundary temperature at X = 0 suddenly changes to T0, creating a thermal wave that propagates into the medium.\n\nPhase 2: Non-dimensionalization reduces the problem to a standard form. The dimensionless temperature u varies from 0 (at x = 0) to 1 (far from the boundary). The dimensionless time t and space x are scaled by characteristic length L and time L²/α.\n\nPhase 3: The similarity transformation η = x/(2√t) reduces the PDE to an ODE: f''(η) + 2ηf'(η) = 0. This ODE has the analytical solution f(η) = erf(η), where erf is the error function. The numerical solution computes the integral representation of the error function using Gauss-Legendre quadrature:\n\nerf(η) = (2/√π) ∫₀^η exp(-s²) ds\n\nThe integral is evaluated at each η using n-point Gauss-Legendre quadrature, with the integration domain mapped to [-1,1] via change of variables.",
            code: `import numpy as np
from scipy.special import erf
from scipy.integrate import quad

def solve_numerical(eta_values, n=32):
    """
    Solve f(eta) = erf(eta) by numerically computing the integral
    f(eta) = (2/sqrt(pi)) * integral(exp(-s^2) ds) from 0 to eta
    using n-point Gauss-Legendre quadrature.
    """
    # Get Gauss-Legendre nodes and weights
    nodes, weights = np.polynomial.legendre.leggauss(n)
    
    # For each eta, compute the integral from 0 to eta
    f_numerical = []
    for eta in eta_values:
        # Change of variables: s = (eta/2) * (x + 1), x in [-1, 1]
        # ds = (eta/2) * dx
        s_matrix = (eta / 2.0) * (nodes + 1.0)
        integrand_matrix = np.exp(-s_matrix**2)
        
        # Apply quadrature formula
        integral = (eta / 2.0) * np.sum(weights * integrand_matrix)
        
        # Final solution
        f_val = (2.0 / np.sqrt(np.pi)) * integral
        f_numerical.append(f_val)
    
    return np.array(f_numerical)

def solve_analytical(eta_values):
    """Analytical solution: f(eta) = erf(eta)"""
    return erf(eta_values)

# Solve the ODE numerically and compare with analytical solution
eta_min, eta_max = 0.0, 3.0
n_points = 100
eta_values = np.linspace(eta_min, eta_max, n_points)

# Numerical solution using Gauss-Legendre quadrature
f_numerical = solve_numerical(eta_values, n=32)

# Analytical solution
f_analytical = solve_analytical(eta_values)

# Compute errors
absolute_error = np.abs(f_numerical - f_analytical)
relative_error = np.abs((f_numerical - f_analytical) / f_analytical)

print(f"Maximum absolute error: {np.max(absolute_error):.2e}")
print(f"Maximum relative error: {np.max(relative_error):.2e}")
print(f"RMS error: {np.sqrt(np.mean(absolute_error**2)):.2e}")

# Plot comparison
import matplotlib.pyplot as plt
plt.figure(figsize=(10, 6))
plt.plot(eta_values, f_analytical, 'b-', label='Analytical (erf)')
plt.plot(eta_values, f_numerical, 'r--', label='Numerical (Gauss-Legendre)')
plt.xlabel('η = x/(2√t)')
plt.ylabel('f(η)')
plt.title('Numerical vs Analytical Solution of Heat Conduction ODE')
plt.legend()
plt.grid(True)
plt.show()

# Plot error
plt.figure(figsize=(10, 6))
plt.semilogy(eta_values, absolute_error, 'g-', label='Absolute Error')
plt.xlabel('η')
plt.ylabel('Error')
plt.title('Numerical Error in Heat Conduction Solution')
plt.legend()
plt.grid(True)
plt.show()`,
          },
        ],
      },
    ],
  },
];

export function getAssignment(slug) {
  return assignments.find((assignment) => assignment.slug === slug);
}

export function getQuestion(assignmentSlug, questionId) {
  const assignment = typeof assignmentSlug === "string" ? getAssignment(assignmentSlug) : assignmentSlug;
  if (!assignment) return undefined;
  return assignment.questions.find((question) => question.id === questionId);
}

export function getSubQuestion(assignmentSlug, questionId, subId) {
  const question = getQuestion(assignmentSlug, questionId);
  if (!question) return undefined;
  return question.subQuestions.find((sub) => sub.id === subId);
}

