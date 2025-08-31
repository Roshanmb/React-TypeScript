import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BorrowerDetail() {
  return (
    <Card className="p-6 shadow-md rounded-xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Sarah Dunn</h2>
          <p className="text-sm text-gray-600">sarah@email.com | 555-123-456</p>
        </div>
        <Badge className="bg-yellow-100 text-yellow-700">In Review</Badge>
      </div>

      {/* AI Explainability */}
      <Accordion type="single" collapsible>
        <AccordionItem value="ai">
          <AccordionTrigger className="font-semibold">AI Explainability</AccordionTrigger>
          <AccordionContent className="space-y-2">
            <div className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-4 h-4" /> Income Inconsistency
            </div>
            <div className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-4 h-4" /> High Debt-to-Income Ratio
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Loan Summary */}
      <div className="border p-4 rounded-lg space-y-3 bg-gray-50">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <p><span className="font-semibold">Employment:</span> At Tech Company</p>
          <p><span className="font-semibold">Existing Loan:</span> $240,000</p>
          <p><span className="font-semibold">Credit Score:</span> 720</p>
          <p><span className="font-semibold">Source of Funds:</span> Declared</p>
        </div>

        <div className="bg-yellow-100 text-yellow-800 flex items-center gap-2 p-3 rounded-md text-sm">
          <AlertTriangle className="w-4 h-4" />
          Risk Signal: Missing Source of Funds declaration
        </div>

        <Button className="w-full">Escalate to Credit Committee</Button>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        <Button>Request Documents</Button>
        <Button variant="secondary">Send to Valuer</Button>
        <Button variant="outline">Approve</Button>
      </div>
    </Card>
  );
}
