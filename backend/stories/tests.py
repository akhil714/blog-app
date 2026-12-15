from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APIClient


class CurrentUserEndpointTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username="profile-user",
            password="test-password",
            first_name="Profile",
            last_name="User",
            email="old@example.com",
        )
        self.client = APIClient()

    def test_get_returns_authenticated_users_profile(self):
        self.client.force_authenticate(user=self.user)

        response = self.client.get("/users")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.data,
            {
                "username": "profile-user",
                "first_name": "Profile",
                "last_name": "User",
                "email": "old@example.com",
            },
        )

    def test_put_updates_only_the_authenticated_users_profile(self):
        self.client.force_authenticate(user=self.user)

        response = self.client.put(
            "/users",
            {
                "first_name": "Updated",
                "last_name": "Name",
                "email": "new@example.com",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 200)
        self.user.refresh_from_db()
        self.assertEqual(self.user.first_name, "Updated")
        self.assertEqual(self.user.last_name, "Name")
        self.assertEqual(self.user.email, "new@example.com")

    def test_profile_requires_authentication(self):
        response = self.client.get("/users")

        self.assertEqual(response.status_code, 401)


class UserRegistrationEndpointTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_registers_user_with_hashed_password_and_safe_response(self):
        response = self.client.post(
            "/register",
            {
                "username": "new-user",
                "password": "V3ry-Long-Random-Passphrase!",
                "first_name": "New",
                "last_name": "User",
                "email": "new@example.com",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data["username"], "new-user")
        self.assertNotIn("password", response.data)
        user = User.objects.get(username="new-user")
        self.assertTrue(user.check_password("V3ry-Long-Random-Passphrase!"))

    def test_createuser_route_used_by_frontend_registers_user(self):
        response = self.client.post(
            "/createuser/",
            {
                "username": "frontend-user",
                "password": "V3ry-Long-Random-Passphrase!",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 201)
        self.assertTrue(User.objects.filter(username="frontend-user").exists())

    def test_rejects_duplicate_username(self):
        User.objects.create_user(
            username="existing-user",
            password="some-other-password",
        )

        response = self.client.post(
            "/register",
            {
                "username": "existing-user",
                "password": "V3ry-Long-Random-Passphrase!",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn("username", response.data)

    def test_rejects_password_that_fails_configured_validators(self):
        response = self.client.post(
            "/register",
            {"username": "new-user", "password": "123"},
            format="json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn("password", response.data)

# Create your tests here.
