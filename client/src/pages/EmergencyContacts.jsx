import React, { useEffect, useState } from "react";

import {
    getEmergencyContacts,
    addEmergencyContact,
    updateEmergencyContact,
    deleteEmergencyContact
} from "../services/emergencyContactService";

const EmergencyContacts = () => {

    const [contacts, setContacts] = useState([]);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [relationship, setRelationship] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchContacts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getEmergencyContacts();

            setContacts(response.contacts || []);

        } catch (error) {
            console.log(error);

            setError(
                error.response?.data?.message ||
                "Unable to fetch emergency contacts"
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const resetForm = () => {
        setName("");
        setPhone("");
        setRelationship("");
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        const trimmedName = name.trim();
        const trimmedPhone = phone.trim();
        const trimmedRelationship = relationship.trim();

        if (!trimmedName || !trimmedPhone || !trimmedRelationship) {
            setError("Please fill in all fields");
            return;
        }

        if (!/^[0-9]{10}$/.test(trimmedPhone)) {
            setError("Please enter a valid 10-digit phone number");
            return;
        }

        const contact = {
            name: trimmedName,
            phone: trimmedPhone,
            relationship: trimmedRelationship
        };

        try {
            setSubmitting(true);

            if (editingId) {
                await updateEmergencyContact(editingId, contact);
                setMessage("Emergency contact updated successfully");
            } else {
                await addEmergencyContact(contact);
                setMessage("Emergency contact added successfully");
            }

            resetForm();

            await fetchContacts();

        } catch (error) {
            console.log(error);

            setError(
                error.response?.data?.message ||
                "Unable to save emergency contact"
            );

        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (contact) => {
        setName(contact.name);
        setPhone(contact.phone);
        setRelationship(contact.relationship);
        setEditingId(contact._id);

        setError("");
        setMessage("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const handleDelete = async (id) => {
        const shouldDelete = window.confirm(
            "Are you sure you want to delete this emergency contact?"
        );

        if (!shouldDelete) {
            return;
        }

        try {
            setError("");
            setMessage("");

            await deleteEmergencyContact(id);

            if (editingId === id) {
                resetForm();
            }

            setMessage("Emergency contact deleted successfully");

            await fetchContacts();

        } catch (error) {
            console.log(error);

            setError(
                error.response?.data?.message ||
                "Unable to delete emergency contact"
            );
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-6xl">

                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                        Emergency Contacts
                    </h1>

                    <p className="mt-3 text-gray-600">
                        Save trusted contacts who can be reached during an emergency.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-[380px_1fr]">

                    <section className="h-fit rounded-2xl bg-white p-6 shadow-lg">

                        <div className="mb-6">
                            <h2 className="text-xl font-bold text-gray-900">
                                {editingId ? "Edit Contact" : "Add New Contact"}
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Enter the emergency contact details below.
                            </p>
                        </div>

                        {error && (
                            <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                                {error}
                            </div>
                        )}

                        {message && (
                            <div className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
                                {message}
                            </div>
                        )}

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >
                            <div>
                                <label
                                    htmlFor="contactName"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Contact Name
                                </label>

                                <input
                                    id="contactName"
                                    type="text"
                                    placeholder="Example: Raghu"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contactPhone"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Phone Number
                                </label>

                                <input
                                    id="contactPhone"
                                    type="tel"
                                    inputMode="numeric"
                                    maxLength="10"
                                    placeholder="Enter 10-digit phone number"
                                    value={phone}
                                    onChange={(e) => {
                                        const value = e.target.value.replace(
                                            /[^0-9]/g,
                                            ""
                                        );

                                        setPhone(value);
                                    }}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="relationship"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Relationship
                                </label>

                                <input
                                    id="relationship"
                                    type="text"
                                    placeholder="Example: Father"
                                    value={relationship}
                                    onChange={(e) =>
                                        setRelationship(e.target.value)
                                    }
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
                            >
                                {submitting
                                    ? "Saving..."
                                    : editingId
                                    ? "Update Contact"
                                    : "Add Contact"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </form>
                    </section>

                    <section>
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">
                                    Saved Contacts
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    {contacts.length} contact
                                    {contacts.length !== 1 ? "s" : ""} saved
                                </p>
                            </div>
                        </div>

                        {loading ? (
                            <div className="rounded-2xl bg-white p-10 text-center shadow">
                                <p className="text-gray-500">
                                    Loading emergency contacts...
                                </p>
                            </div>

                        ) : contacts.length === 0 ? (
                            <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white p-10 text-center">
                                <div className="text-5xl">📞</div>

                                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                                    No emergency contacts
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Add your first trusted emergency contact using
                                    the form.
                                </p>
                            </div>

                        ) : (
                            <div className="grid gap-5 sm:grid-cols-2">

                                {contacts.map((contact) => (
                                    <article
                                        key={contact._id}
                                        className="rounded-2xl border border-gray-100 bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                                    >
                                        <div className="flex items-start justify-between gap-4">

                                            <div className="flex min-w-0 items-center gap-4">

                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                                                    {contact.name
                                                        ?.charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="truncate text-lg font-bold text-gray-900">
                                                        {contact.name}
                                                    </h3>

                                                    <p className="text-sm text-gray-500">
                                                        {contact.relationship}
                                                    </p>
                                                </div>
                                            </div>

                                            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                                Trusted
                                            </span>
                                        </div>

                                        <a
                                            href={`tel:${contact.phone}`}
                                            className="mt-5 flex items-center gap-3 rounded-lg bg-gray-50 px-4 py-3 font-medium text-gray-800 transition hover:bg-gray-100"
                                        >
                                            <span>📞</span>
                                            <span>{contact.phone}</span>
                                        </a>

                                        <div className="mt-5 grid grid-cols-2 gap-3">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleEdit(contact)
                                                }
                                                className="rounded-lg border border-blue-600 px-4 py-2 font-semibold text-blue-600 transition hover:bg-blue-50"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleDelete(contact._id)
                                                }
                                                className="rounded-lg border border-red-500 px-4 py-2 font-semibold text-red-600 transition hover:bg-red-50"
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </article>
                                ))}

                            </div>
                        )}
                    </section>

                </div>
            </div>
        </main>
    );
};

export default EmergencyContacts;