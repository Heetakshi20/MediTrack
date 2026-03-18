import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div style={styles.container}>
            {/* Navigation Bar */}
            <nav style={styles.navbar}>
                <h1 style={styles.logo}>💊 MediTrack</h1>
                <div>
                    <Link to="/login" style={styles.navLink}>Login</Link>
                    <Link to="/register" style={styles.navButton}>Get Started</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <header style={styles.hero}>
                <h2 style={styles.heroTitle}>Smart Pharmacy Management</h2>
                <p style={styles.heroSubtitle}>
                    A secure, scalable role-based backend system built for modern healthcare. 
                    Manage inventory, track stock, and separate user permissions effortlessly.
                </p>
                <div style={styles.ctaGroup}>
                    <Link to="/register" style={styles.primaryBtn}>Create an Account</Link>
                    <Link to="/login" style={styles.secondaryBtn}>Go to Dashboard</Link>
                </div>
            </header>

            {/* Features Section */}
            <section style={styles.features}>
                <div style={styles.featureCard}>
                    <h3 style={styles.featureTitle}>🔒 Secure Access</h3>
                    <p style={styles.featureText}>Industry-standard JWT authentication keeps your data perfectly safe and encrypted.</p>
                </div>
                <div style={styles.featureCard}>
                    <h3 style={styles.featureTitle}>👥 Role-Based Logic</h3>
                    <p style={styles.featureText}>Admins have full CRUD control over inventory, while standard users can safely browse.</p>
                </div>
                <div style={styles.featureCard}>
                    <h3 style={styles.featureTitle}>⚡ Fast & Scalable</h3>
                    <p style={styles.featureText}>Built with a modular Node.js/Mongoose architecture, ready for caching and microservices.</p>
                </div>
            </section>
        </div>
    );
};

const styles = {
    container: { fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#f8f9fa', minHeight: '100vh' },
    navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 50px', backgroundColor: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    logo: { margin: 0, color: '#0056b3', fontSize: '24px' },
    navLink: { textDecoration: 'none', color: '#555', fontWeight: 'bold', marginRight: '20px', fontSize: '16px' },
    navButton: { textDecoration: 'none', backgroundColor: '#0056b3', color: 'white', padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', transition: '0.2s' },
    hero: { textAlign: 'center', padding: '100px 20px', backgroundColor: '#0056b3', color: 'white' },
    heroTitle: { fontSize: '48px', margin: '0 0 20px 0', fontWeight: '900' },
    heroSubtitle: { fontSize: '20px', maxWidth: '600px', margin: '0 auto 40px auto', lineHeight: '1.6', opacity: '0.9' },
    ctaGroup: { display: 'flex', justifyContent: 'center', gap: '20px' },
    primaryBtn: { textDecoration: 'none', backgroundColor: 'white', color: '#0056b3', padding: '15px 30px', borderRadius: '30px', fontSize: '18px', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' },
    secondaryBtn: { textDecoration: 'none', backgroundColor: 'transparent', color: 'white', padding: '15px 30px', borderRadius: '30px', fontSize: '18px', fontWeight: 'bold', border: '2px solid white' },
    features: { display: 'flex', justifyContent: 'center', gap: '30px', padding: '80px 50px', flexWrap: 'wrap' },
    featureCard: { backgroundColor: 'white', padding: '30px', borderRadius: '10px', width: '300px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', textAlign: 'center' },
    featureTitle: { color: '#333', fontSize: '20px', marginBottom: '15px' },
    featureText: { color: '#666', lineHeight: '1.6' }
};

export default Landing;