from django.shortcuts import render,redirect
from .models import Detail, Skill, Story, Project, Blog, Enquiry,User
# Create your views here.

def index(request,slug):
    user = User.objects.get(slug=slug)
    detail = Detail.objects.get(user = user)
    skills = Skill.objects.filter(user = user)
    storys = Story.objects.filter(user = user)
    projects = Project.objects.filter(user = user)
    blogs = Blog.objects.filter(user = user)

    context = {
        'user':user,
        'detail':detail,
        'skills':skills,
        'storys':storys,
        'projects':projects,
        'blogs':blogs,
    }
    return render (request,'index.html',context)


def submit_form(request):

    if request.method == "POST":
        first_name = request.POST['first_name']
        last_name = request.POST['last_name']
        email = request.POST['email']
        subject = request.POST['subject']
        message = request.POST['message']

        Enquiry.objects.create(
            first_name = first_name,
            last_name = last_name,
            email = email,
            subject = subject,
            message=message,
        )

        user_slug = request.POST['user_slug']

        return redirect('index',slug=user_slug)
    return redirect('/')


def blog(request,pk):

    blog = Blog.objects.get(pk=pk)

    context={
        'blog':blog
    }
    
    return render(request,'blog_detail.html',context)