export const validateForm = (values) => {
    const errors = {};
    if (!values.name) {
        errors.name = 'name is required';
    } else if (values.name.length < 3) {
        errors.name = 'name must at least 3 character';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email) {
        errors.email = 'email is required';
    } else if (!emailRegex.test(values.email)) {
        errors.email = 'Invalid email format';
    }
    const phoneRegex = /^\d+$/;
    if (!values.phone) {
        errors.phone = 'Phone is required';
    } else if (!phoneRegex.test(values.phone)) {
        errors.phone = 'Only numbers are allowed in phone';
    }
    if (!values.image) {
        errors.image = 'Image URL is required';
    } else if (!values.image.startsWith('http')) {
        errors.image = 'Enter a valid image URL (starting with http)';
    }

    return errors;
};
