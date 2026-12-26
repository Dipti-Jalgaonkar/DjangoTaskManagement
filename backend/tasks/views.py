from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Tasks
from .serializers import TasksSerializers

#get all the tasks, filter completed true or false tasks
class getTasksView(APIView):
    def get(self, request):

        completed = request.query_params.get('completed')

        if completed is not None:
            if completed.lower() not in ['true', 'false']:
                return Response(
                {"error": "Invalid completed value"},
                status=status.HTTP_400_BAD_REQUEST
                )

            tasks = Tasks.objects.filter(completed = completed.lower() == 'true')
        else :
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

    def get_object(self, pk):
        try:
            return Tasks.objects.get(pk=pk)
        except Tasks.DoesNotExist:
            return None

    def get(self, request, pk):

        task = self.get_object(pk)

        if task is None:
            return Response(
                {"error": "Task not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = TasksSerializers(task)

        return Response(serializer.data)


    def patch(self, request, pk):

        task = self.get_object(pk)

        if task is None:
            return Response(
                {"error": "Task not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = TasksSerializers(
            task,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


    def delete(self, request, pk):

        task = self.get_object(pk)

        if task is None:
            return Response(
                {"error": "Task not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        task.delete()

        return Response(
            {"message": "Task deleted successfully"},
            status=status.HTTP_200_OK
        )


class taskCountView(APIView):
    def get(self, request):
        total_tasks = Tasks.objects.count()

        completed_tasks = Tasks.objects.filter(completed=True).count()

        pending_tasks = Tasks.objects.filter(completed=False).count()

        return Response({
            "total_tasks" : total_tasks,
            "completed_tasks" : completed_tasks,
            "pending_tasks" : pending_tasks
        })