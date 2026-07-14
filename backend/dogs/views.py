from rest_framework import generics
from .models import Dog
from .serializers import DogSerializer

class DogList(generics.ListCreateAPIView):
    queryset = Dog.objects.all()
    serializer_class = DogSerializer