import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Briefcase,
    Send,
    CalendarDays,
    CheckCircle2,
    XCircle,
    Search,
    Plus,
    Pencil,
    Trash2,
    LogOut,
    Building2,
    ExternalLink
} from "lucide-react";
import API from "../services/api";

function StatCard({ label, value, icon: Icon, tone }) {
    return (
        <article className={`stat-card stat-card--${tone}`}>
            <div className="stat-card__icon" aria-hidden="true">
                <Icon size={22} strokeWidth={2} />
            </div>
            <div>
                <p>{label}</p>
                <strong>{value}</strong>
            </div>
        </article>
    );
}

function ApplicationCard({ application, onEdit, onDelete }) {
    return (
        <article className="application-card">
            <div className="application-card__top">
                <div className="company-mark" aria-hidden="true">
                    <Building2 size={20} />
                </div>
                <div className="application-card__title">
                    <h3>{application.company}</h3>
                    <p>{application.role}</p>
                </div>
                <span className={`status-badge status-badge--${application.status.toLowerCase()}`}>
                    {application.status}
                </span>
            </div>

            <div className="application-card__meta">
                {application.applicationDate && (
                    <span>
                        Applied {new Date(application.applicationDate).toLocaleDateString()}
                    </span>
                )}
                {application.jobLink && (
                    <a href={application.jobLink} target="_blank" rel="noreferrer">
                        <ExternalLink size={15} />
                        Job link
                    </a>
                )}
            </div>

            <div className="application-card__actions">
                <button type="button" className="icon-button" onClick={() => onEdit(application)}>
                    <Pencil size={16} />
                    Edit
                </button>
                <button type="button" className="icon-button icon-button--danger" onClick={() => onDelete(application._id)}>
                    <Trash2 size={16} />
                    Delete
                </button>
            </div>
        </article>
    );
}

function Dashboard() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const initialForm = {
        company: "",
        role: "",
        status: "Applied",
        applicationDate: "",
        jobLink: ""
    };

    const [form, setForm] = useState(initialForm);
    const [editId, setEditId] = useState(null);

    const fetchApplications = async () => {
        try {
            const res = await API.get("/applications");
            setApplications(res.data);
        } catch (err) {
            setError("Unable to load applications");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const data = { ...form };

            if (!data.applicationDate) {
                delete data.applicationDate;
            }

            if (editId) {
                await API.put(`/applications/${editId}`, data);
            } else {
                await API.post("/applications", data);
            }

            setForm(initialForm);
            setEditId(null);
            await fetchApplications();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Operation failed"
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this application?")) {
            return;
        }

        try {
            await API.delete(`/applications/${id}`);
            await fetchApplications();
        } catch {
            setError("Delete failed");
        }
    };

    const handleEdit = (app) => {
        setEditId(app._id);

        setForm({
            company: app.company,
            role: app.role,
            status: app.status,
            applicationDate:
                app.applicationDate?.slice(0, 10) || "",
            jobLink: app.jobLink || ""
        });
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const statuses = [
        "Applied", "Interview", "Selected", "Rejected"
    ];

    const stats = [
        { label: "Total applications", value: applications.length, icon: Briefcase, tone: "blue" },
        { label: "Applied", value: applications.filter(a => a.status === "Applied").length, icon: Send, tone: "violet" },
        { label: "Interview scheduled", value: applications.filter(a => a.status === "Interview").length, icon: CalendarDays, tone: "amber" },
        { label: "Selected", value: applications.filter(a => a.status === "Selected").length, icon: CheckCircle2, tone: "green" },
        { label: "Rejected", value: applications.filter(a => a.status === "Rejected").length, icon: XCircle, tone: "red" }
    ];

    const filtered = applications.filter((app) =>
        app.company.toLowerCase().includes(
            search.toLowerCase()
        ) &&
        (filter === "All" || app.status === filter)
    );

    return (
        <main className="dashboard">
            <header className="topbar">
                <div>
                    <p className="eyebrow">Internship overview</p>
                    <h1>InternTrack Dashboard</h1>
                </div>
                <button type="button" className="logout-button" onClick={logout}>
                    <LogOut size={17} />
                    Logout
                </button>
            </header>

            {error && <p className="error">{error}</p>}

            <div className="stats">
                {stats.map((stat) => (
                    <StatCard key={stat.label} {...stat} />
                ))}
            </div>

            <section className="dashboard-grid">
                <form className="panel application-form" onSubmit={handleSubmit}>
                    <div className="panel-heading">
                        <div>
                            <p className="eyebrow">{editId ? "Update record" : "New record"}</p>
                            <h2>{editId ? "Edit application" : "Add application"}</h2>
                        </div>
                        {editId ? null : <div className="panel-heading__icon"><Plus size={20} /></div>}
                    </div>

                    <div className="form-grid">
                        <label>
                            Company
                            <input
                                placeholder="Company name"
                                value={form.company}
                                onChange={e => setForm({
                                    ...form, company: e.target.value
                                })}
                                required
                            />
                        </label>

                        <label>
                            Job role
                            <input
                                placeholder="Job role"
                                value={form.role}
                                onChange={e => setForm({
                                    ...form, role: e.target.value
                                })}
                                required
                            />
                        </label>

                        <label>
                            Status
                            <select
                                value={form.status}
                                onChange={e => setForm({
                                    ...form, status: e.target.value
                                })}
                            >
                                {statuses.map(s => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        </label>

                        <label>
                            Application date
                            <input
                                type="date"
                                value={form.applicationDate}
                                onChange={e => setForm({
                                    ...form,
                                    applicationDate: e.target.value
                                })}
                            />
                        </label>

                        <label className="form-grid__wide">
                            Job link
                            <input
                                type="url"
                                placeholder="https://..."
                                value={form.jobLink}
                                onChange={e => setForm({
                                    ...form, jobLink: e.target.value
                                })}
                            />
                        </label>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="primary-button">
                            {editId ? <Pencil size={17} /> : <Plus size={17} />}
                            {editId ? "Update application" : "Add application"}
                        </button>

                        {editId && (
                            <button type="button" className="secondary-button" onClick={() => {
                                setEditId(null);
                                setForm(initialForm);
                            }}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>

                <section className="panel applications-panel">
                    <div className="panel-heading applications-heading">
                        <div>
                            <p className="eyebrow">Application list</p>
                            <h2>My applications</h2>
                        </div>
                        <span className="result-count">{filtered.length} result{filtered.length === 1 ? "" : "s"}</span>
                    </div>

                    <div className="filters">
                        <label className="search-field">
                            <Search size={17} aria-hidden="true" />
                            <input
                                placeholder="Search company..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </label>

                        <select
                            aria-label="Filter applications by status"
                            value={filter}
                            onChange={e => setFilter(e.target.value)}
                        >
                            <option>All</option>
                            {statuses.map(s => (
                                <option key={s}>{s}</option>
                            ))}
                        </select>
                    </div>

                    {loading ? (
                        <p className="empty-state">Loading applications...</p>
                    ) : filtered.length === 0 ? (
                        <p className="empty-state">No applications found.</p>
                    ) : (
                        <div className="application-list">
                            {filtered.map(app => (
                                <ApplicationCard
                                    key={app._id}
                                    application={app}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </section>
        </main>
    );
}

export default Dashboard;