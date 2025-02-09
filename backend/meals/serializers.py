from rest_framework import serializers

from .models import Meal, MealType, FeaturedMeal, PromoCode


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


class MealDetailSerializer(serializers.ModelSerializer):
    meal_types = MealTypeSerializer(many=True, read_only=True)
    menu = serializers.SlugField(source="menu.slug", read_only=True)

    class Meta:
        model = Meal
        fields = [
            'id',
            'name',
            'description',
            'image',
            'menu',
            'meal_types',
        ]


class MealSerializer(MealDetailSerializer):
    class Meta:
        model = Meal
        fields = ['id', 'name', 'description', 'image', 'menu', 'meal_types']


class MealItemSerializer(MealDetailSerializer):
    types = serializers.SerializerMethodField()

    class Meta:
        model = Meal
        fields = ['id', 'menu', 'name', 'types']

    def get_types(self, obj):
        return [t.description for t in obj.meal_types.all()]


class FeaturedMealSerializer(serializers.ModelSerializer):
    main = MealSerializer(read_only=True)
    secondary = MealSerializer(read_only=True)

    class Meta:
        model = FeaturedMeal
        fields = ['main', 'secondary']


class PromoCodeSerializer(serializers.ModelSerializer):
    discount = serializers.IntegerField(source="discount.percent")

    class Meta:
        model = PromoCode
        fields = ['value', 'discount']
