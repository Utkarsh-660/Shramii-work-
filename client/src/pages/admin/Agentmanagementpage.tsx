import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  createAgentSchema,
  type CreateAgentFormValues,
} from "../../schemas/auth.schema";
import { createAgentApi, getAgentsApi } from "../../services/adminApi";
import type { AuthUser } from "../../types/auth.types";

const FIELDS: {
  key: keyof CreateAgentFormValues;
  label: string;
  type: string;
  placeholder: string;
}[] = [
  { key: "name", label: "Full Name", type: "text", placeholder: "Ravi Kumar" },
  { key: "email", label: "Email", type: "email", placeholder: "ravi@shramii.com" },
  { key: "password", label: "Temporary Password", type: "password", placeholder: "At least 6 characters" },
  { key: "phone", label: "Phone", type: "tel", placeholder: "+91 98765 43210" },
  { key: "vehicle", label: "Vehicle", type: "text", placeholder: "Bike - DL 01 AB 1234" },
];

export default function AgentManagementPage() {
  const [agents, setAgents] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateAgentFormValues>({
    resolver: zodResolver(createAgentSchema),
    defaultValues: { name: "", email: "", password: "", phone: "", vehicle: "" },
  });
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const loadAgents = async () => {
      try {
        const res = await getAgentsApi();
        setAgents(res.agents);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load agents");
      } finally {
        setLoading(false);
      }
    };

    void loadAgents();
  }, []);

  const closeForm = () => {
    setShowForm(false);
    reset();
    setFormError(null);
  };

  const onSubmit = async (values: CreateAgentFormValues) => {
    setFormError(null);
    try {
      const res = await createAgentApi(values);
      setAgents((prev) => [...prev, res.agent]);
      closeForm();
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : "Failed to create agent");
    }
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
            Admin Console
          </p>
          <h1 className="mt-2 font-serif text-3xl text-[#1C1B19]">
            Agent Management
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="bg-[#1C1B19] px-4 py-2 text-sm font-medium text-[#F7F0E8] transition-opacity hover:opacity-90"
        >
          + New Agent
        </button>
      </div>

      {loading && <p className="text-sm text-[#4A4640]">Loading agents...</p>}

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && agents.length === 0 && (
        <div className="border border-[#1C1B19]/15 bg-[#FBF7F2] p-8 text-center">
          <p className="text-sm text-[#4A4640]">
            No delivery agents yet. Click "New Agent" to add one.
          </p>
        </div>
      )}

      {!loading && !error && agents.length > 0 && (
        <div className="overflow-x-auto border border-[#1C1B19]/15 bg-[#FBF7F2]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1C1B19]/15 bg-[#F3ECE3] text-xs uppercase tracking-wider text-[#5C574F]">
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Vehicle</th>
                <th className="px-4 py-3 font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1B19]/10">
              {agents.map((agent) => (
                <tr key={agent.id} className="hover:bg-[#F7F0E8]/60">
                  <td className="px-4 py-3 font-medium text-[#1C1B19]">
                    {agent.name}
                  </td>
                  <td className="px-4 py-3 text-[#4A4640]">{agent.email}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#4A4640]">
                    {agent.phone ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-[#4A4640]">
                    {agent.vehicle ?? "-"}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-[#4A4640]">
                    {formatDate(agent.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1B19]/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-agent-title"
        >
          <form
            onSubmit={(e) => void handleSubmit(onSubmit)(e)}
            noValidate
            className="w-full max-w-md space-y-4 border border-[#1C1B19]/20 bg-[#FBF7F2] p-6 sm:p-8"
          >
            <h2 id="new-agent-title" className="font-serif text-2xl text-[#1C1B19]">
              Add New Agent
            </h2>
            {FIELDS.map((f) => (
              <label key={f.key} className="block text-sm text-[#1C1B19]">
                {f.label}
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  {...register(f.key)}
                  className="mt-1 w-full rounded-lg border border-[#D9D4CB] bg-white px-3 py-2 text-sm outline-none focus:border-[#1C1B19]"
                />
                {errors[f.key] && (
                  <span className="mt-1 block text-xs text-red-700">
                    {errors[f.key]?.message}
                  </span>
                )}
              </label>
            ))}
            {formError && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {formError}
              </p>
            )}
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={closeForm}
                disabled={isSubmitting}
                className="border border-[#1C1B19]/25 px-4 py-2 text-sm text-[#1C1B19] hover:border-[#1C1B19]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#1C1B19] px-4 py-2 text-sm font-medium text-[#F7F0E8] disabled:opacity-60"
              >
                {isSubmitting ? "Saving..." : "Create Agent"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
