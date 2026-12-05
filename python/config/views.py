from django.http import HttpRequest, JsonResponse
from django.views.decorators.http import require_GET


# Express's express.json() middleware is not needed here because neither GET route reads a request body.
@require_GET
def home(request: HttpRequest) -> JsonResponse:
    # This is the Django version of app.get("/").
    # JsonResponse turns this Python dictionary into a JSON response for the browser or client.
    return JsonResponse({"message": "Hello World"})


@require_GET
def user_detail(request: HttpRequest, user_id: str) -> JsonResponse:
    # Django puts the text from <str:user_id> in this function argument.
    # This matches Express's req.params.id for a URL such as /users/42.
    return JsonResponse({"userId": user_id})
