from django.contrib.auth import authenticate, get_user_model
from django.test import TestCase


class UserModelTests(TestCase):
    def test_user_can_authenticate_with_email_and_password(self):
        user_model = get_user_model()
        user = user_model.objects.create_user(
            email="Person@Example.com",
            password="a-secure-test-password",
        )

        authenticated_user = authenticate(
            email="PERSON@example.com",
            password="a-secure-test-password",
        )

        self.assertEqual(user.email, "person@example.com")
        self.assertEqual(authenticated_user, user)

