import { pool } from "../../db";
import bcrypt from "bcrypt";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async (payload: { email: string, password: string }) => {
        const { email, password } = payload;

        const userData = await pool.query('SELECT * FROM users WHERE email = $1', [email])


        if (userData.rows.length === 0) {
            throw new Error('Invalid email or password')
        }
        const user = userData.rows[0];

        // compare password
        const matchPassword = await bcrypt.compare(password, user.password)

        if (!matchPassword) {
            throw new Error('Invalid email or password')
        }

        // gemerate token 
        const jwtPayload = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            is_active: user.is_active
        }
        const aacessToken = jwt.sign(jwtPayload, config.secret as string, { expiresIn: '1h' })
        const refreshToken = jwt.sign(jwtPayload, config.refresh_secret as string, {expiresIn: "1d"})

        return { aacessToken, refreshToken };
}

const generateRefreshToken = async (token: string) => {

                    if (!token) {
                        throw new Error('No refresh token provided')
                    }

                    let payload: JwtPayload
                    try {
                        const decoded = jwt.verify(token, config.refresh_secret as string)
                        payload = decoded as JwtPayload
                    } catch (err) {
                        throw new Error('Invalid refresh token')
                    }

                    const userId = (payload as any).id
                    if (!userId) throw new Error('Invalid token payload')

                    const userData = await pool.query('SELECT * FROM users WHERE id = $1', [userId])
                    if (userData.rows.length === 0) {
                        throw new Error('User not found')
                    }

                    const user = userData.rows[0]

                    const jwtPayload = {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role,
                        is_active: user.is_active
                    }

                    const aacessToken = jwt.sign(jwtPayload, config.secret as string, { expiresIn: '1h' })
                    const refreshToken = jwt.sign(jwtPayload, config.refresh_secret as string, { expiresIn: '1d' })

                    return { aacessToken, refreshToken }

}



export const authService = {
    loginUserIntoDB, generateRefreshToken
}