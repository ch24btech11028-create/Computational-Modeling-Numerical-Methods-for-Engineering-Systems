from importlib import util as importlib_util
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, validator

MODULE_PATH_Q1A = Path(__file__).parent / "Assignment2" / "1_1.py"
SPEC_Q1A = importlib_util.spec_from_file_location("assignment2_q1_part_a", MODULE_PATH_Q1A)
MODULE_Q1A = importlib_util.module_from_spec(SPEC_Q1A)
if SPEC_Q1A and SPEC_Q1A.loader:
    SPEC_Q1A.loader.exec_module(MODULE_Q1A)
else:
    raise ImportError("Unable to load Assignment2/1_1.py module.")

MODULE_PATH_Q1B = Path(__file__).parent / "Assignment2" / "1_2.py"
SPEC_Q1B = importlib_util.spec_from_file_location("assignment2_q1_part_b", MODULE_PATH_Q1B)
MODULE_Q1B = importlib_util.module_from_spec(SPEC_Q1B)
if SPEC_Q1B and SPEC_Q1B.loader:
    SPEC_Q1B.loader.exec_module(MODULE_Q1B)
else:
    raise ImportError("Unable to load Assignment2/1_2.py module.")

MODULE_PATH_Q2A = Path(__file__).parent / "Assignment2" / "2_1.py"
SPEC_Q2A = importlib_util.spec_from_file_location("assignment2_q2_part_a", MODULE_PATH_Q2A)
MODULE_Q2A = importlib_util.module_from_spec(SPEC_Q2A)
if SPEC_Q2A and SPEC_Q2A.loader:
    SPEC_Q2A.loader.exec_module(MODULE_Q2A)
else:
    raise ImportError("Unable to load Assignment2/2_1.py module.")

MODULE_PATH_Q2B = Path(__file__).parent / "Assignment2" / "2_2.py"
SPEC_Q2B = importlib_util.spec_from_file_location("assignment2_q2_part_b", MODULE_PATH_Q2B)
MODULE_Q2B = importlib_util.module_from_spec(SPEC_Q2B)
if SPEC_Q2B and SPEC_Q2B.loader:
    SPEC_Q2B.loader.exec_module(MODULE_Q2B)
else:
    raise ImportError("Unable to load Assignment2/2_2.py module.")

MODULE_PATH_Q2C = Path(__file__).parent / "Assignment2" / "2_3.py"
SPEC_Q2C = importlib_util.spec_from_file_location("assignment2_q2_part_c", MODULE_PATH_Q2C)
MODULE_Q2C = importlib_util.module_from_spec(SPEC_Q2C)
if SPEC_Q2C and SPEC_Q2C.loader:
    SPEC_Q2C.loader.exec_module(MODULE_Q2C)
else:
    raise ImportError("Unable to load Assignment2/2_3.py module.")

MODULE_PATH_Q2D = Path(__file__).parent / "Assignment2" / "2_4.py"
SPEC_Q2D = importlib_util.spec_from_file_location("assignment2_q2_part_d", MODULE_PATH_Q2D)
MODULE_Q2D = importlib_util.module_from_spec(SPEC_Q2D)
if SPEC_Q2D and SPEC_Q2D.loader:
    SPEC_Q2D.loader.exec_module(MODULE_Q2D)
else:
    raise ImportError("Unable to load Assignment2/2_4.py module.")

MODULE_PATH_Q2E = Path(__file__).parent / "Assignment2" / "2_5.py"
SPEC_Q2E = importlib_util.spec_from_file_location("assignment2_q2_part_e", MODULE_PATH_Q2E)
MODULE_Q2E = importlib_util.module_from_spec(SPEC_Q2E)
if SPEC_Q2E and SPEC_Q2E.loader:
    SPEC_Q2E.loader.exec_module(MODULE_Q2E)
else:
    raise ImportError("Unable to load Assignment2/2_5.py module.")

MODULE_PATH_Q3A = Path(__file__).parent / "Assignment3" / "1_1.py"
SPEC_Q3A = importlib_util.spec_from_file_location("assignment3_q1_part_a", MODULE_PATH_Q3A)
MODULE_Q3A = importlib_util.module_from_spec(SPEC_Q3A)
if SPEC_Q3A and SPEC_Q3A.loader:
    SPEC_Q3A.loader.exec_module(MODULE_Q3A)
else:
    raise ImportError("Unable to load Assignment3/1_1.py module.")

MODULE_PATH_Q3B = Path(__file__).parent / "Assignment3" / "1_2.py"
SPEC_Q3B = importlib_util.spec_from_file_location("assignment3_q1_part_b", MODULE_PATH_Q3B)
MODULE_Q3B = importlib_util.module_from_spec(SPEC_Q3B)
if SPEC_Q3B and SPEC_Q3B.loader:
    SPEC_Q3B.loader.exec_module(MODULE_Q3B)
