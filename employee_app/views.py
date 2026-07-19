from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login
from django.contrib.auth.decorators import login_required

from .models import Employee
from .forms import EmployeeForm
from django.shortcuts import redirect

def admin_login_page(request):
    # Log out the current Django authentication session
    from django.contrib.auth import logout
    logout(request)

    return redirect('/admin/login/')

def user_login(request):

    if request.method == 'POST':

        username = request.POST.get('username')
        password = request.POST.get('password')

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:
            login(request, user)
            return redirect('home')

        return render(
            request,
            'login.html',
            {'error': 'Invalid Username or Password'}
        )

    return render(request, 'login.html')


@login_required
def home(request):
    return render(request, 'index.html')


@login_required
def employee_list(request):

    employees = Employee.objects.all()

    return render(
        request,
        'employee_list.html',
        {'employees': employees}
    )


@login_required
def add_employee(request):

    if request.method == 'POST':

        form = EmployeeForm(request.POST)

        if form.is_valid():
            form.save()
            return redirect('employee_list')

    else:
        form = EmployeeForm()

    return render(
        request,
        'add_employee.html',
        {'form': form}

    )