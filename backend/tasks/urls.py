from django.urls import path
from .views import getTasksView, createTasksView, taskDetailView, taskCountView

urlpatterns = [
    path("create/", createTasksView.as_view()),
    path("get/", getTasksView.as_view()),
    path("taskDetail/<int:pk>/", taskDetailView.as_view()),
    path("taskCount/", taskCountView.as_view()),
]
