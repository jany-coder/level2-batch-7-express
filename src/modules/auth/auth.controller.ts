import type { Request, Response } from "express"
import { authService } from "./auth.service"
import { ref } from "process";

const loginuser = async (req: Request, res: Response) => { 
    try {
        const result = await authService.loginUserIntoDB(req.body);
        
        const { refreshToken } = result;

        res.cookie("refreshToken", refreshToken, {
            secure : false,
            httpOnly : true, // In production => True
            sameSite: 'lax'
        });

        res.status(200).json({
            "success": true,
            "message": 'Login successful',
            "data": result
        })

    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "message": error.message,
            "error": error
        })
    }
}

const refreshToken = async (req: Request, res: Response) => {
        try {
        const result = await authService.generateRefreshToken(req.cookies.refreshToken);
        

        res.status(200).json({
            "success": true,
            "message": 'Login successful',
            "data": result
        })

    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "message": error.message,
            "error": error
        })
    }
}


export const authController = {
    loginuser, refreshToken
}