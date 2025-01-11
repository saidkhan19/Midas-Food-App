from django.urls import path

from .views import HomepageView, MealListView

urlpatterns = [
    path("homepage/", HomepageView.as_view(), name='homepage'),
    path("menu/<str:menu>/", MealListView.as_view(), name='meal-list'),
]
