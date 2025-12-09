import express from "express";
import AuthController from "../controller/auth.controller";
import AuthValidator from "../validation/auth.validation";
import ValidationChecker from "../middleware/validation.middleware";
const router = express.Router();

const authController = new AuthController();

router
  .route("/register")
  .post(
    ValidationChecker.check(AuthValidator.create),
    authController.register
  );

const authRoutes = router;
export default authRoutes;
