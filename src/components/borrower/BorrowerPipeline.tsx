import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const borrowers = [
  { id: 1, name: "Sarah Dunn", loan: "Home Loan", amount: 300000, status: "New" },
  { id: 2, name: "David Lee", loan: "Car Loan", amount: 20000, status: "In Review" },
  { id: 3, name: "Emma Watson", loan: "Business Loan", amount: 500000, status: "Approved" },
];

export default function BorrowerPipeline() {
  return (
    <Card className="p-4 shadow-md rounded-xl space-y-4">
      <Tabs defaultValue="new">
        <TabsList className="w-full">
          <TabsTrigger value="new" className="flex-1">New</TabsTrigger>
          <TabsTrigger value="in-review" className="flex-1">In Review</TabsTrigger>
          <TabsTrigger value="approved" className="flex-1">Approved</TabsTrigger>
        </TabsList>

        {["New", "In Review", "Approved"].map(tab => (
          <TabsContent key={tab} value={tab.toLowerCase().replace(" ", "-")}>
            {borrowers.filter(b => b.status === tab).map(b => (
              <div key={b.id} className="flex items-center justify-between py-3 border-b">
                <div>
                  <p className="font-medium">{b.name}</p>
                  <p className="text-xs text-gray-500">{b.loan}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">${b.amount.toLocaleString()}</p>
                  <Badge variant="secondary">{b.status}</Badge>
                </div>
              </div>
            ))}
          </TabsContent>
        ))}
      </Tabs>

      {/* Radio Group */}
      <div>
        <p className="text-xs font-semibold text-gray-500 mb-2">F-SANATISED ACTIVE</p>
        <RadioGroup defaultValue="active" className="flex gap-4">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="active" id="active" />
            <Label htmlFor="active">Active</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="inactive" id="inactive" />
            <Label htmlFor="inactive">Inactive</Label>
          </div>
        </RadioGroup>
      </div>
    </Card>
  );
}
