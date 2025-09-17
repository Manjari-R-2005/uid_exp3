# React Calculator

A modern calculator application built with React that performs basic arithmetic operations using React's state management.

## Features

- Basic arithmetic operations: addition (+), subtraction (-), multiplication (×), division (÷)
- Clear function (AC)
- Decimal point support
- Modern, responsive UI design
- State management using React hooks (useState)

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the calculator in your browser.

## How It Works

The calculator uses React's `useState` hook to manage:
- Current display value
- Previous value for calculations
- Current operation
- Whether waiting for a new operand

The state management ensures smooth operation flow and proper calculation sequencing.
