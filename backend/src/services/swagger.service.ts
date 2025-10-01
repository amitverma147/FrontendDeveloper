import swaggerJSDoc from "swagger-jsdoc";

const PORT = process.env.PORT || 3000;

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Management Backend API",
      version: "1.0.0",
      description:
        "A lightweight backend API for task management with user authentication",
      contact: {
        name: "API Support",
        email: "support@task-backend.com",
      },
    },
    servers: [
      {
        url:
          process.env.NODE_ENV === "production"
            ? "https://api.blog-backend.com"
            : `http://localhost:${PORT}`,
        description:
          process.env.NODE_ENV === "production"
            ? "Production server"
            : "Development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        // Common response schemas
        SuccessResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "Operation completed successfully",
            },
            data: {
              type: "object",
              description: "Response data",
            },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "fail",
            },
            message: {
              type: "string",
              example: "An error occurred",
            },
          },
        },
        ValidationError: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "fail",
            },
            message: {
              type: "string",
              example: "Validation failed",
            },
            errors: {
              type: "array",
              items: {
                type: "string",
              },
              example: ["Field is required", "Invalid format"],
            },
          },
        },
        // Pagination schema
        PaginationMeta: {
          type: "object",
          properties: {
            currentPage: {
              type: "integer",
              example: 1,
            },
            totalPages: {
              type: "integer",
              example: 5,
            },
            totalItems: {
              type: "integer",
              example: 50,
            },
            itemsPerPage: {
              type: "integer",
              example: 10,
            },
          },
        },
        // Common query parameters
        PaginationQuery: {
          type: "object",
          properties: {
            page: {
              type: "integer",
              minimum: 1,
              default: 1,
              example: 1,
            },
            limit: {
              type: "integer",
              minimum: 1,
              maximum: 100,
              default: 10,
              example: 10,
            },
            sort: {
              type: "string",
              example: "createdAt",
            },
            order: {
              type: "string",
              enum: ["asc", "desc"],
              default: "desc",
              example: "desc",
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./src/routes/*.ts", "./src/models/*.ts", "./src/controllers/*.ts"], // Path to the API docs
};

export const swaggerSpec = swaggerJSDoc(swaggerOptions);

export const swaggerUiOptions = {
  explorer: true,
  customCss: `
    .swagger-ui .topbar { display: none }
    .swagger-ui .info .title { color: #3b4151 }
  `,
  customSiteTitle: "Blog Backend API Documentation",
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
    docExpansion: "none",
    filter: true,
    showExtensions: true,
    showCommonExtensions: true,
  },
};
