const swaggerJSDoc = require("swagger-jsdoc");

const swaggerDefinition = {
    openapi: "3.0.0",
    info: {
        title: "E-Commerce API",
        version: "1.0.0",
        description: "A complete e-commerce REST API with authentication, product management, cart, and orders"
    },
    servers: [
        {
            url: `http://localhost:${process.env.PORT || 3000}`,
            description: "Development server"
        }
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT"
            }
        },
        schemas: {
            User: {
                type: "object",
                properties: {
                    name: { type: "string" },
                    email: { type: "string" },
                    password: { type: "string" },
                    role: { type: "string", enum: ["customer", "admin"] },
                    phone: { type: "string" },
                    address: { type: "string" }
                }
            },
            Product: {
                type: "object",
                properties: {
                    name: { type: "string" },
                    description: { type: "string" },
                    price: { type: "number" },
                    category: { type: "string" },
                    stock: { type: "number" },
                    image: { type: "string" }
                }
            },
            Order: {
                type: "object",
                properties: {
                    items: { type: "array" },
                    totalAmount: { type: "number" },
                    status: { type: "string" },
                    shippingAddress: { type: "string" },
                    paymentMethod: { type: "string" }
                }
            }
        }
    },
    security: [
        {
            bearerAuth: []
        }
    ]
};

const options = {
    swaggerDefinition,
    apis: ["./routes/*.js"]
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
