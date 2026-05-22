import type { Request, Response } from "express";
import { userService } from "./user.service";
import sendResponse from "../../utility/sendResponse";

const createUser = async (req: Request, res: Response) => {
    try {
        const result = await userService.createUserIntoDB(req.body);
        return sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Created",
            data: result.rows[0],
        });
    } catch (error: any) {
        return sendResponse(res, {
            statusCode: 500,
            success: false,
            message: error.message,
            error: error.message,
        });
    }
};

const getAllUsers = async (req: Request, res: Response) => {
    try {
        const result = await userService.getAllUsersFromDB();
        return sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Success",
            data: result.rows,
        });
    } catch (error: any) {
        return sendResponse(res, {
            statusCode: 500,
            success: false,
            message: error.message,
            error: error.message,
        });
    }
};

const getSingleUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await userService.getSingleUserFromDB(id as string);
        if (result.rows.length === 0) {
            return sendResponse(res, {
                statusCode: 404,
                success: false,
                message: "User not found",
            });
        }

        return sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Success",
            data: result.rows[0],
        });
    } catch (error: any) {
        return sendResponse(res, {
            statusCode: 500,
            success: false,
            message: error.message,
            error: error.message,
        });
    }
};

const updateuser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await userService.updateUserInDB(id as string, req.body);
        if (result.rows.length === 0) {
            return sendResponse(res, {
                statusCode: 404,
                success: false,
                message: "User not found",
            });
        }

        return sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Updated",
            data: result.rows[0],
        });
    } catch (error: any) {
        return sendResponse(res, {
            statusCode: 500,
            success: false,
            message: error.message,
            error: error.message,
        });
    }
};

const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await userService.deleteUserFromDB(id as string);
        if (result.rowCount === 0) {
            return sendResponse(res, {
                statusCode: 404,
                success: false,
                message: "User not found",
            });
        }

        return sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "User deleted successfully",
            data: result.rows[0],
        });
    } catch (error: any) {
        return sendResponse(res, {
            statusCode: 500,
            success: false,
            message: error.message,
            error: error.message,
        });
    }
};

export const userControllers = {
    createUser,
    getAllUsers,
    getSingleUser,
    updateuser,
    deleteUser,
};