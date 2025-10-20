import type { AISymptomAnalysisOutput } from "@/ai/flows/ai-symptom-analysis";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

type AnalysisResultsProps = {
  results: AISymptomAnalysisOutput;
};

const getBadgeVariant = (relevance: number): "default" | "secondary" | "destructive" => {
    if (relevance > 0.7) return "destructive";
    if (relevance > 0.4) return "default";
    return "secondary";
}

export function AnalysisResults({ results }: AnalysisResultsProps) {
  const sortedConditions = results.conditions.sort((a, b) => b.relevance - a.relevance);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis Results</CardTitle>
        <CardDescription>
          Based on the information provided, here are some potential conditions. This is not a medical diagnosis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Condition</TableHead>
              <TableHead className="w-[120px] text-center">Relevance</TableHead>
              <TableHead className="w-[200px]">Relevance Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedConditions.map(({ condition, relevance }) => (
              <TableRow key={condition}>
                <TableCell className="font-medium">{condition}</TableCell>
                <TableCell className="text-center">
                    <Badge variant={getBadgeVariant(relevance)}>
                        {relevance > 0.7 ? "High" : relevance > 0.4 ? "Medium" : "Low"}
                    </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Progress value={relevance * 100} className="h-2" />
                    <span className="text-xs font-mono text-muted-foreground">
                        {(relevance * 100).toFixed(0)}%
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="mt-4 text-xs text-muted-foreground">
            <strong>Disclaimer:</strong> This AI-powered analysis is for informational purposes only and does not constitute medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </p>
      </CardContent>
    </Card>
  );
}
