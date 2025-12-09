// @ts-nocheck
import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner } from "react-bootstrap";

export default function Home() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // API Call
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching API:", error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div style={{ textAlign: "center", marginTop: "50px" }}>
                <Spinner animation="border" role="status" />
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <Container style={{ padding: "20px" }}>
            <Row className="g-3">
                {users.slice(0, 9).map((user) => (
                    <Col key={user.id} xs={12} sm={6} md={3}>
                        <Card style={{ height: "320px", borderRadius: "15px" }}>
                            <Card.Img
                                variant="top"
                                style={{ height: "160px", objectFit: "cover" }}
                                src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                                alt={user.name}
                            />
                            <Card.Body>
                                <Card.Title>{user.name}</Card.Title>
                                <Card.Text>
                                    <div>{user.email}</div>
                                    <div>{user.address.city}</div>
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}
