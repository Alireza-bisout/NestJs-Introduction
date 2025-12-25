import { NextFunction, Request, Response } from "express"

export const LoggerFunction = (req: Request, res: Response, next: NextFunction) => {
    console.log(`Hello Request - ${req.method}: ${req.route}`)
    next()
}