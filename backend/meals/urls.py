from django.urls import path

from .views import (
    HomepageView,
    MealListView,
    PromotionsListView,
    MealDetailView,
    MealItemListView,
    SelectedMealView,
    RetrievePromocode,
)

urlpatterns = [
    path("homepage/", HomepageView.as_view(), name='homepage'),
    path("menu/items/", MealItemListView.as_view(), name="menu-items"),
    path("menu/promotions/", PromotionsListView.as_view(), name="promotions"),
    path("menu/<str:menu>/", MealListView.as_view(), name='meal-list'),
    path("menu/<str:menu>/<int:pk>/",
         MealDetailView.as_view(), name="meal-detail"),
    path('selected-meals/', SelectedMealView.as_view(), name='selected-meals'),
    path('promocode/', RetrievePromocode.as_view(), name='promocode'),
]
