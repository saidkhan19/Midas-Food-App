import json
from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import transaction
from django.core.files import File
from django.contrib.auth.models import User
from meals.models import Order, OrderLine, OrderStatus, Meal


class Command(BaseCommand):
    help = 'Load initial menu and meal data from JSON files'

    def handle(self, *args, **kwargs):
        try:
            # Use transaction.atomic to ensure all operations succeed or none do
            with transaction.atomic():
                user = User.objects.get(id=1)
                status_fulfilled = OrderStatus.objects.get(name="fulfilled")

                meals = Meal.objects.prefetch_related('meal_types')[:20]

                for meal in meals:
                    order_instance = Order(
                        customer=user, status=status_fulfilled, total_amount=0
                    )
                    order_instance.save()

                    orderline_instance = OrderLine(
                        order=order_instance, meal_type=meal.meal_types.first(), quantity=1
                    )
                    orderline_instance.save()

                    order_instance.total_amount = orderline_instance.unit_price
                    order_instance.save()

            self.stdout.write(self.style.SUCCESS(
                'Successfully loaded order data.'))

        except User.DoesNotExist:
            self.stdout.write(self.style.ERROR(
                "User does not exist. Make sure you created a superuser account."
            ))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'An error occurred: {str(e)}'))
