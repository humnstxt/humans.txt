# Django: add this to your project's urls.py.
from django.urls import path

from .views import humans_txt

urlpatterns = [
    path("humans.txt", humans_txt),
]
