from django.contrib import admin
from .models import Detail, Skill, Story, Project, Blog, Enquiry,User

# Get the original method first to avoid recursion/super errors
original_get_app_list = admin.AdminSite.get_app_list

def get_app_list_patch(self, request, app_label=None):
    # Call the original stored method
    app_list = original_get_app_list(self, request, app_label)

    ordering = {
        "Detail": 1,
        "Skill": 2,
        "Story": 3,
        "Project": 4,
        "Blog": 5,
        "Enquiry": 6,
    }

    for app in app_list:
        if app['app_label'] == 'details':
            app['models'].sort(key=lambda x: ordering.get(x['object_name'], 99))
            
    return app_list

# Apply the patch
admin.AdminSite.get_app_list = get_app_list_patch

# Register as normal

admin.site.register(User)
admin.site.register(Detail)
admin.site.register(Skill)
admin.site.register(Story)
admin.site.register(Project)
admin.site.register(Blog)
admin.site.register(Enquiry)