else:
    raise ImportError("Unable to load Assignment3/1_2.py module.")

MODULE_PATH_Q3C = Path(__file__).parent / "Assignment3" / "1_3.py"
SPEC_Q3C = importlib_util.spec_from_file_location("assignment3_q1_part_c", MODULE_PATH_Q3C)
MODULE_Q3C = importlib_util.module_from_spec(SPEC_Q3C)
if SPEC_Q3C and SPEC_Q3C.loader:
    SPEC_Q3C.loader.exec_module(MODULE_Q3C)
else:
    raise ImportError("Unable to load Assignment3/1_3.py module.")

MODULE_PATH_Q32 = Path(__file__).parent / "Assignment3" / "2.py"
SPEC_Q32 = importlib_util.spec_from_file_location("assignment3_q2", MODULE_PATH_Q32)
MODULE_Q32 = importlib_util.module_from_spec(SPEC_Q32)
if SPEC_Q32 and SPEC_Q32.loader:
    SPEC_Q32.loader.exec_module(MODULE_Q32)
else:
    raise ImportError("Unable to load Assignment3/2.py module.")

summarise_range = MODULE_Q1A.summarise_range
summarise_sequence = MODULE_Q1B.summarise_sequence
summarise_shifted_legendre = MODULE_Q2A.summarise_shifted_legendre
summarise_companion_matrix = MODULE_Q2B.summarise_companion_matrix
compare_shifted_legendre_roots = MODULE_Q2C.compare_shifted_legendre_roots
summarise_lu_solution = MODULE_Q2D.summarise_lu_solution
summarise_newton_raphson_roots = MODULE_Q2E.summarise_newton_raphson_roots
summarise_gauss_legendre_roots_weights = MODULE_Q3A.summarise_gauss_legendre_roots_weights
summarise_gauss_legendre_plot_data = MODULE_Q3B.summarise_gauss_legendre_plot_data
summarise_collocation_matrices = MODULE_Q3C.summarise_collocation_matrices
summarise_ode_solution = MODULE_Q32.summarise_ode_solution


class HarshadRange(BaseModel):
    start: int = Field(..., description="Starting integer for the factorial range (inclusive).")
    end: int = Field(..., description="Ending integer for the factorial range (inclusive).")

    @validator("start", "end")
    def validate_positive(cls, value: int) -> int:
        if value < 0:
            raise ValueError("Range bounds must be non-negative integers.")
        return value


class HarshadSequencePayload(BaseModel):
    length: int = Field(..., description="Number of consecutive Harshad numbers to locate.")
    start: int = Field(..., description="Integer to begin the search from.")

    @validator("length")
    def validate_length(cls, value: int) -> int:
        if value <= 0:
            raise ValueError("Length must be a positive integer.")
        if value > 20:
            raise ValueError("Runs of twenty or more consecutive Harshad numbers cannot exist.")
        return value

    @validator("start")
    def validate_start(cls, value: int) -> int:
        if value < 0:
            raise ValueError("Start value must be non-negative.")
        return value


class ShiftedLegendrePayload(BaseModel):
    order: int = Field(..., ge=0, description="Order N of the shifted Legendre polynomial.")
    x: float | None = Field(None, description="Optional evaluation point x in [0,1].")


class CompanionMatrixPayload(BaseModel):
    order: int = Field(..., gt=0, description="Order N of the shifted Legendre polynomial.")


class LuSolvePayload(BaseModel):
    order: int = Field(..., gt=0, description="Order N for solving Cx = b.")


class LuRootsComparisonPayload(BaseModel):
    order: int = Field(..., gt=0, description="Order N of the shifted Legendre polynomial.")


class CombinedAnalysisPayload(BaseModel):
    order: int = Field(..., gt=0, description="Order N of the shifted Legendre polynomial.")


class NewtonRaphsonRootsPayload(BaseModel):
    order: int = Field(..., gt=0, description="Order N of the shifted Legendre polynomial.")


class GaussLegendrePayload(BaseModel):
    order: int = Field(..., gt=0, description="Order n of the Gauss-Legendre polynomial.")
    shifted: bool = Field(False, description="If True, compute on [0,1], else on [-1,1].")


class OdeSolutionPayload(BaseModel):
    etaMin: float = Field(0.0, ge=0, description="Minimum eta value.")
    etaMax: float = Field(3.0, gt=0, description="Maximum eta value.")
    nPoints: int | None = Field(None, gt=1, le=1000, description="Number of evaluation points (optional, not used in collocation method).")
    nQuadrature: int = Field(32, gt=0, le=100, description="Number of Gauss-Legendre quadrature points.")


