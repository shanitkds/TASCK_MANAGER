from django.urls import path

from .views import LoginView, LogoutView, SignupView, TokenRefreshView


urlpatterns = [
    path("login/", LoginView.as_view(), name="login"),
    path("token/", LoginView.as_view(), name="token-create"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("signup/", SignupView.as_view(), name="signup"),
]
