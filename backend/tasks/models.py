from django.db import models

# Create your models here.
class Tasks(models.Model):
    class Priority(models.TextChoices):
        LOW = 'low', 'Low'
        MEDIUM = 'medium', 'Medium'
        HIGH = 'high', 'High'

    title= models.CharField(max_length=200)
    description=models.TextField(blank=True)
    completed = models.BooleanField(default=False)
    priority = models.CharField(
        max_length=10,
        choices=Priority.choices,
        default=Priority.LOW,  # Optional: sets a default value
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

 