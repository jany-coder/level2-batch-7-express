import { Router } from "express";      
import { userControllers } from "./user.controllers";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router()


router.post('/', userControllers.createUser)
router.get('/', auth(USER_ROLE.admin, USER_ROLE.agent), userControllers.getAllUsers)
router.get('/:id', userControllers.getSingleUser)
router.put('/:id', userControllers.updateuser)
router.delete('/:id', userControllers.deleteUser);

export const userRoute = router