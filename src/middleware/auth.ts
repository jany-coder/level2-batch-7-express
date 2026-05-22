import { USER_ROLE, type UserRole } from './../types/index';
import type { NextFunction, Request, Response } from "express"
import jwt, { decode, type JwtPayload } from "jsonwebtoken"
import config from "../config";
import { pool } from "../db";



const auth = (...roles: UserRole[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {

        try {
            // 1. Check if the token exist
            // 2. Verify the token
            // 3. Find the user into database
            // 4. If the user active or not
            const token = req.headers.authorization;
            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: "User not authenticated",
                });
            }

            const decoded = jwt.verify(token as string, config.secret as string) as JwtPayload;

            const userData = await pool.query(
                `SELECT * FROM users WHERE email=$1`,
                [decoded.email]
            );

            if (userData.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "User not found",
                });
            }

            const user = userData.rows[0];

            if (!user.is_active) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden!!",
                });
            }

            if(roles.length && !roles.includes(user.role)) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden!!",
                });
            }

            req.user = decoded;
            next();
        } catch (error) {
            next(error);
        }
    }
}


export default auth