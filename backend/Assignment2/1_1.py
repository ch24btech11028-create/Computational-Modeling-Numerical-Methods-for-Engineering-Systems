import sys
from dataclasses import dataclass

# Allow conversion of very large integers to strings when summing digits.
sys.set_int_max_str_digits(20_000_000)


@dataclass
class HarshadResult:
    """Metadata describing a factorial that fails the Harshad test."""

    n: int
    digit_sum: int
    digit_length: int
    leading_digits: str
    trailing_digits: str

    @property
    def preview(self) -> str:
        """Human friendly preview of the factorial value."""
        if self.digit_length <= 50:
            return f"{self.leading_digits}"
        return f"{self.leading_digits}…{self.trailing_digits}"

    def as_dict(self) -> dict:
        return {
            "n": self.n,
            "digitSum": self.digit_sum,
            "digitLength": self.digit_length,
            "leadingDigits": self.leading_digits,
            "trailingDigits": self.trailing_digits,
            "preview": self.preview,
        }


def _analyse_number(value: int, n: int) -> HarshadResult | None:
    """Return Harshad metadata if the number fails the Harshad test."""
    digits = str(value)
    digit_sum = sum(int(char) for char in digits)

    if digit_sum == 0:
        return HarshadResult(
            n=n,
            digit_sum=digit_sum,
            digit_length=len(digits),
            leading_digits=digits[:25],
            trailing_digits=digits[-25:],
        )

    if value % digit_sum == 0:
        return None

    if value % digit_sum == 0:
        return None

    return HarshadResult(
        n=n,
        digit_sum=digit_sum,
        digit_length=len(digits),
        leading_digits=digits[:25],
        trailing_digits=digits[-25:],
    )


def collect_non_harshad_factorials(start: int, end: int) -> list[HarshadResult]:
    """
    Iterate through factorials between start! and end! and capture every factorial
    that fails the Harshad test.
    """
    if end < start:
        raise ValueError("End of range must be greater than or equal to the start.")

    if end < 1:
        raise ValueError("Factorials are defined for positive integers. Provide end >= 1.")

    start = max(start, 1)

    non_harshad: list[HarshadResult] = []

    # Compute start! once.
    factorial_value = 1
    for i in range(2, start + 1):
        factorial_value *= i

    checked_range = range(start, end + 1)

    for index, n in enumerate(checked_range):
        if n > start or (start == 1 and index > 0):
            factorial_value *= n

        analysis = _analyse_number(factorial_value, n)
        if analysis is not None:
            non_harshad.append(analysis)

    return non_harshad


def summarise_range(start: int, end: int) -> dict:
    """Utility used by the API layer & CLI to format response payloads."""
    if start > end:
        start, end = end, start

    non_harshad = collect_non_harshad_factorials(start, end)
    checked = max(0, end - max(start, 1) + 1)

    if not non_harshad:
        return {
            "start": start,
            "end": end,
            "checked": checked,
            "message": "Every factorial within the supplied range is a Harshad number.",
            "firstNonHarshad": None,
            "nonHarshadFactorials": [],
            "totalNonHarshad": 0,
        }

    first = non_harshad[0]
    return {
        "start": start,
        "end": end,
        "checked": checked,
        "message": f"Identified {len(non_harshad)} factorials that fail the Harshad test.",
        "firstNonHarshad": first.as_dict(),
        "nonHarshadFactorials": [item.as_dict() for item in non_harshad],
        "totalNonHarshad": len(non_harshad),
    }


if __name__ == "__main__":
    import argparse
    import json

    parser = argparse.ArgumentParser(
        description="Locate the first factorial that is not a Harshad number within a given range."
    )
    parser.add_argument("start", type=int, help="Starting integer for the factorial range (inclusive).")
    parser.add_argument("end", type=int, help="Final integer for the factorial range (inclusive).")

    args = parser.parse_args()

    summary = summarise_range(args.start, args.end)
    print(json.dumps(summary, indent=2))