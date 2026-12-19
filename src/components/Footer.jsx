function Footer() {
    return (
        <footer className="mt-auto border-top bg-white text-secondary small">
            <div className="container d-flex align-items-center justify-content-between gap-3 py-3">
                <span><span className="text-dark fw-semibold">Student Management System</span> · Student records, organized.</span>
                <span>© {new Date().getFullYear()} Student Management System</span>
            </div>
        </footer>
    );
}

export default Footer;
