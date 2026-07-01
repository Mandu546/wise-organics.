from django.contrib import admin
from .models import Category, Product

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'icon')

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'location', 'unit', 'price', 'stock_quantity') # Added 'unit'
    list_filter = ('category', 'location')
    search_fields = ('name', 'location', 'unit') # Allows you to search by unit in the admin panel