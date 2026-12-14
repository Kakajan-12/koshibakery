// Условия использования сайта и продажи. Текст юридический: меняйте только по согласованию с владельцем.
// Адреса почты в тексте страница сама превращает в ссылки.
import type {LegalSection} from "@/components/legal/LegalDocument";

export const TERMS_INTRO = [
    "Please read these terms and conditions (the \"Terms and Conditions\") carefully before using this website. By using this website/placing an order you (as website user and / or customer) agree to be bound by the Terms and Conditions set out below. Please ensure you have also read the Privacy Policy. Any questions or complaints regarding our service or terms and conditions, please contact us at: cakesjandk@gmail.com or on +44 7342 978654.",
    "Please note that all card transactions processed on our shop page are handled securely by Stripe (for T's & C's see section 8).",
];

export const TERMS_SECTIONS: LegalSection[] = [
    {
        id: "section-1",
        number: 1,
        title: "Information About Us",
        blocks: [
            "1.1 This site is owned and operated by CAKESJANDK. Trading is carried out under the registered company name of CAKESJANDK limited. Registered Office: 185 Edgware Road W2 1ET. Registered in England and Wales. Company Registration Number: 15369008.",
            "1.2 All rights, including copyright are owned by and licensed to CAKESJANDK Limited.",
        ],
    },
    {
        id: "section-2",
        number: 2,
        title: "Your Status",
        blocks: [
            "2.1 Eligibility to Purchase.",
            "By placing an order through our website, you warrant that:",
            {list: ["You are legally capable of entering into binding contracts; and", "You are at least 18 years of age."], ordered: false},
        ],
    },
    {
        id: "section-3",
        number: 3,
        title: "Orders and Contract Formation",
        blocks: [
            "3.1 After placing an order, you will receive an email from us acknowledging that we have received your order. Please note that this acknowledgement does not mean that your order has been accepted. Your order constitutes an offer to purchase a Product from us. All orders are subject to acceptance by CAKESJANDK Limited, and we will confirm such acceptance by sending you an email confirming that the Product is available (the “Availability Confirmation”). The contract between us (the “Contract”) will be formed only when we send you the Availability Confirmation.",
            "3.2 The Contract will relate only to those products (the “Products”) whose availability we have confirmed in the Availability Confirmation.",
            "3.3 CAKESJANDK Limited reserves the right to withdraw from any Contract in the event of obvious errors, inaccuracies, or product unavailability. We also reserve the right to place reasonable restrictions on the quantity of Products ordered.",
        ],
    },
    {
        id: "section-4",
        number: 4,
        title: "Our Status",
        blocks: [
            "4.1 Please note that, we may provide links on our site to the websites of other companies, whether affiliated with us or not. We cannot give any undertaking that Products you purchase from third party sellers through our site, or from companies to whose website we have provided a link on our site, will be of satisfactory quality, and any such warranties are DISCLAIMED by us absolutely. This DISCLAIMER does not affect your statutory rights against the third party seller. If you would like information about your legal rights you should contact your local trading standards or citizens advice bureaux.",
        ],
    },
    {
        id: "section-5",
        number: 5,
        title: "Availability and Delivery",
        blocks: [
            "5.1 Your order will be fulfilled by the delivery date set out in the Availability Confirmation or, if no delivery date is specified, then within 30 business days of the date of the Availability Confirmation, unless there are exceptional circumstances.",
        ],
    },
    {
        id: "section-6",
        number: 6,
        title: "Risk and Title",
        blocks: [
            "6.1 The Products will be your responsibility from the time of delivery or collection.",
            "6.2 Ownership of the Products will only pass to you when we receive full payment of all sums due in respect of the Products, including delivery charges.",
        ],
    },
    {
        id: "section-7",
        number: 7,
        title: "Purchase of Products, Cancellation Rights and Refund Policy",
        blocks: [
            "7.1 Prices and Availability",
            "All prices and delivery charges are displayed and payable in British Pounds Sterling (£ GBP). Prices and delivery charges may be changed at any time. Such changes will not affect orders for which we have already issued a Dispatch Confirmation.",
            "All products are subject to availability. If a product becomes unavailable before we accept your order, we will notify you as soon as reasonably possible, and you will not be charged for the unavailable product.",
            "7.2 Order Acceptance and Preparation",
            "Orders placed through our website are subject to acceptance by Koşi Bakery.",
            "Once an order has been accepted, we may begin purchasing ingredients, preparing, baking, decorating, packaging or otherwise producing the products in accordance with your order and requested collection or delivery date.",
            "As our products are freshly prepared and may include personalised or made-to-order cakes, cancellation may result in costs or losses that cannot be recovered by us.",
            "7.3 Cancellation by the Customer",
            "If you wish to cancel an order, you must contact Koşi Bakery as soon as possible using the contact details provided on our website.",
            "Cancellation requests will be assessed according to the nature of the products ordered, the stage of preparation, the ingredients and materials purchased or used, and any other reasonable costs or losses directly resulting from the cancellation.",
            "Where a cancellation is accepted and a refund is due, Koşi Bakery reserves the right to deduct a reasonable cancellation charge to cover its actual losses and costs incurred in connection with the order.",
            "Such costs may include, where applicable:",
            {
                list: [
                    "Ingredients and materials purchased or used specifically for the order.",
                    "Cake preparation, baking, decoration and other production costs already incurred.",
                    "Reasonable administrative costs directly associated with processing the cancellation.",
                    "Payment processing fees retained by our payment provider, including Stripe fees which are not returned to us when a payment is refunded.",
                ],
                ordered: false,
            },
            "Where appropriate, the cancellation charge may be up to 10% of the total order value, provided that this amount represents a reasonable estimate of the costs and losses incurred. Any deduction will be limited to the amount reasonably justified by those costs and losses, and will not exceed the amount permitted by applicable law.",
            "We will take reasonable steps to minimise our losses following a cancellation, including reusing or reselling ingredients or products where reasonably possible.",
            "7.4 Custom, Personalised and Perishable Products",
            "Many of our cakes and bakery products are freshly prepared, made to order, personalised or perishable.",
            "Under applicable consumer legislation, certain goods made to a customer's specifications or clearly personalised, and goods liable to deteriorate or expire rapidly, are exempt from the statutory 14-day cancellation right that generally applies to certain online purchases.",
            "Accordingly, statutory change-of-mind cancellation rights may not apply to these products.",
            "However, Koşi Bakery may, at its discretion, consider cancellation or refund requests on a case-by-case basis, subject to any reasonable costs or losses already incurred and applicable law.",
            "Nothing in this section affects your rights where a product is faulty, not as described, not fit for purpose, or where you are otherwise entitled to a refund under applicable law.",
            "7.5 Cancellation by Koşi Bakery",
            "If Koşi Bakery is unable to fulfil an accepted order, we will notify you as soon as reasonably possible.",
            "Where we cancel an order and are unable to provide the products you have purchased, you will receive a refund of the amount paid for the products not supplied, unless an alternative resolution is agreed with you.",
            "We will not impose a cancellation charge on customers where the cancellation is initiated by Koşi Bakery.",
            "7.6 Refunds",
            "Where a refund is approved, it will normally be issued to the original payment method used for the order.",
            "Refunds will be processed within the timeframe required by applicable law. The time taken for the funds to appear in your account may depend on your bank or payment provider.",
            "Any deductions made from a refund will be explained to the customer and will reflect reasonable costs or losses incurred by Koşi Bakery in accordance with this policy.",
            "7.7 Statutory Consumer Rights",
            "Nothing in these Terms and Conditions is intended to exclude, restrict or override any statutory consumer rights that cannot legally be excluded or restricted.",
        ],
    },
    {
        id: "section-8",
        number: 8,
        title: "Process of Payments",
        blocks: [
            "8.1 Payment for a CAKESJANDK limited Product is made through Stripe, a registered and secure electronic payment system.",
            "8.2 All payments are subject to validation by the card issuer. CAKESJANDK Limited does not accept responsibility for the refusal of a card payment and will not be held liable for any delay or non-delivery that results from this.",
            "8.3 CAKESJANDK limited does not store any of your card details.",
        ],
    },
    {
        id: "section-9",
        number: 9,
        title: "Descriptions",
        blocks: [
            "9.1 Stated sizes are accurate within reason. Variations may occur due to the handmade nature of the Product. Colours may vary from illustrations due to variations in computer monitors.",
            "9.2 We reserve the right to refuse orders where product information has been mis-published, including prices and promotions.",
        ],
    },
    {
        id: "section-10",
        number: 10,
        title: "Delivery",
        blocks: [
            "10.1. Subject to clause 1.2 below Products, which are in stock, will be ready within 72 hours, unless otherwise agreed in writing.",
            "10.2. Made to order Products require longer preparation. Your order will be fulfilled by the delivery date set out in the Availability Confirmation, if no delivery date is specified, then within 45 days of the date of the Availability Confirmation, unless there are exceptional circumstances.",
        ],
    },
    {
        id: "section-11",
        number: 11,
        title: "Exchanges and Returns",
        blocks: [
            "11.1. CAKESJANDK limited are not required to offer money back guarantees on purchases as food is exempt from this.",
            "11.2. Should the Product you have purchased need to be returned due to a fault or an error of Product, please contact CAKESJANDK Limited directly for a Return Reference Number. Upon receiving a return reference number, please package the Product securely with padding and return to the address below by a registered form of post. You will also need to include a copy of your receipt, which you will receive by email upon the acceptance of your order. CAKESJANDK limited, 185 Edgware Road W2 1ET",
            "11.3. Should the Product you have purchased need to be returned due to a fault or an error of Product, CAKESJANDK Limited will refund the full cost including any delivery charges. This return of delivery charge will not apply if there is not a fault or error made.",
            "11.4. You are responsible for the safe carriage of Products to CAKESJANDK Limited. For your own protection, we recommend that you send the parcel using a delivery service that insures you for the value of the Products. We cannot be held responsible for returns that are lost in transit. You have a legal obligation to take reasonable care of the Products while they are in your possession. If you fail to comply with this obligation, we may have a right of action against you for compensation.",
            "11.5. Refund payments will be made within 30 business days of receipt of the returned product. Refunds will only be made to the original card the Products were purchased with. This is to protect our customers from card fraud.",
            "11.6. Your statutory rights are not affected by the CAKESJANDK Limited return policy.",
            "11.7. In the event that your refund is rejected CAKESJANDK Limited may have the ability to offer an exchange or credit note.",
        ],
    },
    {
        id: "section-12",
        number: 12,
        title: "Safety of Products",
        blocks: [
            "12.1 CAKESJANDK Limited makes every effort to ensure that its Products are safe. Should you experience any problems, please do not hesitate to email cakesjandk@gmail.com.",
        ],
    },
    {
        id: "section-13",
        number: 13,
        title: "Copyright",
        blocks: [
            "13.1 CAKESJANDK Limited retains copyright of all designs, photography, text and other content on this website. All such rights are reserved. No responsibility can be taken for content on external websites which this site may link to or for any loss or damage that may arise from your use of them.",
            "13.2 Any use of the site or its content, including copying or storing any part other than for your own personal, non-commercial use, is prohibited without the permission of CAKESJANDK Limited. You must not modify the paper or digital copies of any materials you have printed off or downloaded in any way, and you must not use any illustrations, photographs, video or audio sequences or any graphics separately from any accompanying text. CAKESJANDK Limited's status (and that of any identified contributors) as the authors of material on our site must always be acknowledged. If you print off, copy or download any part of our site in breach of these Terms and Conditions, your right to use our site will cease immediately and you must, at our option, return or destroy any copies of the materials you have made.",
        ],
    },
    {
        id: "section-14",
        number: 14,
        title: "Reliance on Information Posted",
        blocks: [
            "14.1 Commentary and other materials posted on our site are not intended to amount to advice on which reliance should be placed. We therefore disclaim all liability and responsibility arising from any reliance placed on such materials by any visitor to our site, or by anyone who may be informed of any of its contents.",
        ],
    },
    {
        id: "section-15",
        number: 15,
        title: "Our Site Changes Regularly",
        blocks: [
            "15.1 We aim to update our site regularly, and may change the content at any time. If the need arises, we may suspend access to our site, or close it indefinitely. Any of the material on our site may be out of date at any given time, and we are under no obligation to update such material.",
        ],
    },
    {
        id: "section-16",
        number: 16,
        title: "Our Liability",
        blocks: [
            "16.1 The material displayed on our site is provided without any guarantees, conditions or warranties as to its accuracy. To the extent permitted by law, we, other members of our group of companies and third parties connected to us hereby expressly exclude:",
            "16.2 All conditions, warranties and other terms, which might otherwise be implied by statute, common law or the law of equity.",
            "16.3 Any liability for any direct, indirect or consequential loss or damage incurred by any user in connection with the supply of goods from CAKESJANDK Limited, the use of our site or in connection with the use, inability to use, or results of the use of our site, any websites linked to it and any materials posted on it, including:",
            {list: ["loss of income or revenue;", "loss of business;", "loss of profits or contracts;", "loss of anticipated savings;", "loss of data;", "loss of goodwill;", "wasted management or office time; and"], ordered: true},
            "whether caused by tort (including negligence), breach of contract or otherwise, even if foreseeable, provided that this condition shall not prevent claims for loss of or damage to your tangible property or any other claims for direct financial loss that are not excluded by any of the categories set out above.",
            "16.4 This does not affect our liability for death or personal injury arising from our negligence, nor our liability for fraudulent misrepresentation or misrepresentation as to a fundamental matter, nor any other liability which cannot be excluded or limited under applicable law.",
            "16.5 CAKESJANDK Limited's total liability to you in respect of all other losses arising under or in connection with any Contract with you, whether in contract, tort (including negligence), breach of statutory duty, or otherwise, shall in no circumstances exceed 100% of the price of the Product ordered under that Contract.",
        ],
    },
    {
        id: "section-17",
        number: 17,
        title: "Written Communications",
        blocks: [
            "17.1 Applicable laws require that some of the information or communications we send to you should be in writing. When using our site, you accept that communication with us will be mainly electronic. We will contact you by e-mail or provide you with information by posting notices on our website. For contractual purposes, you agree to this electronic means of communication and you acknowledge that all contracts, notices, information and other communications that we provide to you electronically comply with any legal requirement that such communications be in writing. This condition does not affect your statutory rights.",
        ],
    },
    {
        id: "section-18",
        number: 18,
        title: "Notices",
        blocks: [
            "18.1 All notices given by you to us must be given in writing to CAKESJANDK Limited, 185 Edgware Road W2 1ET, London or at cakesjandk@gmail.com. We may give notice to you at either the e-mail or postal address you provide to us when placing an order, or in any of the ways specified in clause 17 above. Notice will be deemed received and properly served immediately when posted on our website, 24 hours after an e-mail is sent, or three days after the date of posting of any letter. In proving the service of any notice, it will be sufficient to prove, in the case of a letter, that such letter was properly addressed, stamped and placed in the post and, in the case of an e-mail that such e-mail was sent to the specified e-mail address of the addressee.",
        ],
    },
    {
        id: "section-19",
        number: 19,
        title: "Transfer of Right and Obligations",
        blocks: [
            "19.1 The contract between you and us is binding on you and us and on our respective successors and assignees.",
            "19.2 You may not transfer, assign, charge or otherwise dispose of a Contract, or any of your rights or obligations arising under it, without our prior written consent.",
            "19.3 We may transfer, assign, charge, sub-contract or otherwise dispose of a Contract, or any of our rights or obligations arising under it, at any time during the term of the Contract.",
        ],
    },
    {
        id: "section-20",
        number: 20,
        title: "Events Outside Our Control",
        blocks: [
            "20.1 We will not be liable or responsible for any failure to perform, or delay in performance of, any of our obligations under a Contract that is caused by events outside our reasonable control (Force Majeure Event).",
            "20.2 A Force Majeure Event includes any act, event, non-happening, omission or accident beyond our reasonable control and includes in particular (without limitation) the following:",
            {list: ["strikes, lock-outs or other industrial action;", "civil commotion, riot, invasion, terrorist attack or threat of terrorist attack, war (whether declared or not) or threat or preparation for war", "fire, explosion, storm, flood, earthquake, subsidence, epidemic or other natural disaster;", "impossibility of the use of railways, shipping, aircraft, motor transport or other means of public or private transport;", "impossibility of the use of public or private telecommunications networks;", "the acts, decrees, legislation, regulations or restrictions of any government; and", "pandemic or epidemic."], ordered: true},
            "20.3 Our performance under any Contract is deemed to be suspended for the period that the Force Majeure Event continues, and we will have an extension of time for performance for the duration of that period. We will use our reasonable endeavours to bring the Force Majeure Event to a close or to find a solution by which our obligations under the Contract may be performed despite the Force Majeure Event.",
        ],
    },
    {
        id: "section-21",
        number: 21,
        title: "Waiver",
        blocks: [
            "21.1 If we fail, at any time during the term of a Contract, to insist upon strict performance of any of your obligations under the Contract or any of these terms and conditions, or if we fail to exercise any of the rights or remedies to which we are entitled under the Contract, this will not constitute a waiver of such rights or remedies and will not relieve you from compliance with such obligations.",
            "21.2 A waiver by us of any default will not constitute a waiver of any subsequent default.",
            "21.3 No waiver by us of any of these terms and conditions will be effective unless it is expressly stated to be a waiver and is communicated to you in writing in accordance with clause 18 above.",
        ],
    },
    {
        id: "section-22",
        number: 22,
        title: "Severability",
        blocks: [
            "22.1 If any court or competent authority decides that any of the provisions of these terms and Conditions or any provisions of a Contract are invalid, unlawful or unenforceable to any extent, the term will, to that extent only, be severed from the remaining terms, which will continue to be valid to the fullest extent permitted by law.",
        ],
    },
    {
        id: "section-23",
        number: 23,
        title: "Entire Agreement",
        blocks: [
            "23.1 We intend to rely upon these terms and conditions and any document expressly referred to in them in relation to the subject matter of any Contract. While we accept responsibility for statements and representations made by our duly authorised agents, please make sure you ask for any variations from these terms and conditions to be confirmed in writing.",
        ],
    },
    {
        id: "section-24",
        number: 24,
        title: "Our Right to Vary these Terms and Conditions",
        blocks: [
            "24.1 We have the right to revise and amend these terms and conditions from time to time.",
            "24.2 You will be subject to the policies and terms and conditions in force at the time that you order Products from us, unless any change to those policies or these terms and conditions is required to be made by law or governmental authority (in which case it will apply to orders previously placed by you), or if we notify you of the change to those policies or these terms and conditions before we send you the Availability Confirmation (in which case we have the right to assume that you have accepted the change to the terms and conditions, unless you notify us to the contrary within seven working days of receipt by you of the Products).",
        ],
    },
    {
        id: "section-25",
        number: 25,
        title: "Law and Jurisdiction",
        blocks: [
            "25.1 Contracts for the purchase of Products through our site and any dispute or claim arising out of or in connection with them or their subject matter or formation (including non-contractual disputes or claims) will be governed by English law. Any dispute or claim arising out of or in connection with such Contracts or their formation (including non-contractual disputes or claims) will be subject to the non-exclusive jurisdiction of the courts of England and Wales.",
        ],
    },
    {
        id: "section-26",
        number: 26,
        title: "Data Protection",
        blocks: [
            "26.1 Please refer to our Privacy Policy for the general privacy terms of the CAKESJANDK Limited Website.",
            "26.2 Personal details you provide when placing an order will only be held by CAKESJANDK Limited for the purpose of completing your order. Information will not be shared with any other party except for the purposes outlined in our Privacy Notice. You can unsubscribe to this service at any time by emailing cakesjandk@gmail.com with 'unsubscribe' in the subject line.",
            "26.3 Financial data will be encrypted by up-to-date encryption technology that will be sent directly to the payment service provider where it will be processed securely. For your own protection you must not divulge credit card information via email.",
        ],
    },
    {
        id: "section-27",
        number: 27,
        title: "Disputes",
        blocks: [
            "27.1 To resolve any disputes please contact on cakesjandk@gmail.com, placing disputes in the subject box.",
        ],
    },
    {
        id: "section-28",
        number: 28,
        title: "Governing Law",
        blocks: [
            "28.1 The English courts will have non-exclusive jurisdiction over any claim arising from, or related to, a visit to our site, although we retain the right to bring proceedings against you for breach of these conditions in your country of residence or any other relevant country. These Terms and Conditions and any dispute or claim arising out of or in connection with them or their subject matter or formation (including non-contractual disputes or claims) shall be governed by and construed in accordance with the law of England and Wales.",
        ],
    },
    {
        id: "section-29",
        number: 29,
        title: "Third Party Rights",
        blocks: [
            "29.1 A person who is not party to these terms and conditions or a Contract shall not have any rights under or in connection with them under the Contracts (Rights of Third Parties) Act 1999.",
        ],
    },
    {
        id: "section-30",
        number: 30,
        title: "Your Concerns",
        blocks: [
            "30.1 At CAKESJANDK Limited, we strive to offer an excellent level of customer service. We maintain a high level of care and attention as expected by law. Should you have any issues with our goods, services, prices or any other matter, please contact us by email to cakesjandk@gmail.com",
        ],
    },
];
