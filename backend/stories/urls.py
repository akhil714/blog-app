from django.urls import path
from .views import story,story_list,is_published,by_category,get_user,by_author,create_user


urlpatterns = [
    path('stories', story_list, name="story_list"),
    path('stories/<int:pk>',story),
    path('category',is_published),
    path('published', by_category, name="by_category"),
    path('register', create_user, name="register"),
    path('createuser/', create_user, name="create_user"),
    path('users', get_user, name="current_user"),
    path('author', by_author, name="by_author")

]