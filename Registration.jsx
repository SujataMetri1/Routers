import { useFormik } from 'formik';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import * as Yup from "yup"

function Registration() {
    const navigate = useNavigate();
    const [submitted, setSubmitted] = useState(false);

    const validationSchema = Yup.object({
        name: Yup.string().required("Name is required"),
        email: Yup.string().email("Invalid email").required("Email is required"),
        password: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Password is required")
    });

    const formik = useFormik({
        initialValues: { name: "", email: "", password: "" },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            console.log("data submitted", values);
            setSubmitted(true);
            navigate(`/profile/${values.name} ${values.email}`);
            resetForm();
        }
    });

    return (
        <div>
            <form onSubmit={formik.handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                />
                {formik.errors.name && <p style={{ color: "red" }}>{formik.errors.name}</p>}

                <input
                    type="text"
                    name="email"
                    placeholder="Email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                />
                {formik.errors.email && <p style={{ color: "red" }}>{formik.errors.email}</p>}

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                />
                {formik.errors.password && <p style={{ color: "red" }}>{formik.errors.password}</p>}

                <button type='submit'>Submit</button>
            </form>

            {submitted && (
                <div>
                    <h1>Data is Submitted:</h1>
                    <p>Name: {formik.values.name}</p>
                    <p>Email: {formik.values.email}</p>
                    <p>Password: {formik.values.password}</p>
                </div>
            )}
        </div>
    )
}

export default Registration;