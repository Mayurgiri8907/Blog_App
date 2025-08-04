const express = require('express');
const app = express();
const indexrouter = require('./routers/index'); 
const userrouter = require('./routers/User');
const postrouter = require('./routers/Post');
const commentrouter = require('./routers/Comment');
const cookieParser = require('cookie-parser');
const swaggerui = require('swagger-ui-express');
const swaggerjsdoc = require('swagger-jsdoc');
const dotenv = require('dotenv');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog App',
      version: '1.0.0',
      description: 'THIS APP IS USE FOR CREATE,READ,UPDATE AND DELETE A POST AND ALSO MANAGE THE POST COMMENTS',
    },
  },
  apis: ['./routers/*.js'], // Point to your route files
};

const swaggerSpec = swaggerjsdoc(swaggerOptions);


app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cookieParser());
// Swagger UI
app.use('/api-docs', swaggerui.serve, swaggerui.setup(swaggerSpec));
app.use("/", indexrouter)
app.use("/user",userrouter)
app.use("/post",postrouter)
app.use("/comment", commentrouter)


app.listen(process.env.PORT || 3000)
