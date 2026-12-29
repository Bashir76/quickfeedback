    from django.urls import path
    from .views import CategoryListCreateView, ItemListCreateView, ItemDetailView, FeedbackCreateView, TopRatedView, TrendingView

    urlpatterns = [
        path("categories/", CategoryListCreateView.as_view()),
        path("items/", ItemListCreateView.as_view()),
        path("items/<int:pk>/", ItemDetailView.as_view()),
        path("items/<int:item_id>/feedback/", FeedbackCreateView.as_view()),
        path("analytics/top-rated/", TopRatedView.as_view()),
        path("analytics/trending/", TrendingView.as_view()),
    ]