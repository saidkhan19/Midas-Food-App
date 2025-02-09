from datetime import datetime

from django.db.models import Count
from django.core.cache import cache
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.exceptions import ValidationError
from rest_framework.mixins import ListModelMixin
from rest_framework import status
from rest_framework import generics

from .models import Menu, Meal, FeaturedMeal, PromoCode
from .serializers import (
    MealSerializer,
    MealDetailSerializer,
    FeaturedMealSerializer,
    MealItemSerializer,
    PromoCodeSerializer,
)


class HomepageView(APIView):
    def get(self, request):
        try:
            limit = min(
                max(1, int(request.query_params.get('popular_limit', 6))),
                12
            )
        except ValueError:
            limit = 6

        cache_key = f'homepage_data_limit_{limit}'
        cached_data = cache.get(cache_key)

        if cached_data:
            return Response(cached_data)

        # Get latest featured meals and popular meals
        featured_meals = FeaturedMeal.objects.filter(is_active=True).first()
        popular_meals = Meal.objects.filter(
            is_active=True
        ).prefetch_related(
            'meal_types'
        ).annotate(
            order_count=Count('meal_types__order_lines')
        ).order_by('-order_count')[:limit]

        response_data = {
            'popular_meals': MealSerializer(popular_meals, many=True, context={'request': request}).data,
            'featured_meals': FeaturedMealSerializer(featured_meals, context={'request': request}).data if featured_meals else None
        }

        cache.set(cache_key, response_data, 3600)

        return Response(response_data)


class MealListView(generics.ListAPIView):
    serializer_class = MealSerializer

    def list(self, request, *args, **kwargs):
        menu = self.kwargs.get('menu')
        if not Menu.objects.filter(slug=menu).exists():
            raise ValidationError(detail="Invalid menu name.")
        return super().list(request, *args, **kwargs)

    def get_queryset(self):
        menu = self.kwargs.get('menu')
        return Meal.objects.filter(menu__slug=menu).prefetch_related('meal_types')


class PromotionsListView(generics.ListAPIView):
    serializer_class = MealSerializer
    queryset = Meal.objects.filter(
        meal_types__discount__isnull=False).prefetch_related('meal_types').distinct()


class MealItemListView(generics.ListAPIView):
    serializer_class = MealItemSerializer
    queryset = Meal.objects.all().prefetch_related('meal_types')


class MealDetailView(generics.RetrieveAPIView):
    serializer_class = MealDetailSerializer

    def get_queryset(self):
        menu = self.kwargs.get('menu')
        return Meal.objects.filter(menu__slug=menu).prefetch_related('meal_types')


class SelectedMealView(ListModelMixin, generics.GenericAPIView):
    serializer_class = MealSerializer

    def post(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)

    def get_queryset(self):
        product_ids = self.request.data.get('product_ids', [])
        return Meal.objects.filter(meal_types__id__in=product_ids).prefetch_related('meal_types').distinct()


class RetrievePromocode(APIView):
    def post(self, request):
        promocode_value = self.request.data.get("promocode", "")
        promocode = PromoCode.objects.filter(value=promocode_value).first()

        if not promocode or not self.is_valid(promocode):
            return Response({"error": "Промокод не существует."}, status=status.HTTP_404_NOT_FOUND)

        serializer = PromoCodeSerializer(
            promocode, context={'request': request}
        )

        return Response(serializer.data)

    def is_valid(self, promocode: PromoCode):
        if not promocode.is_active:
            return False

        timezone = promocode.valid_until.tzinfo
        present = datetime.now(timezone)

        return promocode.valid_until >= present
