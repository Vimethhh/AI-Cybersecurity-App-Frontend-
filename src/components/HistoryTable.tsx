import { memo, useState } from 'react';
import { Eye, Download, Trash2, Filter } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface HistoryItem {
  id: string;
  timestamp: string;
  verdict: 'vulnerable' | 'safe';
  confidence: number;
  vulnerabilities_count: number;
  file_name?: string;
}

interface HistoryTableProps {
  items: HistoryItem[];
  onView: (id: string) => void;
  onDelete?: (id: string) => void;
}

function HistoryTableComponent({ items, onView, onDelete }: HistoryTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVerdict, setFilterVerdict] = useState<string>('all');

  const filteredItems = items.filter(item => {
    const matchesSearch = !searchTerm || 
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.file_name?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterVerdict === 'all' || item.verdict === filterVerdict;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search by ID or filename..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search history"
          />
        </div>
        <div className="w-full sm:w-48">
          <Select value={filterVerdict} onValueChange={setFilterVerdict}>
            <SelectTrigger aria-label="Filter by verdict">
              <Filter className="h-4 w-4 mr-2" aria-hidden="true" />
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Results</SelectItem>
              <SelectItem value="vulnerable">Vulnerable</SelectItem>
              <SelectItem value="safe">Safe</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>File</TableHead>
              <TableHead>Verdict</TableHead>
              <TableHead>Confidence</TableHead>
              <TableHead className="text-right">Issues</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  No analysis history found
                </TableCell>
              </TableRow>
            ) : (
              filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="whitespace-nowrap">
                    {new Date(item.timestamp).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="max-w-xs truncate">
                    {item.file_name || item.id}
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.verdict === 'vulnerable' ? 'destructive' : 'default'}>
                      {item.verdict}
                    </Badge>
                  </TableCell>
                  <TableCell>{Math.round(item.confidence * 100)}%</TableCell>
                  <TableCell className="text-right">{item.vulnerabilities_count}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onView(item.id)}
                        aria-label={`View analysis ${item.id}`}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Download analysis ${item.id}`}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      {onDelete && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onDelete(item.id)}
                          aria-label={`Delete analysis ${item.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      
      {filteredItems.length > 0 && (
        <p className="text-sm text-muted-foreground text-center" aria-live="polite">
          Showing {filteredItems.length} of {items.length} results
        </p>
      )}
    </div>
  );
}

export const HistoryTable = memo(HistoryTableComponent);
