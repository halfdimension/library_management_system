import cron from "node-cron"
import {Borrow} from "../models/borrowModel.js";
import { sendEmail } from "../utils/sendEmail.js"
import { User } from "../models/userModel.js";
export const notifyUsers = () => {
    cron.schedule("*/30 * * * *",async()=>{
        // normally it has 6 stars
        // last star from right (6th) represents day of week
        // 5th star represents month
        // 4th represent day of month
        // 3rd represents hour
        // 2nd represents minute
        // 1st represents second (optional)
        try {
            const oneDayAgo = new Date(Date.now()-24*60*60*1000);
            const borrowers = await Borrow.find({
                dueDate:{
                    $lt:oneDayAgo
                },
                returnDate:null,
                notified:false,
            });


            for(const element of borrowers){
                if(element.user && element.user.email){
                    sendEmail({
                        email:element.user.email,
                        subject:"Book Return Reminder",
                        message:`Hello ${element.user.name}, \n\nThis is a reminder that the book you borrowed id due for return today. Please return the book to the library as soon as possible.\n\nThank you.`,
                    });
                    element.notified = true;
                    await element.save();
                    console.log(`Email sent to ${element.user.email}`);
                }
            }
        } catch (error) {
            console.error("Some error occurred while notifying users.",error);
        }
    })
}