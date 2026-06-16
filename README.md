# Playwright Automation Assignment

## Overview

This project contains automated UI test cases developed using Playwright with TypeScript.

## Website Under Test

https://automationexercise.com

## Technologies Used

- Playwright
- TypeScript
- JSON Test Data
- HTML Reports

## Project Structure

```text
PlaywrightAssignment
│
├── tests
├── test-data
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd PlaywrightAssignment
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Execute Tests

Run all tests:

```bash
npx playwright test
```

## View HTML Report

```bash
npx playwright show-report
```

## Test Coverage

### Home Page
- Verify Home Page Title

### Navigation
- Navigate to Home Page
- Navigate to Products Page
- Navigate to Login Page
- Navigate to Contact Us Page

### Login
- Open Login Page
- Invalid Login

### Search
- Search Existing Product
- Search Men Tshirt
- Search Non Existing Product
- Search With Empty Value

### Cart
- Open Cart Page
- Cart Page Title Visible
- Continue Shopping Button Check

### Contact Us
- Open Contact Page
- Verify Contact Form Visible
- Verify Email Field Visible

### Products
- Open Products Page
- Verify Products List Visible
- View Product Details

## Results

- Total Test Cases: 20
- Status: All Tests Passed

## Author

Binil Yohannan