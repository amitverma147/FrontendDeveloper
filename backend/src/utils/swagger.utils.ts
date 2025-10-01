/**
 * Swagger documentation utilities for consistent API documentation
 */

/**
 * Generate a standard success response schema
 * @param dataSchema - The schema for the data property
 * @param example - Example data object
 */
export const createSuccessResponse = (dataSchema: any, example?: any) => ({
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
    data: dataSchema,
  },
  ...(example && { example }),
});

/**
 * Generate a standard error response schema
 * @param message - Error message
 * @param statusCode - HTTP status code
 */
export const createErrorResponse = (
  message: string,
  statusCode: number = 400
) => ({
  type: "object",
  properties: {
    status: {
      type: "string",
      example: statusCode >= 500 ? "error" : "fail",
    },
    message: {
      type: "string",
      example: message,
    },
  },
});

/**
 * Generate pagination response schema
 * @param itemSchema - Schema for individual items in the list
 */
export const createPaginatedResponse = (itemSchema: any) => ({
  type: "object",
  properties: {
    status: {
      type: "string",
      example: "success",
    },
    message: {
      type: "string",
      example: "Data retrieved successfully",
    },
    data: {
      type: "object",
      properties: {
        items: {
          type: "array",
          items: itemSchema,
        },
        pagination: {
          type: "object",
          properties: {
            currentPage: { type: "integer", example: 1 },
            totalPages: { type: "integer", example: 5 },
            totalItems: { type: "integer", example: 50 },
            itemsPerPage: { type: "integer", example: 10 },
          },
        },
      },
    },
  },
});

/**
 * Common Swagger JSDoc templates for different HTTP methods
 */
export const swaggerTemplates = {
  /**
   * Template for POST endpoints (create operations)
   */
  create: (
    path: string,
    summary: string,
    tag: string,
    requestSchema: any,
    responseSchema: any
  ) => `
/**
 * @swagger
 * ${path}:
 *   post:
 *     summary: ${summary}
 *     description: Create a new resource
 *     tags: [${tag}]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/${requestSchema}'
 *     responses:
 *       201:
 *         description: Resource created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/${responseSchema}'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */`,

  /**
   * Template for GET endpoints (read operations)
   */
  read: (path: string, summary: string, tag: string, responseSchema: any) => `
/**
 * @swagger
 * ${path}:
 *   get:
 *     summary: ${summary}
 *     description: Retrieve resource(s)
 *     tags: [${tag}]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Successful operation
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/${responseSchema}'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */`,

  /**
   * Template for PUT endpoints (update operations)
   */
  update: (
    path: string,
    summary: string,
    tag: string,
    requestSchema: any,
    responseSchema: any
  ) => `
/**
 * @swagger
 * ${path}:
 *   put:
 *     summary: ${summary}
 *     description: Update an existing resource
 *     tags: [${tag}]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/${requestSchema}'
 *     responses:
 *       200:
 *         description: Resource updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/${responseSchema}'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Resource not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */`,

  /**
   * Template for DELETE endpoints
   */
  delete: (path: string, summary: string, tag: string) => `
/**
 * @swagger
 * ${path}:
 *   delete:
 *     summary: ${summary}
 *     description: Delete a resource
 *     tags: [${tag}]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Resource deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Resource deleted successfully
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Resource not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */`,
};
