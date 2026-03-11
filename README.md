⚡ MERN Practice Project: Connecting Backend to Frontend

I recently built a mini MERN workflow to understand how React (frontend) talks to Express (backend). Here’s what I learned and implemented:

🛠 Backend (Express + Node.js)

Created a route /products that returns a JSON array of products with id, name, price, and image URL.

Enabled CORS (Cross-Origin Resource Sharing) so my React app (running on port 5173) can fetch data from the backend (running on port 5000).

Used express.json() middleware → this parses incoming JSON requests into usable JavaScript objects (req.body). Without it, Express wouldn’t know how to interpret the request body.

🎨 Frontend (React + TypeScript)

Built a Products.tsx component that fetches data from /products and displays it in a grid layout with product cards.

Each card shows the product’s image, name, and price with clean styling.

Learned that in React, component names must start with a capital letter. If you write <printingProducts />, React thinks it’s a custom HTML tag, not a component. That’s why you get the error:

Property 'printingProducts' does not exist on type 'JSX.IntrinsicElements'.

Fixed this by naming the component PrintingProducts and using <PrintingProducts />.

🧠 Key Takeaways

Headers vs Body:

Header (Content-Type: application/json) tells the backend the format of the data.

Body (JSON.stringify(...)) is the actual data being sent.

Parsing: Express converts raw JSON text into a JavaScript object (req.body) using express.json().

CORS: Essential when frontend and backend run on different ports.

UI Styling: Even simple inline styles can make product cards look like a real e‑commerce interface.
