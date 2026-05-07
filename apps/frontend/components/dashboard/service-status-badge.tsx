"use client";

import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  HelpCircle,
} from "lucide-react";

interface ServiceStatusBadgeProps {
  status: string;
}

export function ServiceStatusBadge({ status }: ServiceStatusBadgeProps) {
  const config: Record<
    string,
    { icon: React.ReactNode; variant: "default" | "secondary" | "destructive" }
  > = {
    healthy: {
      icon: <CheckCircle className="w-4 h-4" />,
      variant: "default",
    },
    warning: {
      icon: <AlertTriangle className="w-4 h-4" />,
      variant: "secondary",
    },
    down: {
      icon: <AlertCircle className="w-4 h-4" />,
      variant: "destructive",
    },
    unknown: {
      icon: <HelpCircle className="w-4 h-4" />,
      variant: "secondary",
    },
  };

  const { icon, variant } = config[status] || config.unknown;

  return (
    <Badge variant={variant} className="gap-1">
      {icon}
      <span className="capitalize">{status}</span>
    </Badge>
  );
}
