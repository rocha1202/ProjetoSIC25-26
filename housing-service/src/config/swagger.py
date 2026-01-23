from flasgger import Swagger

def init_swagger(app):
    template = {
        "swagger": "2.0",
        "info": {
            "title": "Housing Service API",
            "description": "API documentation for Housing and Booking management",
            "version": "1.0.0"
        },
        "basePath": "/",
        "securityDefinitions": {
            "Bearer": {
                "type": "apiKey",
                "name": "Authorization",
                "in": "header",
                "description": "Enter: Bearer <token>"
            }
        }
    }

    Swagger(app, template=template)