app = FastAPI(title="Numerical Methods Backend", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["health"])
def health_check() -> dict:
    return {"status": "ok"}


@app.post("/api/assignment2/q1/part-a", tags=["assignment-2"])
def assignment2_question1_part_a(range_payload: HarshadRange) -> dict:
    try:
        result = summarise_range(range_payload.start, range_payload.end)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment2/q2/part-b", tags=["assignment-2"])
def assignment2_question2_part_b(payload: CompanionMatrixPayload) -> dict:
    try:
        result = summarise_companion_matrix(payload.order)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment2/q2/part-c", tags=["assignment-2"])
def assignment2_question2_part_c(payload: LuRootsComparisonPayload) -> dict:
    try:
        result = compare_shifted_legendre_roots(payload.order)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment2/q2/part-d", tags=["assignment-2"])
def assignment2_question2_part_d(payload: LuSolvePayload) -> dict:
    try:
        result = summarise_lu_solution(payload.order)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment2/q1/part-b", tags=["assignment-2"])
def assignment2_question1_part_b(payload: HarshadSequencePayload) -> dict:
    try:
        result = summarise_sequence(payload.length, payload.start)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment2/q2/part-a", tags=["assignment-2"])
def assignment2_question2_part_a(payload: ShiftedLegendrePayload) -> dict:
    try:
        result = summarise_shifted_legendre(payload.order, payload.x)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment2/q2/part-e", tags=["assignment-2"])
def assignment2_question2_part_e(payload: NewtonRaphsonRootsPayload) -> dict:
    try:
        result = summarise_newton_raphson_roots(payload.order)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment2/q2/combined", tags=["assignment-2"])
def assignment2_question2_combined(payload: CombinedAnalysisPayload) -> dict:
    """
    Combined analysis for Assignment 2 Question 2.
    Returns results from all 5 parts: coefficients, companion matrix, LU roots, LU solution, and Newton-Raphson roots.
    """
    try:
        N = payload.order
        
        # Part A: Polynomial coefficients
        try:
            coeffs_result = summarise_shifted_legendre(N, None)
            part_a = {
                "order": N,
                "coefficients": coeffs_result.get("coefficients", []),
                "polynomial": coeffs_result.get("polynomial", ""),
                "message": f"Coefficients of shifted Legendre polynomial P*_{N}(x)",
            }
        except Exception as e:
            part_a = {"error": str(e)}
        
        # Part B: Companion matrix
        try:
            part_b = summarise_companion_matrix(N)
        except Exception as e:
            part_b = {"error": str(e)}
        
        # Part C: LU roots comparison
        try:
            part_c = compare_shifted_legendre_roots(N)
        except Exception as e:
            part_c = {"error": str(e)}
        
        # Part D: LU solution
        try:
            part_d = summarise_lu_solution(N)
        except Exception as e:
            part_d = {"error": str(e)}
        
        # Part E: Newton-Raphson roots
        try:
            part_e = summarise_newton_raphson_roots(N)
        except Exception as e:
            part_e = {"error": str(e)}
        
        return {
            "order": N,
            "message": f"Combined analysis for shifted Legendre polynomial of order {N}",
            "parts": {
                "part_a_coefficients": part_a,
                "part_b_companion_matrix": part_b,
                "part_c_lu_roots": part_c,
                "part_d_lu_solution": part_d,
                "part_e_newton_raphson": part_e,
            }
        }
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Internal error: {str(exc)}") from exc


@app.post("/api/assignment3/q1/part-a", tags=["assignment-3"])
def assignment3_question1_part_a(payload: GaussLegendrePayload) -> dict:
    try:
        result = summarise_gauss_legendre_roots_weights(payload.order, payload.shifted)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment3/q1/part-b", tags=["assignment-3"])
def assignment3_question1_part_b(payload: GaussLegendrePayload) -> dict:
    try:
        result = summarise_gauss_legendre_plot_data(payload.order, payload.shifted)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment3/q1/part-c", tags=["assignment-3"])
def assignment3_question1_part_c(payload: GaussLegendrePayload) -> dict:
    try:
        result = summarise_collocation_matrices(payload.order, payload.shifted)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result


@app.post("/api/assignment3/q2", tags=["assignment-3"])
def assignment3_question2(payload: OdeSolutionPayload) -> dict:
    try:
        # nPoints is optional and not used in collocation method, use default if not provided
        n_points = payload.nPoints if payload.nPoints is not None else 100
        result = summarise_ode_solution(payload.etaMin, payload.etaMax, n_points, payload.nQuadrature)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return result

