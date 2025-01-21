from rest_framework import serializers

from .models import Meal, MealType, FeaturedMeal, Discount


class MealTypeSerializer(serializers.ModelSerializer):
    discount = serializers.SerializerMethodField()
    discount_amount = serializers.SerializerMethodField()

    class Meta:
        model = MealType
        fields = [
            'id',
            'description',
            'price',
            'weight',
            'final_price',
            'discount',
            'discount_amount'
        ]

    def get_discount(self, obj):
        return bool(obj.discount)

    def get_discount_amount(self, obj):
        return f"-{obj.discount.percent}%" if obj.discount else ""


class MealSerializer(serializers.ModelSerializer):
    meal_types = MealTypeSerializer(many=True, read_only=True)

    class Meta:
        model = Meal
        fields = ['id', 'name', 'description', 'image', 'meal_types']


class FeaturedMealSerializer(serializers.ModelSerializer):
    main = MealSerializer(read_only=True)
    secondary = MealSerializer(read_only=True)

    class Meta:
        model = FeaturedMeal
        fields = ['main', 'secondary']
