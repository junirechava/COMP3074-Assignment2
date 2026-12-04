# COMP3074 - Assignment 2

## React Native Pay Calculator

This project is a React Native Pay Calculator created for COMP3074 - Mobile Application Development I.

The application allows the user to enter:

- Hours worked
- Hourly rate
- Tax rate

The application calculates:

- Regular pay
- Overtime pay
- Total pay
- Tax

Overtime is calculated at 1.5 times the hourly rate for hours worked over 40.

---

## Navigation

The application uses React Navigation with a Drawer Navigator.

The drawer includes:

- Pay Calculator
- About

The About screen displays the student's full name and student ID.

---

## Technologies Used

- React Native
- Expo
- JavaScript
- React Navigation
- Drawer Navigator
- Android Emulator

---

## Application Screenshots

### Regular Pay Example

40 hours worked at $20 per hour with a 13% tax rate.

![Regular Pay Calculator](screenshots/pay_calculator_regular.png)

### Overtime Pay Example

100 hours worked at $10 per hour with a 13% tax rate.

In this example:

- Regular Pay: $400.00
- Overtime Pay: $900.00
- Total Pay: $1300.00
- Tax: $52.00

The tax is calculated only from the regular pay because the assignment uses this formula:

`tax = pay × tax_rate`

The overtime pay is calculated separately and is not included in the tax calculation.

![Overtime Pay Calculator](screenshots/pay_calculator_overtime.png)

---

## Student Information

**Name:** Jorge Josmer Duvan Echavarria Quinones

**Student ID:** 101507702

**Course:** COMP3074 - Mobile Application Development I

---

## How to Run the Application

Install the project dependencies:

```bash
npm install