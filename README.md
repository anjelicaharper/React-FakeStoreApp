# Fake Store App

# Description
This project is a FakeStore E-Commerce App built with React, React Router, Axios, and React Bootstrap. The goal was to practice state management, API interactions, and component-based architecture while building a functional front-end application.

Users can view, add, update, and delete products dynamically using the FakeStoreAPI, which simulates an e-commerce backend. Although the API responds as if changes were made, the data does not actually persist — this is intentional for testing and learning purposes.

This project helped me practice React concepts like `useState`, `useEffect`, props, routing, and building reusable components. It also reinforced working with forms, handling API requests, and managing UI states like loading and error messages.

## Features
  **Home Page:**  
    Displays a welcome message and a button to go to the Product Listing page.
    
  **Product Listing Page:**  
    Fetches products from the FakeStoreAPI and displays them in a responsive card layout with **image, title, price**, and **view details** button.
    
  **Product Details Page:**  
    Shows detailed information for a single product and includes **Edit** and **Delete** functionality.
    
  **Add Product Page:**  
    Form to create a new product. On submission, the product is sent to the FakeStoreAPI with a success or error message.
    
  **Edit Product Page:**  
    Allows editing an existing product. Pre-fills the form with existing data and submits updates to the API.
    
  **Delete Product:**  
    Users can delete a product from the Product Details page with a confirmation prompt.
    
  **Responsive Design:**  
    Uses **React Bootstrap** to ensure the app works well on mobile and desktop.
    
  **Loading and Error Handling:**  
    Displays spinners while fetching data and alerts when API requests fail.
    
  **Navigation:**  
    Navbar with links to Home, Product Listing, and Add Product pages, working on all screen sizes.

## Notes
This project was really helpful for me to practice React and understand how front-end apps interact with APIs. Since I’m using FakeStoreAPI, the changes I make like adding, editing, or deleting products don’t actually stick, but it’s great for testing and seeing how the app would work in a real scenario. I also added a lot of `console.log()` statements throughout the app so I could see how state and props change, and it really helped me understand the flow of data in React.