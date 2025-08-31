import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle } from "lucide-react";

export default function BrokerOverview() {
  return (
    <Card className="p-6 shadow-md rounded-xl space-y-6">
      <h2 className="text-lg font-bold">Broker: Robert Turner</h2>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-2xl font-bold">16</p>
          <p className="text-sm text-gray-600">Deals</p>
        </div>
        <div>
          <p className="text-2xl font-bold">75%</p>
          <p className="text-sm text-gray-600">Approval Rate</p>
        </div>
        <div>
          <p className="text-2xl font-bold">$7,660</p>
          <p className="text-sm text-gray-600">Pending</p>
        </div>
      </div>

      {/* Contact Buttons */}
      <div className="flex gap-2">
        <Button size="sm"><Phone className="w-4 h-4" /></Button>
        <Button size="sm" variant="secondary"><Mail className="w-4 h-4" /></Button>
        <Button size="sm" variant="outline"><MessageCircle className="w-4 h-4" /></Button>
      </div>

      {/* Onboarding Workflow */}
      <div>
        <h3 className="font-semibold mb-3">Onboarding Workflow</h3>
        <ol className="space-y-2 text-sm">
          {[
            "Deal Intake",
            "IDV & Credit Check",
            "Document Upload",
            "AI Validation",
            "Credit Committee",
            "Approval & Docs",
            "Funder Syndication",
          ].map((step, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-200 text-xs font-bold">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
}
