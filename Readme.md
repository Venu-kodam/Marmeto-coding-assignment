# 🛒 Buy 3 and Save 30% – Shopping Cart Bundle

This project is a **responsive shopping cart application** that allows users to create a bundle of products. When a user adds **3 or more products**, they automatically receive a **30% discount**. The UI dynamically shows **added items, remaining skeleton placeholders, progress bar**, and a **summary section with discount and subtotal calculation**.

---

## 🚀 Features

- Add or remove products from the bundle  
- Dynamic skeleton placeholders (always shows 3 slots)  
- Quantity increment/decrement for each bundled item  
- Auto discount calculation (**30%** off for 3+ items)  
- Progress bar showing selection progress  
- "Add to Cart" button becomes active only after selecting 3 items  
- Responsive design for mobile screens  

---

## 🖼️ UI Preview

### 🛍️ Products List
- Displays all available products with images, names, and prices  
- "Add to Bundle" button with toggle state  

### 📦 Bundle Section
- Shows up to **3 products** with:
  - Quantity controls (`+`, `−`)  
  - Remove item option (trash icon)  
- Skeleton placeholders for unfilled slots  

### 💰 Summary
- Displays:
  - Discount amount  
  - Subtotal (after discount)  
- Progress bar indicating bundle completion  
- "Add to Cart" button that activates after 3 items  

---

## 🛠️ Tech Stack

- **HTML5** – Structure  
- **CSS3** – Styling (responsive layout, skeleton loaders)  
- **JavaScript (ES6)** – Dynamic bundle management and discount calculation  
- **Font Awesome** – Icons for buttons and controls  

---

## 📂 Project Structure
/assets
├── photo1.jpg
├── photo2.jpg
├── photo3.jpg
├── photo4.jpg
├── photo5.jpg
├── photo6.jpg
├── photo7.jpg
└── icons/
├── Check.svg
├── CaretRight.svg
└── Plus.svg
index.html
style.css
script.js
README.md

### Key JavaScript Logic
- **Bundle management:**
  - Adds/removes items from a dynamic array
  - Prevents duplicates

- **Skeleton slots:**
  - Always displays 3 slots
  - Empty slots automatically show skeletons

- **Discount calculation:**
  - 30% off subtotal if bundle.length >= 3

- **Button state:**
  - Disabled until 3 items selected
  - Changes text to "Added to Cart" when clicked

  ### Preview
  Check out the preview here: [Preview](https://marmeto-coding-assignment.netlify.app/)