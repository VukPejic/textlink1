import User from "@/models/User";
import connectToDB from "@/lib/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        await connectToDB();
        const { email, password } = await request.json();

        const userExistence = await User.findOne({ email });
        if (!userExistence) {
            return NextResponse.json({ error: "User does not exist" }, { status: 404 });
        }

        const checkPassword = await bcrypt.compare(password, userExistence.password);
        if (!checkPassword) {
            return NextResponse.json({ error: "Wrong Password" }, { status: 401 });
        }

        const token = jwt.sign(
            { id: userExistence._id, email: userExistence.email },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        const redirectTo = email === "admin@ad.com" ? "/root" : "/home";

        return NextResponse.json({
            message: "success",
            token,
            user: {
                name: userExistence.name,
                email: userExistence.email,
                phone: userExistence.phone,
            },
            redirectTo,
        }, { status: 200 });

    } catch (err) {
        console.error("Login Error:", err);
        return NextResponse.json({ error: "Server Error" }, { status: 500 });
    }
}
