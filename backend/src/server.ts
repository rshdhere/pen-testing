import express, { Request, Response } from "express";
import { sendEmail } from "./email";
const app = express();
app.use(express.json());

const otpStores: Record <string, string> = {};

app.post('/generate-otp', async (req: Request, res: Response) => {

    const email: string = req.body.email;

    if(!email){
        res.status(400).json({
            message: "email and password are required"
        });
        return;
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStores[email] = otp;

    // we generally send an email in here
    sendEmail({ email, otp: Number(otp) });
    

    console.log(`OTP for ${email}: ${otp}`);
    console.log(otpStores);
    res.status(200).json({
        message: "OTP generated successfully"
    });

    
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`your server is listening on http://localhost:${PORT}`);
})
