from django.db import models

# 1. Define Category FIRST
class Category(models.Model):
    name = models.CharField(max_length=100)
    icon = models.CharField(max_length=10, blank=True, null=True)

    def __str__(self):
        return self.name

# 2. Define Product SECOND (Now it knows what 'Category' is)
class Product(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.URLField(max_length=500, blank=True, null=True)
    
    # Your new unit field:
    unit = models.CharField(max_length=20, blank=True, null=True, help_text="e.g. kg, L, dozen")
    
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products')
    location = models.CharField(max_length=100)
    stock_quantity = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name