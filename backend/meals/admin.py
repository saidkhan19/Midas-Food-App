from django.contrib import admin
from .models import (
    Menu,
    Meal,
    MealType,
    Discount,
    PromoCode,
    FeaturedMeal,
    OrderStatus,
    Order,
    OrderLine
)

admin.site.site_header = "Midas Food App"
admin.site.site_title = "Administration"


class OrderlineInline(admin.TabularInline):
    model = OrderLine


class OrderAdmin(admin.ModelAdmin):
    inlines = [
        OrderlineInline,
    ]
    list_display = ['__str__', 'total_amount', 'status']


admin.site.register(Menu)
admin.site.register(Meal)
admin.site.register(MealType)
admin.site.register(Discount)
admin.site.register(PromoCode)
admin.site.register(FeaturedMeal)
admin.site.register(OrderStatus)
admin.site.register(Order, OrderAdmin)
