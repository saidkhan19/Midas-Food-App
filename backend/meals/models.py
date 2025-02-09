from decimal import Decimal

from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator, MaxValueValidator, MinLengthValidator

from .utils import generate_promocode


class Menu(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class Meal(models.Model):
    menu = models.ForeignKey(
        Menu, on_delete=models.CASCADE, related_name='meals')
    name = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='meals/', default='meals/default.jpg')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class Discount(models.Model):
    percent = models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    name = models.CharField(max_length=100)
    is_active = models.BooleanField(default=True)
    valid_from = models.DateTimeField()
    valid_until = models.DateTimeField()

    def __str__(self):
        return f"{self.name} ({self.percent}%)"


class MealType(models.Model):
    meal = models.ForeignKey(
        Meal, on_delete=models.CASCADE, related_name='meal_types')
    description = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    discount = models.ForeignKey(
        Discount,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='meal_types'
    )
    weight = models.PositiveIntegerField(help_text="Weight in grams")
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.meal.name} - {self.description}"

    @property
    def final_price(self):
        if self.discount and self.discount.is_active:
            return self.price * Decimal(1 - self.discount.percent / 100)
        return self.price


class FeaturedMeal(models.Model):
    main = models.ForeignKey(
        Meal, on_delete=models.CASCADE, related_name='+')
    secondary = models.ForeignKey(
        Meal, on_delete=models.CASCADE, related_name='+')
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['-id']

    def __str__(self):
        return f"Featured: {self.main.name} (main) & {self.secondary.name} (secondary)"


class PromoCode(models.Model):
    value = models.CharField(
        max_length=50,
        unique=True,
        default=generate_promocode,
        validators=[MinLengthValidator(4)]
    )
    discount = models.ForeignKey(
        Discount,
        on_delete=models.CASCADE,
        related_name='promocodes'
    )
    is_active = models.BooleanField(default=True)
    valid_from = models.DateTimeField()
    valid_until = models.DateTimeField()

    def __str__(self):
        return self.value


class OrderStatus(models.Model):
    name = models.CharField(max_length=50, unique=True)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name_plural = "Order statuses"

    def __str__(self):
        return self.name


class Order(models.Model):
    customer = models.ForeignKey(
        User, on_delete=models.PROTECT, related_name='orders')
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.ForeignKey(OrderStatus, on_delete=models.PROTECT)
    promocode = models.ForeignKey(
        PromoCode,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order #{self.id} by {self.customer.username}"


class OrderLine(models.Model):
    order = models.ForeignKey(
        Order, on_delete=models.CASCADE, related_name='order_lines')
    meal_type = models.ForeignKey(
        MealType, on_delete=models.PROTECT, related_name='order_lines')
    quantity = models.PositiveIntegerField(validators=[MinValueValidator(1)])
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    applied_discount = models.ForeignKey(
        Discount,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        help_text="Snapshot of the discount applied at time of purchase"
    )
    original_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        help_text="Original price before discount"
    )

    def __str__(self):
        return f"{self.quantity}x {self.meal_type} (Order #{self.order.id})"

    def save(self, *args, **kwargs):
        if not self.original_price:
            self.original_price = self.meal_type.price
        if not self.applied_discount and self.meal_type.discount:
            self.applied_discount = self.meal_type.discount
        if not self.unit_price:
            self.unit_price = self.meal_type.final_price
        super().save(*args, **kwargs)
