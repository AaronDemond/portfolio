from django.shortcuts import render
from django.views.decorators.http import require_safe

from .project_data import get_project, get_projects


def index(request):
    return render(request, 'index.html', {'projects': get_projects()})


def projects(request):
    return render(
        request,
        'projects.html',
        {
            'page_title': 'Projects',
            'projects': get_projects(),
        },
    )


def project_detail(request, project_id):
    project = get_project(project_id)
    return render(
        request,
        'project_detail.html',
        {
            'page_title': project.name,
            'project': project,
        },
    )


def privacy(request):
    return render(request, 'privacy.html', {'page_title': 'Privacy Policy'})


@require_safe
def contact(request):
    return render(request, 'contact.html', {'page_title': 'Contact'})


def sitemap(request):
    return render(request, 'sitemap.html', {'projects': get_projects()})
