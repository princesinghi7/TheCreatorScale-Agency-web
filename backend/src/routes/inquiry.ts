import {Router} from "express";
import {createInquiry} from "../controllers/inquiry";
import {limit} from "../middleware/limit";
export default Router().post("/",limit,createInquiry);
