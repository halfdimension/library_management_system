import nodeMailer from "nodemailer";
export const sendEmail = async({email,subject,message})=>{
    const transporter=nodeMailer.createTransport({
        host:process.env.SMTP_HOST,
        service:process.env.SMTP_SERVICE,
        port:process.env.SMTP_PORT,
        secure:true, // while debugging if any error comes then i have to remove secure
        auth:{
            user:process.env.SMTP_MAIL,
            pass:process.env.SMTP_PASSWORD,
        },
    });

    const mailOptions={
        from: process.env.SMTP_MAIL,
        to:email,
        subject,
        html:message,    
    }

    await transporter.sendMail(mailOptions);

};