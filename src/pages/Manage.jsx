import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addStudentAPI, allStudentAPI, dltStudentAPI, editStudentAPI, singleStudentAPI } from "../api/allAPI";

const emptyStudent = { username: "", email: "", dept: "", cgpa: "", image: "" };

function Manage() {
    const [studentList, setStudentList] = useState([]);
    const [student, setStudent] = useState(emptyStudent);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);
    const isForm = window.location.pathname === "/add" || isEditing;
    const currentUser = JSON.parse(sessionStorage.getItem("user") || "null");

    const getStudents = async () => {
        const res = await allStudentAPI();
        if (res?.status === 201) {
            setStudentList(res.data.data ?? []);
        } else {
            setError(res?.response?.data?.message || "Could not load student records.");
        }
    };

    useEffect(() => {
        let active = true;
        allStudentAPI().then((res) => {
            if (!active) return;
            if (res?.status === 201) {
                setStudentList(res.data.data ?? []);
            } else {
                setError(res?.response?.data?.message || "Could not load student records.");
            }
        });
        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        if (!isEditing) return;
        const getStudent = async () => {
            const res = await singleStudentAPI(id);
            if (res?.status === 201) {
                const { username, email, dept, cgpa, image } = res.data.data;
                setStudent({ username, email, dept, cgpa, image: image || "" });
            } else {
                setError(res?.response?.data?.message || "Could not load this student.");
            }
        };
        getStudent();
    }, [id, isEditing]);

    const updateField = (event) => setStudent({ ...student, [event.target.name]: event.target.value });

    const updateImage = (event) => {
        const file = event.target.files[0];
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) {
            setError("Please choose an image smaller than 2 MB.");
            event.target.value = "";
            return;
        }
        const reader = new FileReader();
        reader.onload = () => setStudent({ ...student, image: reader.result });
        reader.readAsDataURL(file);
        setError("");
    };

    const submitStudent = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");
        setMessage("");
        const payload = { ...student, cgpa: Number(student.cgpa) };
        const res = isEditing ? await editStudentAPI(id, payload) : await addStudentAPI(payload);
        setSaving(false);
        if (res?.status === 201) {
            setMessage(isEditing ? "Student details updated." : "Student added successfully.");
            await getStudents();
            if (!isEditing) {
                setStudent(emptyStudent);
                navigate("/manage");
            } else {
                navigate("/manage");
            }
        } else {
            setError(res?.response?.data?.message || "Could not save student details.");
        }
    };

    const deleteStudent = async (studentId) => {
        const res = await dltStudentAPI(studentId);
        if (res?.status === 201) {
            setStudentList((current) => current.filter((entry) => entry._id !== studentId));
            setMessage("Student record deleted.");
        } else {
            setError(res?.response?.data?.message || "Could not delete student record.");
        }
    };

    return (
        <section className="container py-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <p className="text-primary fw-semibold mb-1">RECORDS</p>
                    <h1 className="h2 mb-0">Student management</h1>
                </div>
                {!isForm && (
                    <Link to="/add" className="btn btn-primary">
                        Add student
                    </Link>
                )}
            </div>

            {message && (
                <div className="alert alert-success" role="status">
                    {message}
                </div>
            )}
            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {isForm ? (
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-4">
                        <h2 className="h4 mb-4">{isEditing ? "Edit student" : "Add student"}</h2>
                        <form onSubmit={submitStudent}>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="username">
                                        Student name
                                    </label>
                                    <input
                                        className="form-control"
                                        id="username"
                                        name="username"
                                        value={student.username}
                                        onChange={updateField}
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                        className="form-control"
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={student.email}
                                        onChange={updateField}
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="dept">
                                        Department
                                    </label>
                                    <input
                                        className="form-control"
                                        id="dept"
                                        name="dept"
                                        value={student.dept}
                                        onChange={updateField}
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="cgpa">
                                        CGPA
                                    </label>
                                    <input
                                        className="form-control"
                                        type="number"
                                        id="cgpa"
                                        name="cgpa"
                                        min="0"
                                        max="10"
                                        step="0.01"
                                        value={student.cgpa}
                                        onChange={updateField}
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="image">
                                        Student image (optional)
                                    </label>
                                    <input
                                        className="form-control"
                                        type="file"
                                        id="image"
                                        accept="image/*"
                                        onChange={updateImage}
                                    />
                                    <div className="form-text">Choose an image up to 2 MB.</div>
                                </div>
                                {student.image && (
                                    <div className="col-12">
                                        <img
                                            src={student.image}
                                            alt="Student preview"
                                            className="rounded border"
                                            style={{ width: 96, height: 96, objectFit: "cover" }}
                                        />
                                        <button
                                            className="btn btn-sm btn-link text-danger"
                                            type="button"
                                            onClick={() => setStudent({ ...student, image: "" })}
                                        >
                                            Remove image
                                        </button>
                                    </div>
                                )}
                            </div>
                            <div className="d-flex gap-2 mt-4">
                                <button className="btn btn-primary" type="submit" disabled={saving}>
                                    {saving ? "Saving…" : isEditing ? "Save changes" : "Add student"}
                                </button>
                                <Link className="btn btn-outline-secondary" to="/manage">
                                    Cancel
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th>ID</th>
                                    <th>Image</th>
                                    <th>Student</th>
                                    <th>Email</th>
                                    <th>Department</th>
                                    <th>CGPA</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {studentList.length > 0 ? (
                                    studentList.map((entry, index) => (
                                        <tr key={entry._id}>
                                            <td>{index + 1}</td>
                                            <td>
                                                {entry.image ? (
                                                    <img
                                                        src={entry.image}
                                                        alt={`${entry.username}`}
                                                        className="rounded-circle"
                                                        style={{ width: 40, height: 40, objectFit: "cover" }}
                                                    />
                                                ) : (
                                                    <span className="text-secondary">-</span>
                                                )}
                                            </td>
                                            <td className="fw-semibold">{entry.username}</td>
                                            <td>{entry.email}</td>
                                            <td>{entry.dept}</td>
                                            <td>{entry.cgpa}</td>
                                            <td className="text-nowrap">
                                                {String(entry.ownerId) === currentUser?.id && <>
                                                <Link
                                                    to={`/edit/${entry._id}`}
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => deleteStudent(entry._id)}
                                                >
                                                    Delete
                                                </button>
                                                </>}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="text-center text-secondary py-5">
                                            No students found. Add a student to get started.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Manage;
