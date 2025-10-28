import nodeMailer from 'nodemailer';
import dotenv from 'dotenv';
import {VERIFICATION_EMAIL_TEMPLATE,WELCOME_EMAIL_TEMPLATE, PASSWORD_RESET_SUCCESS_TEMPLATE,PASSWORD_RESET_REQUEST_TEMPLATE} from './mailTemplate.js';

dotenv.config();

export const sendEmail =  (signupEmail,verificationCode,template)=>{
      let transporter = nodeMailer.createTransport({
        host:"smtp.gmail.com", // Gmail SMTP server
        port: 587,
        auth: {
          user: "albedosucrose642@gmail.com", // generated ethereal user
          pass: "jhhzbjkkafysnhad" // generated ethereal password
          

        }
      });

      const mailOptions ={
        from: "albedosucrose642@gmail.com", // sender address
        to: signupEmail, // list of receivers
        subject: "Test Email", // Subject line
        text: "Hello, this is a test email sent using Nodemailer with Gmail.", // plain text body
        html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationCode) // HTML body content
      }

      
      transporter.sendMail(mailOptions,(error,info)=>{
        if(error)
        {
          console.log("Error sending email:", error);

        }else{
          console.log("Email sent successfully:", info.response);
          console.log("Email sended message id is :", info.messageId);
          
        }
      });

    }


    export const sendWelcomeEmail=(email,username)=>{



       let transporter = nodeMailer.createTransport({
        host:"smtp.gmail.com", // Gmail SMTP server
        port: 587,
        auth: {
          user: "albedosucrose642@gmail.com", // generated ethereal user
          pass: "jhhzbjkkafysnhad" // generated ethereal password
          

        }
      });

      const mailOptions ={
        from: "albedosucrose642@gmail.com", // sender address
        to: email, // list of receivers
        subject: "Test Email", // Subject line
        text: "Hello, this is a test email sent using Nodemailer with Gmail.", // plain text body
        html: WELCOME_EMAIL_TEMPLATE.replace("{userName}",username) // HTML body content
      }

      
      transporter.sendMail(mailOptions,(error,info)=>{
        if(error)
        {
          console.log("Error sending email:", error);

        }else{
          console.log("Verification Success Email sent successfully:", info.response);
          console.log("verification Success Email sended message id is :", info.messageId);
          
        }
      });


    }

    export const sendResetPasswordEmail=(email,resetURL)=>{
     
      

      let transporter = nodeMailer.createTransport({
        host:"smtp.gmail.com", // Gmail SMTP server
        port: 587,
        auth: {
          user: "albedosucrose642@gmail.com", // generated ethereal user
          pass: "jhhzbjkkafysnhad" // generated ethereal password
          

        }
      });

      const mailOptions ={
        from: "albedosucrose642@gmail.com", // sender address
        to: email, // list of receivers
        subject: "Test Email", // Subject line
        text: "Reset Your Password.", // plain text body
        html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}",resetURL) ,// This will take us to frontend application 
        category:"password Reset" // HTML body content
      }

      
      transporter.sendMail(mailOptions,(error,info)=>{
        if(error)
        {
          console.log("Error sending email:", error);

        }else{
          console.log("Verification Success Email sent successfully:", info.response);
          console.log("verification Success Email sended message id is :", info.messageId);
          
          
        }
      });



    }

    export const sendResetPasswordSuccessEmail=(email)=>{


      
      let transporter = nodeMailer.createTransport({
        host:"smtp.gmail.com", // Gmail SMTP server
        port: 587,
        auth: {
          user: "albedosucrose642@gmail.com", // generated ethereal user
          pass: "jhhzbjkkafysnhad" // generated ethereal password
          

        }
      });

      const mailOptions ={
        from: "albedosucrose642@gmail.com", // sender address
        to: email, // list of receivers
        subject: "Test Email", // Subject line
        text: "Password Reset Successfully .", // plain text body
        html: PASSWORD_RESET_SUCCESS_TEMPLATE,// This will take us to frontend application 
   
      }

      
      transporter.sendMail(mailOptions,(error,info)=>{
        if(error)
        {
          console.log("Error sending email:", error);

        }else{
          console.log("Verification Success Email sent successfully:", info.response);
          console.log("verification Success Email sended message id is :", info.messageId);
          return true;
          
        }
      });













    }