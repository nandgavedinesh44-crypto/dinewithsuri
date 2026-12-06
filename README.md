# Dine with Suri

The site uses Vite, Netlify Functions, Netlify Identity, and Netlify Database. Database migrations are included and are applied by Netlify during deployment.

Customers create an email account, confirm their email, and sign in. Their mobile number is a contact detail, not a login credential. Delivery details are saved to their account when the checkout checkbox is selected and restored on their next visit while signed in. Unchecking that option at checkout removes the saved delivery profile; order records remain available in order history.

The delivery map uses OpenStreetMap's COCSIT College point (18.4132708, 76.5683520) as the agreed centre. Delivery is limited to a 7 km straight-line radius, checked again on the server. Customers select the delivery pin or use their device location. This is a radius check, not road distance or live rider tracking.

Orders appear on the website immediately as awaiting confirmation. Customers can also send the same order to WhatsApp using the link in their order history. UPI selection records the chosen payment method; restaurant staff must verify payment separately.

To enable the kitchen dashboard, invite the restaurant operator through Identity in the Netlify dashboard. After the operator accepts the invitation, add the `admin` or `staff` role to that user. Roles must be assigned in the dashboard, not in customer profile metadata. Signed-in operators with either role see the kitchen order desk below the customer order history and can update status. Customer screens refresh every 30 seconds or through the Refresh orders button. Delivered orders accept a 1–5 rating and feedback, which customers can edit and staff can read.

English, Marathi, and Hindi are available for the ordering interface, menu names and descriptions, accounts, and order statuses. The selected language stays on the current device.

Run `node --test tests/delivery.test.js` for radius, coordinates, portions, and menu translation checks. With Netlify Dev running on port 8889, run `npx playwright test tests/site.spec.js` for mobile checkout, language switching, account gating, and unauthenticated API protection checks. No production accounts or orders are created by these tests.
