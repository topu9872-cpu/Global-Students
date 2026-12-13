"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  Play,
  Pause,
  Check,
  X,
} from "lucide-react";

import {
  initialCampaigns,
  adProviders,
  adCategories,
  adReportItems,
} from "./ads.main";

import type {
  AdCampaign,
  AdPlacement,
  CampaignStatus,
} from "@/ADMINDASHBOARD/types/Ads";

type Section =
  | "Campaigns"
  | "Placements"
  | "Providers"
  | "Performance"
  | "Ad Safety";

type CampaignForm = {
  title: string;
  description: string;
  advertiser: string;
  imageUrl: string;
  destinationUrl: string;
  placement: AdPlacement;
  budget: string;
  startDate: string;
  endDate: string;
};

const emptyForm: CampaignForm = {
  title: "",
  description: "",
  advertiser: "",
  imageUrl: "",
  destinationUrl: "",
  placement: "Dashboard",
  budget: "",
  startDate: "",
  endDate: "",
};

const AdsManagement = () => {
  const [section, setSection] = useState<Section>("Campaigns");
  const [campaigns, setCampaigns] = useState<AdCampaign[]>(initialCampaigns);
  const [providers, setProviders] = useState(adProviders);
  const [categories, setCategories] = useState(adCategories);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<CampaignForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [preview, setPreview] = useState<AdCampaign | null>(null);

  const tabs: Section[] = [
    "Campaigns",
    "Placements",
    "Providers",
    "Performance",
    "Ad Safety",
  ];

  const updateStatus = (id: string, status: CampaignStatus) => {
    setCampaigns((current) =>
      current.map((campaign) =>
        campaign.id === id ? { ...campaign, status } : campaign,
      ),
    );
  };

  const openCreateForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (campaign: AdCampaign) => {
    setForm({
      title: campaign.title,
      description: campaign.description,
      advertiser: campaign.advertiser,
      imageUrl: campaign.imageUrl,
      destinationUrl: campaign.destinationUrl,
      placement: campaign.placement,
      budget: campaign.budget.toString(),
      startDate: campaign.startDate,
      endDate: campaign.endDate,
    });

    setEditingId(campaign.id);
    setShowForm(true);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const budget = Number(form.budget);

    if (!Number.isFinite(budget) || budget <= 0) {
      return;
    }

    if (form.endDate < form.startDate) {
      return;
    }

    if (editingId) {
      setCampaigns((current) =>
        current.map((campaign) =>
          campaign.id === editingId
            ? {
                ...campaign,
                ...form,
                budget,
              }
            : campaign,
        ),
      );
    } else {
      const newCampaign: AdCampaign = {
        id: `AD-${Date.now()}`,
        ...form,
        budget,
        status: "Draft",
        impressions: 0,
        clicks: 0,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setCampaigns((current) => [newCampaign, ...current]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteCampaign = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this campaign?",
    );

    if (confirmed) {
      setCampaigns((current) =>
        current.filter((campaign) => campaign.id !== id),
      );
    }
  };

  const toggleProvider = (id: string) => {
    setProviders((current) =>
      current.map((provider) =>
        provider.id === id
          ? {
              ...provider,
              status:
                provider.status === "Connected"
                  ? "Disconnected"
                  : "Connected",
            }
          : provider,
      ),
    );
  };

  const toggleCategory = (id: string) => {
    setCategories((current) =>
      current.map((category) =>
        category.id === id
          ? { ...category, blocked: !category.blocked }
          : category,
      ),
    );
  };

  const filteredCampaigns = campaigns.filter((campaign) =>
    `${campaign.title} ${campaign.advertiser} ${campaign.placement} ${campaign.status}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const filteredPlacements = campaigns.filter((campaign) =>
    campaign.placement.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredProviders = providers.filter((provider) =>
    provider.name.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredReports = campaigns.filter((campaign) =>
    campaign.placement.toLowerCase().includes(search.toLowerCase()),
  );

  const Status = ({ status }: { status: CampaignStatus }) => {
    const styles: Record<CampaignStatus, string> = {
      Draft: "bg-gray-100 text-gray-700",
      "Pending Review": "bg-amber-50 text-amber-700",
      Approved: "bg-sky-50 text-sky-700",
      Published: "bg-emerald-50 text-emerald-700",
      Paused: "bg-orange-50 text-orange-700",
      Rejected: "bg-red-50 text-red-700",
      Expired: "bg-gray-100 text-gray-500",
    };

    return (
      <span
        className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}
      >
        {status}
      </span>
    );
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-sky-500";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setSection(tab);
              setSearch("");
              setShowForm(false);
            }}
            className={`border-b-2 px-4 py-3 text-sm font-medium ${
              section === tab
                ? "border-sky-600 text-sky-700"
                : "border-transparent text-gray-500 hover:text-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {section === "Campaigns" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-gray-900">
                Advertisement Campaigns
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Create and manage your own sponsored advertisements.
              </p>
            </div>

            <button
              onClick={openCreateForm}
              className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700"
            >
              <Plus size={17} />
              Create Campaign
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">
                  {editingId ? "Edit Campaign" : "Create Advertisement"}
                </h3>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-gray-500 hover:text-gray-900"
                  aria-label="Close form"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="space-y-1.5 text-sm text-gray-700">
                  Campaign Title *
                  <input
                    required
                    value={form.title}
                    onChange={(event) =>
                      setForm({ ...form, title: event.target.value })
                    }
                    className={inputClass}
                    placeholder="Enter advertisement title"
                  />
                </label>

                <label className="space-y-1.5 text-sm text-gray-700">
                  Advertiser / Sponsor *
                  <input
                    required
                    value={form.advertiser}
                    onChange={(event) =>
                      setForm({ ...form, advertiser: event.target.value })
                    }
                    className={inputClass}
                    placeholder="Company or sponsor name"
                  />
                </label>

                <label className="space-y-1.5 text-sm text-gray-700 md:col-span-2">
                  Description *
                  <textarea
                    required
                    rows={3}
                    value={form.description}
                    onChange={(event) =>
                      setForm({ ...form, description: event.target.value })
                    }
                    className={inputClass}
                    placeholder="Describe this advertisement"
                  />
                </label>

                <label className="space-y-1.5 text-sm text-gray-700 md:col-span-2">
                  Banner Image URL *
                  <input
                    required
                    type="url"
                    value={form.imageUrl}
                    onChange={(event) =>
                      setForm({ ...form, imageUrl: event.target.value })
                    }
                    className={inputClass}
                    placeholder="https://example.com/banner.jpg"
                  />
                </label>

                <label className="space-y-1.5 text-sm text-gray-700 md:col-span-2">
                  Destination URL *
                  <input
                    required
                    type="url"
                    value={form.destinationUrl}
                    onChange={(event) =>
                      setForm({ ...form, destinationUrl: event.target.value })
                    }
                    className={inputClass}
                    placeholder="https://example.com"
                  />
                </label>

                <label className="space-y-1.5 text-sm text-gray-700">
                  Placement *
                  <select
                    value={form.placement}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        placement: event.target.value as AdPlacement,
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Dashboard">Student Dashboard</option>
                    <option value="Opportunities">Opportunities</option>
                    <option value="Library">Library</option>
                    <option value="Community">Community</option>
                  </select>
                </label>

                <label className="space-y-1.5 text-sm text-gray-700">
                  Campaign Budget (USD) *
                  <input
                    required
                    type="number"
                    min="1"
                    step="0.01"
                    value={form.budget}
                    onChange={(event) =>
                      setForm({ ...form, budget: event.target.value })
                    }
                    className={inputClass}
                    placeholder="500"
                  />
                </label>

                <label className="space-y-1.5 text-sm text-gray-700">
                  Start Date *
                  <input
                    required
                    type="date"
                    value={form.startDate}
                    onChange={(event) =>
                      setForm({ ...form, startDate: event.target.value })
                    }
                    className={inputClass}
                  />
                </label>

                <label className="space-y-1.5 text-sm text-gray-700">
                  End Date *
                  <input
                    required
                    type="date"
                    min={form.startDate || undefined}
                    value={form.endDate}
                    onChange={(event) =>
                      setForm({ ...form, endDate: event.target.value })
                    }
                    className={inputClass}
                  />
                </label>
              </div>

              {form.imageUrl && (
                <div>
                  <p className="mb-2 text-sm font-medium text-gray-700">
                    Banner Preview
                  </p>
                  <img
                    src={form.imageUrl}
                    alt="Advertisement banner preview"
                    className="max-h-48 w-full rounded-lg border border-gray-200 object-cover"
                  />
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-sky-600 px-5 py-2 text-sm font-medium text-white hover:bg-sky-700"
                >
                  {editingId ? "Save Changes" : "Create Draft"}
                </button>
              </div>
            </form>
          )}

          <div className="relative max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search campaigns..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-262 text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="p-4">Campaign</th>
                  <th className="p-4">Placement</th>
                  <th className="p-4">Budget</th>
                  <th className="p-4">Duration</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td className="p-4">
                      <p className="font-medium text-gray-900">
                        {campaign.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {campaign.advertiser}
                      </p>
                    </td>

                    <td className="p-4 text-gray-600">
                      {campaign.placement}
                    </td>

                    <td className="p-4 text-gray-600">
                      ${campaign.budget.toLocaleString()}
                    </td>

                    <td className="p-4 text-gray-600">
                      {campaign.startDate}
                      <span className="block text-xs text-gray-400">
                        to {campaign.endDate}
                      </span>
                    </td>

                    <td className="p-4">
                      <Status status={campaign.status} />
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setPreview(campaign)}
                          title="Preview"
                          className="text-gray-500 hover:text-sky-700"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => openEditForm(campaign)}
                          title="Edit"
                          className="text-gray-500 hover:text-sky-700"
                        >
                          <Pencil size={17} />
                        </button>

                        {campaign.status === "Pending Review" && (
                          <>
                            <button
                              onClick={() =>
                                updateStatus(campaign.id, "Approved")
                              }
                              title="Approve"
                              className="text-emerald-600"
                            >
                              <Check size={18} />
                            </button>

                            <button
                              onClick={() =>
                                updateStatus(campaign.id, "Rejected")
                              }
                              title="Reject"
                              className="text-red-600"
                            >
                              <X size={18} />
                            </button>
                          </>
                        )}

                        {(campaign.status === "Approved" ||
                          campaign.status === "Draft") && (
                          <button
                            onClick={() =>
                              updateStatus(campaign.id, "Published")
                            }
                            title="Publish"
                            className="text-emerald-600"
                          >
                            <Play size={17} />
                          </button>
                        )}

                        {campaign.status === "Published" && (
                          <button
                            onClick={() =>
                              updateStatus(campaign.id, "Paused")
                            }
                            title="Pause"
                            className="text-orange-600"
                          >
                            <Pause size={17} />
                          </button>
                        )}

                        {campaign.status === "Paused" && (
                          <button
                            onClick={() =>
                              updateStatus(campaign.id, "Published")
                            }
                            title="Resume"
                            className="text-emerald-600"
                          >
                            <Play size={17} />
                          </button>
                        )}

                        <button
                          onClick={() => deleteCampaign(campaign.id)}
                          title="Delete"
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredCampaigns.length === 0 && (
              <p className="p-8 text-center text-sm text-gray-500">
                No campaigns found.
              </p>
            )}
          </div>
        </div>
      )}

      {section === "Placements" && (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full min-w-175 text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Placement</th>
                <th className="p-4">Campaigns</th>
                <th className="p-4">Impressions</th>
                <th className="p-4">Clicks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(
                [
                  "Dashboard",
                  "Opportunities",
                  "Library",
                  "Community",
                ] as AdPlacement[]
              )
                .filter((placement) =>
                  placement.toLowerCase().includes(search.toLowerCase()),
                )
                .map((placement) => {
                  const items = filteredPlacements.filter(
                    (campaign) => campaign.placement === placement,
                  );

                  return (
                    <tr key={placement}>
                      <td className="p-4 font-medium text-gray-900">
                        {placement}
                      </td>
                      <td className="p-4 text-gray-600">{items.length}</td>
                      <td className="p-4 text-gray-600">
                        {items
                          .reduce(
                            (total, item) => total + item.impressions,
                            0,
                          )
                          .toLocaleString()}
                      </td>
                      <td className="p-4 text-gray-600">
                        {items
                          .reduce((total, item) => total + item.clicks, 0)
                          .toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      )}

      {section === "Providers" && (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Provider</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProviders.map((provider) => (
                <tr key={provider.id}>
                  <td className="p-4 font-medium text-gray-900">
                    {provider.name}
                  </td>
                  <td className="p-4 text-gray-600">{provider.status}</td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleProvider(provider.id)}
                      className="text-sky-700 hover:text-sky-900"
                    >
                      {provider.status === "Connected"
                        ? "Disconnect"
                        : "Connect"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section === "Performance" && (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full min-w-187 text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Campaign</th>
                <th className="p-4">Impressions</th>
                <th className="p-4">Clicks</th>
                <th className="p-4">CTR</th>
                <th className="p-4">Budget</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredReports.map((campaign) => {
                const ctr = campaign.impressions
                  ? (campaign.clicks / campaign.impressions) * 100
                  : 0;

                return (
                  <tr key={campaign.id}>
                    <td className="p-4 font-medium text-gray-900">
                      {campaign.title}
                    </td>
                    <td className="p-4 text-gray-600">
                      {campaign.impressions.toLocaleString()}
                    </td>
                    <td className="p-4 text-gray-600">
                      {campaign.clicks.toLocaleString()}
                    </td>
                    <td className="p-4 text-gray-600">
                      {ctr.toFixed(2)}%
                    </td>
                    <td className="p-4 text-gray-600">
                      ${campaign.budget.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {section === "Ad Safety" && (
        <div className="space-y-5">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="font-semibold text-gray-900">
              Blocked Ad Categories
            </h3>

            <div className="mt-4 divide-y divide-gray-100">
              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <span className="text-sm font-medium text-gray-800">
                    {category.name}
                  </span>

                  <button
                    onClick={() => toggleCategory(category.id)}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      category.blocked
                        ? "bg-red-50 text-red-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {category.blocked ? "Blocked" : "Allowed"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="font-semibold text-gray-900">
              Reported Advertisements
            </h3>

            <div className="mt-4 space-y-3">
              {adReportItems.map((report) => (
                <div
                  key={report.id}
                  className="flex flex-wrap justify-between gap-2 border-b border-gray-100 pb-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-gray-900">{report.id}</p>
                    <p className="text-gray-500">
                      {report.placement} · {report.reason}
                    </p>
                  </div>
                  <span className="text-gray-600">{report.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
              <h3 className="font-semibold text-gray-900">
                Advertisement Preview
              </h3>
              <button
                onClick={() => setPreview(null)}
                className="text-gray-500 hover:text-gray-900"
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5">
              <img
                src={preview.imageUrl}
                alt={preview.title}
                className="max-h-64 w-full rounded-lg object-cover"
              />

              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-sky-700">
                Sponsored · {preview.advertiser}
              </p>

              <h2 className="mt-2 text-xl font-semibold text-gray-900">
                {preview.title}
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                {preview.description}
              </p>

              <p className="mt-3 text-xs text-gray-400">
                Placement: {preview.placement}
              </p>

              <a
                href={preview.destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700"
              >
                Visit Advertisement
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdsManagement;