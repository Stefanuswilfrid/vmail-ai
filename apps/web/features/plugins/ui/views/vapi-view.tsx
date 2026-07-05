"use client";

import { api } from "@workspace/backend/_generated/api";
import { useQuery } from "convex/react";
import { Feature, PluginCard } from "../components/plugin-card";
import { GlobeIcon, PhoneCallIcon, PhoneIcon, WorkflowIcon } from "lucide-react";
import z from "zod";
import { useState } from "react";
import { VapiConnectedView } from "../components/vapi-connected-view";

const vapiFeatures: Feature[] = [
    {
      icon: GlobeIcon,
      label: "Web voice calls",
      description: "Voice chat directly in your app",
    },
    {
      icon: PhoneIcon,
      label: "Phone numbers",
      description: "Get dedicated business lines",
    },
    {
      icon: PhoneCallIcon,
      label: "Outbound calls",
      description: "Automated customer outreach",
    },
    {
      icon: WorkflowIcon,
      label: "Workflows",
      description: "Custom conversation flows",
    },
  ];
  
  const formSchema = z.object({
    publicApiKey: z.string().min(1, { message: "Public API key is required" }),
    privateApiKey: z.string().min(1, { message: "Private API key is required" }),
  });

export const VapiView = () => {
    const vapiPlugin = useQuery(api.private.plugins.getOne, { service: "vapi" });

    const [connectOpen, setConnectOpen] = useState(false);
    const [removeOpen, setRemoveOpen] = useState(false);
    const toggleConnection = () => {
        if (vapiPlugin) {
          setRemoveOpen(true);
        } else {
          setConnectOpen(true);
        }
      };
  return (
    <>
      <div className="flex min-h-screen flex-col bg-muted p-8">
        <div className="mx-auto w-full max-w-screen-md">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-4xl">Vapi Plugin</h1>
            <p className="text-muted-foreground">
              Connect Vapi to enable AI voice calls and phone support
            </p>
          </div>

          <div className="mt-8">
            {vapiPlugin ? (
              <VapiConnectedView onDisconnect={toggleConnection} />
            ) : (
              <PluginCard
                serviceImage="/vapi.jpg"
                serviceName="Vapi"
                features={vapiFeatures}
                isDisabled={vapiPlugin === undefined}
                onSubmit={toggleConnection}
              />
            )}
          </div>


        </div>
      </div>
    </>
  )
}
