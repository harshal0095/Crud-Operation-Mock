import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const Form = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        image: ""
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initialData) {
            setForm(initialData);
        } else {
            setForm({ name: "", email: "", phone: "", image: "" });
        }
        setErrors({});
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const validate = () => {
        let err = {};
        if (form.name.trim().length < 3) err.name = "Name must be least 3 characters";
        if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) err.email = "Please enter a valid email";
        if (!/^[0-9]{10}$/.test(form.phone)) err.phone = "Enter a valid 10-digit phone number";
        if (!form.image) err.image = "Image URL is required";

        setErrors(err);
        return Object.keys(err).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(form);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>{initialData ? "Edit User" : "Add New User"}</h2>
                    <button className="close-btn" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                        {errors.name && <span className="error">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="john@example.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                        {errors.email && <span className="error">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            type="text"
                            placeholder="1234567890"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                        {errors.phone && <span className="error">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                        <label>Profile Image URL</label>
                        <input
                            type="text"
                            placeholder="https://example.com/image.jpg"
                            value={form.image}
                            onChange={(e) => setForm({ ...form, image: e.target.value })}
                        />
                        {errors.image && <span className="error">{errors.image}</span>}
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">
                            {initialData ? "Update User" : "Add User"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Form;
