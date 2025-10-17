// app/controllers/customerController.js
import Customer from "../models/Customer.js";

// GET all customers
export const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD a customer
export const addCustomer = async (req, res) => {
  try {
    const { name, contact_info, status } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });

    const customer = await Customer.create({ name, contact_info, status });
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE a customer
export const updateCustomer = async (req, res) => {
  try {
    const updated = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Customer not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE a customer
export const deleteCustomer = async (req, res) => {
  try {
    const removed = await Customer.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: "Customer not found" });
    res.json({ message: "Customer removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


