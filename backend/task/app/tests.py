from django.contrib.auth import get_user_model
from django.test import TestCase

from .models import Task


class TaskModelTests(TestCase):
    def test_tasks_are_related_to_their_owner(self):
        user = get_user_model().objects.create_user(
            email="owner@example.com",
            password="a-secure-test-password",
        )
        task = Task.objects.create(user=user, title="My private task")

        self.assertEqual(list(user.tasks.all()), [task])
        self.assertFalse(task.is_completed)

    def test_deleting_user_deletes_their_tasks(self):
        user = get_user_model().objects.create_user(
            email="owner@example.com",
            password="a-secure-test-password",
        )
        Task.objects.create(user=user, title="Task to delete")

        user.delete()

        self.assertFalse(Task.objects.exists())
