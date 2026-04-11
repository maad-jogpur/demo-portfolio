from django.urls import path
from . import views


urlpatterns = [
    path('submit_form/',views.submit_form, name='submit_form'),
    path('creator/<slug:slug>/',views.index,name='index'),
    path('blogs/<int:pk>',views.blog,name='blog'),
]
