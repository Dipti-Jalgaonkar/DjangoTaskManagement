from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Tasks
from .serializers import TasksSerializers

class getTasksView(APIView):
    def get(self, request):
        tasks = Tasks.objects.all()
        serializer = TasksSerializers(tasks, many=True)
        return Response(
            {
                "data": serializer.data,
                "message": "API Successful",
                "status": status.HTTP_200_OK
            },
            status=status.HTTP_200_OK
        )

class createTasksView(APIView):
    def post(self, request):
        serializer = TasksSerializers(data = request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )
        
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class taskDetailView(APIView):

    def get_task(self, pk):
        task = Tasks.objects.get(pk=pk)

        if task is not None:
            return task
        else:
            return None
        
    def get(self, request, pk):
        task = self.get_task(pk)
        if task is not None:
            serializer = TasksSerializers(task)
            return Response({"data": serializer.data, "message": "Successful"}, status=200)

        return Response(status=status.HTTP_204_NO_CONTENT)

    def delete(self, request, pk):
        task = self.get_task(pk)
        if task is not None:
            task.delete()
            return Response({"message": "Task Deleted"},status=200)

        return Response(status=status.HTTP_204_NO_CONTENT)

    def patch(self, request, pk):
        task = self.get_task(pk)

        if task is not None:
            serializer = TasksSerializers(task, request.data, partial = True)
            if serializer.is_valid():
                serializer.save()
                return Response({"message": "Updated"})
            else:
                return Response({"message": "Not updated"})

        return Response(status=status.HTTP_204_NO_CONTENT)


      