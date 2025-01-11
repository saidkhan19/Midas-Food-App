import json
from django.conf import settings
from django.core.management.base import BaseCommand
from django.db import transaction
from django.core.files import File
from meals.models import Menu, Meal, MealType


class Command(BaseCommand):
    help = 'Load initial menu and meal data from JSON files'

    def handle(self, *args, **kwargs):
        setup_data_dir = settings.BASE_DIR / 'setup_data'
        menus_file = setup_data_dir / 'menus.json'
        meals_file = setup_data_dir / 'meals.json'
        images_dir = setup_data_dir / 'images'

        try:
            with open(menus_file, 'r', encoding='utf-8') as f:
                menus = json.load(f)

            with open(meals_file, 'r', encoding='utf-8') as f:
                meal_data = json.load(f)

            # Use transaction.atomic to ensure all operations succeed or none do
            with transaction.atomic():
                # First, create all menus and store their IDs
                menu_mapping = {}
                for menu_obj in menus:
                    menu = Menu.objects.create(
                        name=menu_obj['name'], slug=menu_obj['slug']
                    )
                    menu_mapping[menu_obj['name']] = menu

                # Then create all meals with their associated menus and images
                for meal in meal_data:
                    menu = menu_mapping.get(meal['menu'])
                    if not menu:
                        raise ValueError(
                            f"Menu '{meal['menu']}' not found for meal '{meal['name']}'")

                    # Handle image file
                    image_path = None
                    if 'image' in meal and meal['image']:
                        full_image_path = images_dir / meal['image']
                        if not full_image_path.exists():
                            raise ValueError(
                                f"Image file not found: {full_image_path}"
                            )
                        image_path = full_image_path

                    # Create meal instance
                    meal_instance = Meal(
                        name=meal['name'],
                        menu=menu,
                        description=meal['description']
                    )

                    # If we have an image, attach it
                    if image_path:
                        with open(image_path, 'rb') as img_file:
                            meal_instance.image.save(
                                image_path.name,
                                File(img_file),
                                save=True
                            )
                    else:
                        meal_instance.save()

                    # Create meal types for this meal
                    for meal_type in meal['types']:
                        MealType.objects.create(
                            meal=meal_instance,
                            description=meal_type['description'],
                            price=meal_type['price'],
                            weight=meal_type['weight']
                        )

            self.stdout.write(self.style.SUCCESS(
                'Successfully loaded all menu and meal data'))

        except FileNotFoundError as e:
            self.stdout.write(self.style.ERROR(f'File not found: {str(e)}'))
            self.stdout.write(self.style.ERROR(
                'Make sure your files are in the setup_data directory:'))
            self.stdout.write(self.style.ERROR(f'- {menus_file}'))
            self.stdout.write(self.style.ERROR(f'- {meals_file}'))
            self.stdout.write(self.style.ERROR(
                f'- {images_dir}/[image files]'))
        except json.JSONDecodeError as e:
            self.stdout.write(self.style.ERROR(
                f'Invalid JSON format: {str(e)}'))
        except ValueError as e:
            self.stdout.write(self.style.ERROR(str(e)))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'An error occurred: {str(e)}'))
