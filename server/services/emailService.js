const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL =
    process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";


// ============================================
// SEND COMPLAINT STATUS EMAIL
// ============================================

const sendComplaintStatusEmail = async ({
    residentEmail,
    residentName,
    complaintId,
    oldStatus,
    newStatus,
    note
}) => {

    try {

        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: [residentEmail],

            subject: `Complaint #${complaintId} status updated`,

            html: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6;">

                    <h2>Society Maintenance Tracker</h2>

                    <p>Hello ${residentName},</p>

                    <p>
                        Your complaint
                        <strong>#${complaintId}</strong>
                        has been updated.
                    </p>

                    <p>
                        <strong>Previous status:</strong>
                        ${oldStatus}
                    </p>

                    <p>
                        <strong>New status:</strong>
                        ${newStatus}
                    </p>

                    ${
                        note
                            ? `
                                <p>
                                    <strong>Admin note:</strong>
                                    ${note}
                                </p>
                            `
                            : ""
                    }

                    <p>
                        Please log in to the Society Maintenance Tracker
                        to view the complete complaint history.
                    </p>

                    <p>
                        Regards,<br>
                        Society Maintenance Team
                    </p>

                </div>
            `
        });


        if (error) {
            console.error(
                "Resend complaint email error:",
                error
            );

            return null;
        }


        console.log(
            "Complaint status email sent:",
            data?.id
        );

        return data;


    } catch (error) {

        console.error(
            "Complaint status email exception:",
            error
        );

        return null;
    }
};



// ============================================
// SEND IMPORTANT NOTICE EMAIL
// ============================================

const sendImportantNoticeEmail = async ({
    residentEmail,
    residentName,
    title,
    content
}) => {

    try {

        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: [residentEmail],

            subject: `Important Society Notice: ${title}`,

            html: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6;">

                    <h2>Important Society Notice</h2>

                    <p>Hello ${residentName},</p>

                    <h3>${title}</h3>

                    <p>
                        ${content}
                    </p>

                    <p>
                        Please log in to the Society Maintenance Tracker
                        to view the notice board.
                    </p>

                    <p>
                        Regards,<br>
                        Society Maintenance Team
                    </p>

                </div>
            `
        });


        if (error) {

            console.error(
                "Resend important notice email error:",
                error
            );

            return null;
        }


        console.log(
            "Important notice email sent:",
            data?.id
        );

        return data;


    } catch (error) {

        console.error(
            "Important notice email exception:",
            error
        );

        return null;
    }
};



// ============================================
// EXPORT
// ============================================

module.exports = {
    sendComplaintStatusEmail,
    sendImportantNoticeEmail
};