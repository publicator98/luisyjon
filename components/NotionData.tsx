'use client';

import { useEffect, useState, useMemo } from 'react';
import type { NotionPage } from '@/types/notion';

export default function NotionData() {
  const [data, setData] = useState<NotionPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch('/api/notion');
        
        if (!response.ok) {
          throw new Error('Failed to fetch data from Notion');
        }
        
        const result = await response.json();
        setData(result.results || []);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching Notion data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Calculate points for Jon (completed challenges where "Completed by" is Jon)
  const jonPoints = useMemo(() => data.reduce((sum, page) => {
    const points = getPropertyValue(page.properties, 'Points');
    const completedBy = getPropertyValue(page.properties, 'Completed by');
    
    // Check if "Completed by" contains Jon (case-insensitive, handle various formats)
    const completedByStr = completedBy ? completedBy.toString().toLowerCase().trim() : '';
    const isJon = completedByStr.includes('jon') || completedByStr.includes('john');
    
    if (isJon && points) {
      const pointsValue = typeof points === 'number' ? points : parseInt(points) || 0;
      console.log('Jon points added:', pointsValue, 'from task:', getPropertyValue(page.properties, 'Task name'));
      return sum + pointsValue;
    }
    return sum;
  }, 0), [data]);

  // Calculate points for Luis (completed challenges where "Completed by" is Luis)
  const luisPoints = useMemo(() => data.reduce((sum, page) => {
    const points = getPropertyValue(page.properties, 'Points');
    const completedBy = getPropertyValue(page.properties, 'Completed by');
    
    // Check if "Completed by" contains Luis (case-insensitive, handle various formats)
    const completedByStr = completedBy ? completedBy.toString().toLowerCase().trim() : '';
    const isLuis = completedByStr.includes('luis');
    
    if (isLuis && points) {
      const pointsValue = typeof points === 'number' ? points : parseInt(points) || 0;
      console.log('Luis points added:', pointsValue, 'from task:', getPropertyValue(page.properties, 'Task name'));
      return sum + pointsValue;
    }
    return sum;
  }, 0), [data]);

  // Calculate total points for completed items (anyone in "Completed by")
  const totalPoints = useMemo(() => data.reduce((sum, page) => {
    const points = getPropertyValue(page.properties, 'Points');
    const completedBy = getPropertyValue(page.properties, 'Completed by');
    
    // If "Completed by" has any value, it's completed
    const isCompleted = completedBy && completedBy.toString().trim() !== '';
    
    if (isCompleted && points) {
      return sum + (typeof points === 'number' ? points : parseInt(points) || 0);
    }
    return sum;
  }, 0), [data]);

  // Debug: Log all "Completed by" values to see what we're getting
  useEffect(() => {
    if (data.length > 0) {
      console.log('=== DEBUG: All challenges ===');
      data.forEach(page => {
        const task = getPropertyValue(page.properties, 'Task name');
        const completedBy = getPropertyValue(page.properties, 'Completed by');
        const points = getPropertyValue(page.properties, 'Points');
        const isCompleted = completedBy && completedBy.toString().trim() !== '';
        console.log('Task:', task, '| Completed by:', completedBy, '| Is Completed:', isCompleted, '| Points:', points);
      });
      console.log('Jon Points:', jonPoints);
      console.log('Luis Points:', luisPoints);
      console.log('Total Points:', totalPoints);
    }
  }, [data, luisPoints, jonPoints, totalPoints]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-zinc-600 dark:text-zinc-400">Loading data from Notion...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
        <p className="text-red-800 dark:text-red-200">Error: {error}</p>
        <p className="mt-2 text-sm text-red-600 dark:text-red-300">
          Make sure you have set up your NOTION_API_KEY and NOTION_DATABASE_ID in .env.local
        </p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/20">
        <p className="text-zinc-600 dark:text-zinc-400">No data found in your Notion database.</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Points Counters */}
      <div className="grid gap-3 md:grid-cols-3">
        {/* Jon Points Counter */}
        <div className="relative overflow-hidden rounded-lg border-3 border-black bg-white p-3 shadow-lg">
          {/* Red and white stripes background */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #ef4444, #ef4444 10px, #ffffff 10px, #ffffff 20px)'
          }}></div>
          
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-600">Jon</p>
              <p className="text-3xl font-black text-red-600" style={{
                textShadow: '2px 2px 0px #000000'
              }}>{jonPoints}</p>
            </div>
            <div className="rounded-full border-3 border-black bg-red-600 p-2 shadow-md">
              <span className="text-2xl">🏆</span>
            </div>
          </div>
        </div>

        {/* Luis Points Counter */}
        <div className="relative overflow-hidden rounded-lg border-3 border-black bg-white p-3 shadow-lg">
          {/* Red and white stripes background */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #ef4444, #ef4444 10px, #ffffff 10px, #ffffff 20px)'
          }}></div>
          
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-600">Luis</p>
              <p className="text-3xl font-black text-red-600" style={{
                textShadow: '2px 2px 0px #000000'
              }}>{luisPoints}</p>
            </div>
            <div className="rounded-full border-3 border-black bg-red-600 p-2 shadow-md">
              <span className="text-2xl">🏆</span>
            </div>
          </div>
        </div>

        {/* Total Points Counter */}
        <div className="relative overflow-hidden rounded-lg border-3 border-black bg-gradient-to-r from-red-600 to-red-700 p-3 shadow-lg">
          <div className="relative z-10 flex items-center justify-center gap-2">
            <span className="text-xl">🏆</span>
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-white">Total</p>
              <p className="text-3xl font-black text-white" style={{
                textShadow: '2px 2px 0px #000000'
              }}>{totalPoints}</p>
            </div>
            <span className="text-xl">🏆</span>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        <h2 className="text-3xl font-black text-black uppercase tracking-tight flex items-center gap-3">
          <div className="h-1 w-12 bg-red-600"></div>
          <span>Challenges ({data.length})</span>
          <div className="h-1 flex-1 bg-red-600"></div>
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data.map((page) => {
            const taskName = getPropertyValue(page.properties, 'Task name') || 'Untitled';
            const points = getPropertyValue(page.properties, 'Points') || 0;
            const completedBy = getPropertyValue(page.properties, 'Completed by');
            const dueDate = getPropertyValue(page.properties, 'Due date');
            const description = getPropertyValue(page.properties, 'Description');
            const effortLevel = getPropertyValue(page.properties, 'Effort level');
            const type = getPropertyValue(page.properties, 'Type');
            
            // A challenge is completed if "Completed by" has any value (Luis or Jon)
            const isCompleted = completedBy && completedBy.toString().trim() !== '';

            return (
              <div
                key={page.id}
                className={`group relative overflow-hidden rounded-lg border-4 p-5 shadow-lg transition-all hover:shadow-2xl hover:scale-[1.02] ${
                  isCompleted
                    ? 'border-green-600 bg-gradient-to-br from-green-50 to-emerald-50'
                    : 'border-gray-400 bg-white'
                }`}
              >
                {/* Completed badge stripe */}
                {isCompleted && (
                  <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-green-500 to-emerald-500 border-b-2 border-black"></div>
                )}
                
                {/* Incomplete indicator */}
                {!isCompleted && (
                  <div className="absolute top-2 right-2 w-3 h-3 rounded-full border-2 border-gray-400 bg-white"></div>
                )}
                
                <div className="flex items-start justify-between mb-3 mt-1">
                  <h3 className={`text-xl font-black uppercase tracking-tight flex-1 ${
                    isCompleted ? 'text-green-900' : 'text-gray-700'
                  }`} style={{
                    textShadow: isCompleted ? '1px 1px 0px rgba(0,0,0,0.1)' : 'none'
                  }}>
                    {taskName}
                  </h3>
                  {isCompleted && (
                    <span className="ml-2 rounded-full border-3 border-black bg-green-500 p-2.5 shadow-lg">
                      <span className="text-xl text-white font-black">✓</span>
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  <div className={`flex items-center justify-between border-t-2 pt-3 ${
                    isCompleted ? 'border-green-300' : 'border-gray-200'
                  }`}>
                    <span className={`text-sm font-bold uppercase tracking-wider ${
                      isCompleted ? 'text-green-700' : 'text-gray-600'
                    }`}>Points</span>
                    <span className={`rounded border-2 border-black px-4 py-1.5 text-sm font-black text-white shadow-md ${
                      isCompleted ? 'bg-green-600' : 'bg-red-600'
                    }`}>
                      {points} PTS
                    </span>
                  </div>

                  {completedBy && (
                    <div className="text-sm">
                      <span className="font-bold text-black uppercase tracking-wide">Completed by: </span>
                      <span className="text-black font-semibold">{completedBy}</span>
                    </div>
                  )}

                  {type && (
                    <div className="text-sm">
                      <span className="font-bold text-black uppercase tracking-wide">Type: </span>
                      <span className="text-black font-semibold">{type}</span>
                    </div>
                  )}

                  {description && (
                    <p className="mt-2 text-sm text-gray-700 font-medium line-clamp-3 border-t-2 border-gray-200 pt-3">
                      {description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Helper function to get property value
function getPropertyValue(properties: Record<string, any>, key: string): any {
  const property = properties[key];
  if (!property) return null;
  return formatNotionProperty(property);
}

function formatNotionProperty(property: any): any {
  if (!property || !property.type) return null;

  switch (property.type) {
    case 'title':
      return property.title?.[0]?.plain_text || 'Untitled';
    case 'rich_text':
      return property.rich_text?.[0]?.plain_text || '';
    case 'number':
      return property.number ?? null;
    case 'select':
      return property.select?.name || '';
    case 'status':
      return property.status?.name || '';
    case 'multi_select':
      return property.multi_select?.map((s: any) => s.name).join(', ') || '';
    case 'date':
      return property.date?.start ? new Date(property.date.start).toLocaleDateString() : '';
    case 'checkbox':
      return property.checkbox ? 'Yes' : 'No';
    case 'url':
      return property.url || '';
    case 'email':
      return property.email || '';
    case 'phone_number':
      return property.phone_number || '';
    case 'people':
      return property.people?.map((p: any) => p.name || p.id).join(', ') || '';
    default:
      return null;
  }
}

