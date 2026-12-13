"use client";

import { useState } from "react";
import { Search, Power, ToggleLeft, ToggleRight } from "lucide-react";

import type {
  AIProvider,
  AIModel,
  AIFeature,
} from "@/ADMINDASHBOARD/types/AI";
import { aiFeatures, aiLogs, aiModels, aiProviders } from "./ai.main";

type Section = "Providers" | "Models" | "Features" | "Logs";

const AIManagement = () => {
  const [section, setSection] = useState<Section>("Providers");
  const [providers, setProviders] = useState(aiProviders);
  const [models, setModels] = useState(aiModels);
  const [features, setFeatures] = useState(aiFeatures);
  const [search, setSearch] = useState("");

  const tabs: Section[] = ["Providers", "Models", "Features", "Logs"];

  const toggleProvider = (id: string) => {
    setProviders((current) =>
      current.map((provider) =>
        provider.id === id
          ? {
              ...provider,
              status:
                provider.status === "Active" ? "Inactive" : "Active",
            }
          : provider,
      ),
    );
  };

  const toggleModel = (id: string) => {
    setModels((current) =>
      current.map((model) =>
        model.id === id
          ? {
              ...model,
              status: model.status === "Active" ? "Inactive" : "Active",
            }
          : model,
      ),
    );
  };

  const toggleFeature = (id: string) => {
    setFeatures((current) =>
      current.map((feature) =>
        feature.id === id
          ? { ...feature, enabled: !feature.enabled }
          : feature,
      ),
    );
  };

  const filteredProviders = providers.filter((item: AIProvider) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredModels = models.filter((item: AIModel) =>
    `${item.name} ${item.provider}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const filteredFeatures = features.filter((item: AIFeature) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredLogs = aiLogs.filter((item) =>
    `${item.id} ${item.feature} ${item.provider}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const Status = ({ active }: { active: boolean }) => (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        active
          ? "bg-emerald-50 text-emerald-700"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      {active ? "Active" : "Inactive"}
    </span>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setSection(tab);
              setSearch("");
            }}
            className={`border-b-2 px-4 py-3 text-sm font-medium transition ${
              section === tab
                ? "border-sky-600 text-sky-700"
                : "border-transparent text-gray-500 hover:text-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="relative max-w-sm">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={`Search ${section.toLowerCase()}...`}
          className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-sky-500"
        />
      </div>

      {section === "Providers" && (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full min-w-150 text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Provider</th>
                <th className="p-4">Models</th>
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
                  <td className="p-4 text-gray-600">{provider.models}</td>
                  <td className="p-4">
                    <Status active={provider.status === "Active"} />
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleProvider(provider.id)}
                      className="text-sky-700 hover:text-sky-900"
                      aria-label={`Toggle ${provider.name}`}
                    >
                      <Power size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section === "Models" && (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full min-w-162 text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Model</th>
                <th className="p-4">Provider</th>
                <th className="p-4">Type</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredModels.map((model) => (
                <tr key={model.id}>
                  <td className="p-4 font-medium text-gray-900">
                    {model.name}
                  </td>
                  <td className="p-4 text-gray-600">{model.provider}</td>
                  <td className="p-4 text-gray-600">{model.type}</td>
                  <td className="p-4">
                    <Status active={model.status === "Active"} />
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleModel(model.id)}
                      className="text-sky-700 hover:text-sky-900"
                      aria-label={`Toggle ${model.name}`}
                    >
                      <Power size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section === "Features" && (
        <div className="space-y-3">
          {filteredFeatures.map((feature) => (
            <div
              key={feature.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4"
            >
              <div>
                <h3 className="font-medium text-gray-900">
                  {feature.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {feature.description}
                </p>
              </div>

              <button
                onClick={() => toggleFeature(feature.id)}
                className={
                  feature.enabled ? "text-sky-600" : "text-gray-400"
                }
                aria-label={`Toggle ${feature.name}`}
              >
                {feature.enabled ? (
                  <ToggleRight size={32} />
                ) : (
                  <ToggleLeft size={32} />
                )}
              </button>
            </div>
          ))}
        </div>
      )}

      {section === "Logs" && (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full min-w-212 text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Request ID</th>
                <th className="p-4">Feature</th>
                <th className="p-4">Provider / Model</th>
                <th className="p-4">Tokens</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td className="p-4 font-medium text-gray-900">
                    {log.id}
                  </td>
                  <td className="p-4 text-gray-600">{log.feature}</td>
                  <td className="p-4 text-gray-600">
                    {log.provider}
                    <span className="block text-xs text-gray-400">
                      {log.model}
                    </span>
                  </td>
                  <td className="p-4 text-gray-600">
                    {log.tokens.toLocaleString()}
                  </td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        log.status === "Success"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500">{log.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AIManagement;