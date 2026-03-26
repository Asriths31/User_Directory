import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function UserDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUserDetail = async () => {
            try {
                setIsLoading(true);
                const result = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
                setUser(result.data);
                setError(null);
            } catch (err) {
                setError("Failed to load user details");
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchUserDetail();
    }, [id]);

    if (isLoading) {
        return <div className="detail-container"><div className="loading">Loading user details...</div></div>;
    }

    if (error) {
        return <div className="detail-container"><div className="error">{error}</div></div>;
    }

    return (
        <div className="detail-container">
            <button onClick={() => navigate('/')} className="back-btn">
                ← Back to Dashboard
            </button>
            
            {user && (
                <div className="detail-card">
                    <div className="detail-header">
                        <h1>{user.name}</h1>
                        <p className="username">@{user.username}</p>
                    </div>

                    <div className="detail-sections">
                        {/* Contact Information */}
                        <section className="detail-section">
                            <h2>Contact Information</h2>
                            <div className="info-grid">
                                <div className="info-item">
                                    <label>Email</label>
                                    <p>{user.email}</p>
                                </div>
                                <div className="info-item">
                                    <label>Phone</label>
                                    <p>{user.phone}</p>
                                </div>
                                <div className="info-item">
                                    <label>Website</label>
                                    <p>{user.website}</p>
                                </div>
                            </div>
                        </section>

                        {/* Address Information */}
                        <section className="detail-section">
                            <h2>Address</h2>
                            <div className="info-grid">
                                <div className="info-item">
                                    <label>Street</label>
                                    <p>{user.address?.street}</p>
                                </div>
                                <div className="info-item">
                                    <label>Suite</label>
                                    <p>{user.address?.suite}</p>
                                </div>
                                <div className="info-item">
                                    <label>City</label>
                                    <p>{user.address?.city}</p>
                                </div>
                                <div className="info-item">
                                    <label>Zipcode</label>
                                    <p>{user.address?.zipcode}</p>
                                </div>
                                {user.address?.geo && (
                                    <>
                                        <div className="info-item">
                                            <label>Latitude</label>
                                            <p>{user.address.geo.lat}</p>
                                        </div>
                                        <div className="info-item">
                                            <label>Longitude</label>
                                            <p>{user.address.geo.lng}</p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </section>

                        {/* Company Information */}
                        <section className="detail-section">
                            <h2>Company</h2>
                            <div className="info-grid">
                                <div className="info-item">
                                    <label>Company Name</label>
                                    <p>{user.company?.name}</p>
                                </div>
                                <div className="info-item">
                                    <label>Catch Phrase</label>
                                    <p>{user.company?.catchPhrase}</p>
                                </div>
                                <div className="info-item">
                                    <label>Business Service</label>
                                    <p>{user.company?.bs}</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            )}
        </div>
    );
}

export default UserDetail;
