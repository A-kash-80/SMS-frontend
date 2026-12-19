import { Link, NavLink } from 'react-router-dom'

function Header({user,onLogout}) {
    return (
        <header className="bg-white border-bottom">
            <nav className="container d-flex align-items-center gap-3 gap-md-4 py-3" aria-label="Main navigation">
                <NavLink className="d-inline-flex align-items-center gap-2 text-decoration-none text-dark fw-bold fs-5" to="/" aria-label="Studently home">
                    <span className="d-flex align-items-center justify-content-center rounded-3 bg-primary-subtle text-primary px-2 py-1" aria-hidden="true">S</span>
                    <span>Studently</span>
                </NavLink>
                {user && <div className="d-flex align-items-center gap-1 gap-md-2">
                    <NavLink to="/" end className={({isActive})=>`nav-link rounded-3 px-2 px-md-3 py-2${isActive?' active bg-primary-subtle text-primary':' text-secondary'}`}>Overview</NavLink>
                    <NavLink to="/manage" className={({isActive})=>`nav-link rounded-3 px-2 px-md-3 py-2${isActive?' active bg-primary-subtle text-primary':' text-secondary'}`}>Students</NavLink>
                </div>}
                <div className="ms-auto d-flex align-items-center gap-2">
                    {user ? <>
                        <span className="text-secondary small d-none d-md-inline">{user.username}</span>
                        <button className="btn btn-sm btn-outline-secondary" type="button" onClick={onLogout}>Log out</button>
                    </> : <>
                        <Link className="btn btn-sm btn-outline-primary" to="/login">Log in</Link>
                        <Link className="btn btn-sm btn-primary" to="/register">Register</Link>
                    </>}
                </div>
            </nav>
        </header>
    )
}

export default Header
