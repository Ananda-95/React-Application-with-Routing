import React, { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";

export default function FormA() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        age: "",
        dateOfBirth: "",
        gender: "",
        hobbies: [],
        country: "",
        bio: "",
        file: null,
    });

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        if (type === "checkbox") {
            let newHobbies = [...formData.hobbies];
            if (checked) {
                newHobbies.push(value);
            } else {
                newHobbies = newHobbies.filter((hobby) => hobby !== value);
            }
            setFormData({ ...formData, hobbies: newHobbies });
        } else if (type === "file") {
            setFormData({ ...formData, file: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data:", formData);
        alert("Form submitted! Check console for data.");
    };

    return (
        <div className="p-4">
            <h2 className="mb-4">Bootstrap Responsive Form</h2>
            <Form onSubmit={handleSubmit}>
                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="name">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="email">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="password">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="age">
                            <Form.Label>Age</Form.Label>
                            <Form.Control
                                type="number"
                                name="age"
                                value={formData.age}
                                onChange={handleChange}
                                min={1}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="dateOfBirth">
                            <Form.Label>Date of Birth</Form.Label>
                            <Form.Control
                                type="date"
                                name="dateOfBirth"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group>
                            <Form.Label>Gender</Form.Label>
                            <div>
                                <Form.Check
                                    inline
                                    type="radio"
                                    label="Male"
                                    name="gender"
                                    value="Male"
                                    checked={formData.gender === "Male"}
                                    onChange={handleChange}
                                />
                                <Form.Check
                                    inline
                                    type="radio"
                                    label="Female"
                                    name="gender"
                                    value="Female"
                                    checked={formData.gender === "Female"}
                                    onChange={handleChange}
                                />
                            </div>
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group className="mb-3">
                    <Form.Label>Hobbies</Form.Label>
                    <div>
                        {["Reading", "Traveling", "Sports"].map((hobby) => (
                            <Form.Check
                                inline
                                key={hobby}
                                type="checkbox"
                                label={hobby}
                                name="hobbies"
                                value={hobby}
                                checked={formData.hobbies.includes(hobby)}
                                onChange={handleChange}
                            />
                        ))}
                    </div>
                </Form.Group>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="country">
                            <Form.Label>Country</Form.Label>
                            <Form.Select
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                            >
                                <option value="">--Select--</option>
                                <option value="Netherlands">Netherlands</option>
                                <option value="USA">USA</option>
                                <option value="India">India</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="bio">
                            <Form.Label>Bio</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={4}
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group className="mb-3">
                    <Form.Label>Profile Picture</Form.Label>
                    <Form.Control type="file" name="file" onChange={handleChange} />
                    {formData.file && (
                        <div className="mt-2">Selected File: {formData.file.name}</div>
                    )}
                </Form.Group>

                <div className="text-center mt-3">
                    <Button type="submit" variant="primary" className="w-25">
                        Submit
                    </Button>
                </div>

            </Form>
        </div>
    );
}
