import express from 'express';
import authRouter from './authRouter.js';
import categoryRouter from "./categoryRouter.js";
import roomRouter from "./roomRouter.js";

const router = express.Router();

router.use('/auth', authRouter);
router.use("/categories", categoryRouter);
router.use("/rooms", roomRouter);

const APIs_V1 = router;
export default APIs_V1;
//