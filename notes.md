# Quote System
As a group of software engineers with a company that sells plant repair services via a network of sales people, you are tasked to build a new system that enables the sales force to record their quotes via the Internet. The system will maintain a database of sales associates, handle the recording of sales quotes, establish and fulfill purchase orders. The system will also assign sales commissions for the sales associate.

A sales associate is presented with a custom quote tracking program which can be run anywhere on an Internet platform. After the associate logs in (s)he can enter sales quotes for customers. Quotes are entered for existing customers, their information is maintained in a company legacy database with customer name, address, and contact info (details provided later). A quote consists of multiple line items. Each line item has a free form description and a price. The associate can also attach secret notes of free form text. The quote is entered into a new quote database. The associate also attaches a customer e-mail address to the quote, which is used as e-mail destination for communication as the quote is processed. The associate can edit quotes until (s)he finalizes the quote.

The second interface to the system runs in-house at company headquarters: finalized quotes can be retrieved, line items added, edited or removed, and prices can be changed. A discount can be given either as percentage or amount. All line items and the discount are computed into the final price quoted. The secret notes added by the sales associate can be reviewed, and new ones added. The quotes are updated in the quote database: either left unresolved, or sanctioned. Sanctioned quotes are considered complete and sent out via e-mail to the customer. The email contains all quote data except the secret notes.

The third interface (also in-house) allows to convert a quote into a purchase order once the customer has indicated to go ahead with the order (the go ahead is given outside of the scope of this system, e.g. via phone or snail mail). At this time an additional final discount can be entered. The final amount is computed. The purchase order is then sent to an external processing system (details provided later) which answers with a processing date and sales commission rate for the sales associate. The commission is computed and recorded for the quote and in the sales associateâ€™s accumulated commission. An email is sent to the customer with all the purchase details, including the processing date.

And lastly, there will be an administrative interface to maintain sales associate and quote information. Sales associate information contains their name, user id, password, accumulated commission, and address. The interface allows to view, add, edit and delete sales associate records. It also allows to search and view quotes based on status (finalized, sanctioned, ordered), date range, sales associate, and customer.

# TO DO
[] sketch schema of apps (associates, customers, quotes -> quote_items & quote_ntoes (notes w/ author), purchase_orders, commissions), write in server/schema.sql
[] connect uni's marist to web app

TEST LOGIN:
    John Doe
    testpass

ASSOCIATE
    - logs in (associate data handled by admin)
    -> new quote for customer:
        - select from queried list of customers (including number of quotes)
        - create new quote after selecting customer
        - show customer name and address and prompt to enter required email
        - create list items with a set name and price (lockable/unlockable)
        - add secret notes (a list of strings)
        - apply discount (percentage or amount)
        - add total of list items and apply discount
        - create quote to be held before finalizing or finalize quote to send to HQ

    -> list current quotes from associate (including number of quotes)
        - associate can edit quotes before finalizing
        
FINALIZE QUOTES -- HQ
    - HQ view shows all finalized quotes (including number of quotes; admins don't login?)
    - FINALIZED quotes:
        - cannot edit/remove already listed items 
        - cannot change email
        - 



associates
    first_name
    last_name   
    role        -- role of associate (associate, hq, admin)
    password

customers

quotes
    customer_id     -- id of customer placing order
    email           -- required email
    state           -- state of quote (created, finalized, sanctioned)
    
    quote_items     -- list of list items 
        name        -- name of one list item
        price       -- price of one list item

    quote_notes     -- list of strings as notes

purchase_orders

commissions