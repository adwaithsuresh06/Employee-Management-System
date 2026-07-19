from django.urls import path
from . import views

urlpatterns = [

    path('', views.user_login, name='login'),

    path('home/', views.home, name='home'),

    path(
        'employees/',
        views.employee_list,
        name='employee_list'
    ),

    path(
        'add/',
        views.add_employee,
        name='add_employee'
    ),

    path('admin-login/', views.admin_login_page, name='admin_login_page'),
]