import { Request, Response } from "express";
import {T} from "../libs/types/common";
import MemberService from "../models/Member.service";
import { LoginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";

const restaurantController: T =  {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHome")
        res.send ("home page");
        //send | json | render 
    } catch (err) {
        console.log("error, goHome:", err);
    }
};

restaurantController.goLogin = (req: Request, res: Response) => {
    try {
        console.log("goLogin")

        res.send ("login page",
            
        );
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
};

restaurantController.processLogin = async (req: Request, res: Response) => {
    try {
        console.log("processLogin");
        console.log("body:", req.body)
        const input:LoginInput = req.body;

        const memberService = new MemberService()
        const result = await memberService.processLogin(input);
        

        res.send(result);
    } catch (err) {
        console.log("error, getLogin:", err);
        res.send(err);

    }
};

restaurantController.processSignup = async (req: Request, res: Response) => {
    try {
        console.log("processSignup");

        const newMember: MemberInput= req.body;
        newMember.memberType = MemberType.RESTAURANT;

        const memberService = new MemberService();
        const result = await memberService.processSignup(newMember);

        res.send(result);
    } catch (err) {
        console.log("error, processSignup:", err);
        res.send(err);

    } 
};


export default restaurantController;