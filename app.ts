import express, { NextFunction, Request,Response } from "express"
import helmet from "helmet"
import bodyParser from "body-parser"
import tryCatchAsync from "./api/utils/try_Catch_Async.util"
import loggingUtil from "./api/utils/logging.util"
import v1Routes from "./api/v1/routes/v1.routes"
import AppErrorHandler from "./api/utils/error_handler.util"
const app=express()
const NAMESPACE="Server"
app.use(bodyParser.json())
app.use(express.urlencoded({extended:true}))

app.use(
  tryCatchAsync(async (req: Request, res: Response, next: NextFunction) => {
    loggingUtil.info(
      NAMESPACE,
      `METHOD: [${req.method}] - URL: [${req.url}] - IP: [${req.socket.remoteAddress}]`,
      { Body: req.body, Query: req.query }
    );
    next();
  })
);

app.use(helmet())
app.use(express.json())

app.use("/api/v1", v1Routes);
app.use(AppErrorHandler);
export default app