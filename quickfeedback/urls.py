from django.contrib import admin
from django.urls import path, include
from core.views import TopRatedView,
from core.views import TopRatedView, TrendingView 

urlpatterns = [
    path("admin/", admin.site.urls),

    # Core API
    path("api/", include("core.urls")),

    # Auth API
    path("api/auth/", include("core.auth_urls")),
    path('analytics/top-rated/', TopRatedView.as_view()),
    path('analytics/trending/', TrendingView.as_view()),
]
