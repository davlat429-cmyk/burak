import { Request, Response } from "express";
import {T} from "../libs/types/common";
import MemberService from "../models/Member.service";

const restaurantController: T =  {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHome")
        res.send ("home page");
    } catch (err) {
        console.log("error, goHome:", err);
    }
};

restaurantController.goLogin = (req: Request, res: Response) => {
    try {
        console.log("goLogin")

        res.send ("login page");
    } catch (err) {
        console.log("error, getLogin:", err);
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        console.log("getSignup")
        res.send ("Signup page");
    } catch (err) {
        console.log("error, getSignup:", err);
    }
}

export default restaurantController;