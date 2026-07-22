import cron from "node-cron";
import { Auction } from "../models/auctionSchema.js";
import { User } from "../models/userSchema.js";
import { Bid } from "../models/bidSchema.js";
import { sendEmail } from "../utils/sendEmail.js";
import { sendWhatsApp } from "../utils/sendWhatsApp.js";
import { calculateCommission } from "../controllers/commissionController.js";

export const endedAuctionCron = () => {
  cron.schedule("*/1 * * * *", async () => {
    const now = new Date();
    console.log("Cron for ended auction running...");
    const allAuctions = await Auction.find({ commissionCalculated: false });
    const endedAuctions = allAuctions.filter(
      (auction) => new Date(auction.endTime) < now
    );
    for (const auction of endedAuctions) {
      try {
        const commissionAmount = await calculateCommission(auction._id);
        auction.commissionCalculated = true;
        const highestBidder = await Bid.findOne({
          auctionItem: auction._id,
          amount: auction.currentBid,
        });
        const auctioneer = await User.findById(auction.createdBy);
        if (highestBidder) {
          auction.highestBidder = highestBidder.bidder.id;
          await auction.save();
          const bidder = await User.findById(highestBidder.bidder.id);
          await User.findByIdAndUpdate(
            bidder._id,
            {
              $inc: {
                moneySpent: highestBidder.amount,
                auctionsWon: 1,
              },
            },
            { new: true }
          );
          await User.findByIdAndUpdate(
            auctioneer._id,
            {
              $inc: {
                unpaidCommission: commissionAmount,
              },
            },
            { new: true }
          );
          const subject = `Congratulations ${bidder.userName}! You won the auction for ${auction.title}`;
          const paypalEmailPart = auctioneer.paymentMethods.paypal?.paypalEmail ? `\n3. **PayPal**:\n- Send payment to: ${auctioneer.paymentMethods.paypal.paypalEmail}\n` : '';
          const message = `Dear ${bidder.userName}, \n\nCongratulations ${bidder.userName}! You have won the auction for ${auction.title}. \n\nBefore proceeding for payment contact your auctioneer via your auctioneer email:${auctioneer.email} \n\nPlease complete your payment using one of the following methods:\n\n1. **Bank Transfer**: \n- Account Name: ${auctioneer.paymentMethods.bankTransfer.bankAccountName} \n- Account Number: ${auctioneer.paymentMethods.bankTransfer.bankAccountNumber} \n- Bank: ${auctioneer.paymentMethods.bankTransfer.bankName}\n\n2. **Easypaisa**:\n- You can send payment via Easypaisa: ${auctioneer.paymentMethods.easypaisa.easypaisaAccountNumber}\n${paypalEmailPart}\n4. **Cash on Delivery (COD)**:\n- If you prefer COD, you must pay 20% of the total amount upfront before delivery.\n- To pay the 20% upfront, use any of the above methods.\n- The remaining 80% will be paid upon delivery.\n- If you want to see the condition of your auction item then send your email on this: ${auctioneer.email}\n\nPlease ensure your payment is completed by [Payment Due Date]. Once we confirm the payment, the item will be shipped to you.\n\nThank you for participating!\n\nBest regards,\nAuctionWise Team`;
          try {
            console.log("SENDING EMAIL TO HIGHEST BIDDER");
            await sendEmail({ email: bidder.email, subject, message });
            console.log("SUCCESSFULLY EMAIL SEND TO HIGHEST BIDDER");
          } catch (emailError) {
            console.error("Failed to send email to highest bidder:", emailError.message);
          }

          // WHATSAPP INTEGRATION
          try {
            const paypalWhatsappPart = auctioneer.paymentMethods.paypal?.paypalEmail ? `\n3. *PayPal*: ${auctioneer.paymentMethods.paypal.paypalEmail}` : '';
            const whatsappMessage = `*Congratulations ${bidder.userName}!* 🥳\n\nYou have won the auction for *${auction.title}* with a winning bid of *${highestBidder.amount}*.\n\n*Auctioneer Details:*\nEmail: ${auctioneer.email}\n\n*Payment Methods:*\n1. *Bank Transfer*: \n- Account Name: ${auctioneer.paymentMethods.bankTransfer.bankAccountName} \n- Account Number: ${auctioneer.paymentMethods.bankTransfer.bankAccountNumber} \n- Bank: ${auctioneer.paymentMethods.bankTransfer.bankName}\n2. *Easypaisa*: ${auctioneer.paymentMethods.easypaisa.easypaisaAccountNumber}${paypalWhatsappPart}\n4. *Cash on Delivery (COD)*: Pay 20% upfront, remaining 80% on delivery.\n\nPlease complete your payment and contact the auctioneer to verify the condition and arrange shipping.\n\nThank you for participating! \nAuctionWise Team`;
            await sendWhatsApp({ phone: bidder.phone, message: whatsappMessage });
            console.log("SUCCESSFULLY WHATSAPP SEND TO HIGHEST BIDDER");
          } catch (whatsappError) {
            console.error("Failed to send WhatsApp to highest bidder:", whatsappError.message);
          }

          try {
            const auctioneerSubject = `Your auction for ${auction.title} has ended successfully`;
            const auctioneerMessage = `Dear **${auctioneer.userName}**,

Congratulations ${auctioneer.userName}! 🎉

Your auction for **${auction.title}** has ended successfully, and your item has been sold.

### Winning Bid Details

* **Winning Bid Amount:** Rs.${highestBidder.amount}
* **Auction End Date:** ${new Date(auction.endTime).toDateString()}

### Winning Bidder Details

* **Name:** ${bidder.userName}
* **Email:** ${bidder.email}
* **Phone:** ${bidder.phone}

The winning bidder has been instructed to contact you and complete the payment using your preferred payment method.

Once you receive the payment, please verify it and arrange the shipment or delivery of the item.

If the bidder selects **Cash on Delivery (COD)**, they have been instructed to pay **20% in advance**, while the remaining **80%** will be paid upon delivery.

### Platform Commission Reminder

Kindly pay your **AuctionWise Platform Commission** as soon as possible after successfully completing the sale. Timely payment of the platform commission helps us maintain a secure and reliable marketplace for all users.

If you have already submitted the commission payment, please ignore this reminder.

Thank you for using AuctionWise.

Best Regards,

**AuctionWise Team**`;
            console.log("SENDING EMAIL TO AUCTIONEER");
            await sendEmail({ email: auctioneer.email, subject: auctioneerSubject, message: auctioneerMessage });
            console.log("SUCCESSFULLY EMAIL SEND TO AUCTIONEER");
          } catch (emailError) {
            console.error("Failed to send email to auctioneer:", emailError.message);
          }
        } else {
          await auction.save();
        }
      } catch (error) {
        console.error(error || "Some error in ended auction cron");
      }
    }
  });
};
