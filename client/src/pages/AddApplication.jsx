import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api.js";
import ApplicationForm from "../components/ApplicationForm.jsx";

export default function AddApplication() {
  const navigate = useNavigate();

  const submit = async (form) => {
    try {
      await api.post("/applications", form);
      toast.success("Application added successfully");
      navigate("/applications");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add application");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">Add Job Application</h1>
        <p className="text-slate-500">Use real input fields. No static data.</p>
      </div>
      <ApplicationForm onSubmit={submit} submitLabel="Add Application" />
    </div>
  );
}
