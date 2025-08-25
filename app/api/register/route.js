import User from "@/models/User";
import connectToDB from "@/lib/db";
import bcrypt from 'bcrypt';

import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        connectToDB();
        const {name, email, password, phone} = await request.json();
        const userExistence = await User.findOne({email});
        if (userExistence) {
            return NextResponse.json({error: "User already existed"});
        }
        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashPassword,
            phone
        })

        await newUser.save();

        return NextResponse.json({message: "User Registered", status: 201});
    } catch(err) {
        return NextResponse.json({error: "Error in Server", status: 500});
    }
}