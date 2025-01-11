from rest_framework import serializers

from .models import Meal, MealType, FeaturedMeal


class MealTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = MealType
        fields = ['id', 'description', 'price', 'weight']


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
