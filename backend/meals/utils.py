import random
import string


def generate_promocode():
    """Generate a unique number for the model"""
    from .models import PromoCode

    max_attempts = 100  # Prevent infinite loop
    for _ in range(max_attempts):
        promocode = "".join(random.choices(string.ascii_uppercase, k=3))
        promocode += "".join(random.choices(string.digits, k=4))

        # Check if this number already exists
        if not PromoCode.objects.filter(value=promocode).exists():
            return promocode

    raise RuntimeError(
        f"Could not generate unique promocode after {max_attempts} attempts"
    )
