
"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Block, BlockType, defaultBlocks } from "@/lib/types";
import { BlockRenderer } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { GripVertical, LayoutTemplate, Plus, Download, Trash2, Code } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";

// Draggable Sidebar Item
function DraggableSidebarItem({ type }: { type: BlockType }) {
  const { attributes, listeners, setNodeRef, transform } = useSortable({
    id: `sidebar-${type}`,
    data: { type, isSidebar: true }
  });

  const style = { transform: CSS.Translate.toString(transform) };

  const labels = {
    hero: "Hero Section",
    features: "Features Grid",
    pricing: "Pricing Table",
    cta: "Call to Action",
    footer: "Simple Footer"
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}
      className="p-4 border rounded-lg bg-white shadow-sm hover:border-indigo-500 cursor-grab active:cursor-grabbing mb-3 bg-slate-50">
      <div className="flex items-center gap-3">
        <LayoutTemplate className="w-5 h-5 text-slate-400" />
        <span className="font-medium text-sm">{labels[type]}</span>
      </div>
    </div>
  );
}

// Sortable Canvas Item
function SortableCanvasItem({ block, onDelete }: { block: Block, onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="group relative border-2 border-transparent hover:border-indigo-500 transition-colors">
      {/* Hover Controls */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 flex gap-2 z-10">
        <div {...listeners} {...attributes} className="p-2 bg-white rounded shadow cursor-grab hover:bg-slate-100">
          <GripVertical className="w-4 h-4 text-slate-600" />
        </div>
        <button onClick={() => onDelete(block.id)} className="p-2 bg-white rounded shadow hover:bg-red-50 text-red-500">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <BlockRenderer block={block} />
    </div>
  );
}

export default function BuilderPage() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [openCode, setOpenCode] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    // Dropping from Sidebar to Canvas
    if (active.data.current?.isSidebar) {
      const type = active.data.current.type as BlockType;
      const newBlock: Block = {
        id: `block-${Date.now()}`,
        type,
        content: defaultBlocks[type]
      };
      setBlocks((prev) => [...prev, newBlock]);
      return;
    }

    // Reordering specific logic would go here (omitted for brevity, just appending for now if dnd-kit logic is complex to setup in one file)
    // Implementing simple re-order:
    if (active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  // Very simple code exporter
  const generateCode = () => {
    return `
import React from 'react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      ${blocks.map(b => `{/* ${b.type} block */}`).join('\n      ')}
      {/* 
         Note: In a real app, this would output 
         the full JSX of the components above with 
         their props injected. 
      */}
    </div>
  );
}
`.trim();
  };

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r flex flex-col z-20 shadow-xl">
        <div className="p-4 border-b">
          <h1 className="font-bold text-xl flex items-center gap-2">
            <LayoutTemplate className="text-indigo-600" />
            Landify
          </h1>
        </div>
        <div className="flex-1 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase mb-4 tracking-wider">Components</p>
          <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd} sensors={sensors}>
            <div className="space-y-3">
              <DraggableSidebarItem type="hero" />
              <DraggableSidebarItem type="features" />
              <DraggableSidebarItem type="pricing" />
              <DraggableSidebarItem type="cta" />
              <DraggableSidebarItem type="footer" />
            </div>
            <DragOverlay>
              {activeId ? (
                <div className="p-4 border border-indigo-500 bg-indigo-50 rounded shadow-lg opacity-80">
                  Dragging Component...
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        </div>
        <div className="p-4 border-t bg-slate-50">
          <Dialog open={openCode} onOpenChange={setOpenCode}>
            <DialogTrigger asChild>
              <Button className="w-full gap-2">
                <Code className="w-4 h-4" /> Export Code
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-slate-900 border-slate-800 text-white">
              <DialogHeader>
                <DialogTitle>Exported Code</DialogTitle>
              </DialogHeader>
              <div className="bg-slate-950 p-4 rounded-md font-mono text-sm overflow-auto max-h-[400px]">
                <pre>{generateCode()}</pre>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-auto bg-slate-100 p-8 flex justify-center">
        <div className="w-full max-w-5xl bg-white min-h-[800px] shadow-2xl rounded-sm border border-slate-200">
          {blocks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 min-h-[400px] border-2 border-dashed border-slate-200 m-8 rounded-lg">
              <Plus className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-lg font-medium">Drag components here to start building</p>
            </div>
          ) : (
            <DndContext onDragEnd={handleDragEnd} sensors={sensors}>
              <SortableContext items={blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
                {blocks.map(block => (
                  <SortableCanvasItem
                    key={block.id}
                    block={block}
                    onDelete={(id) => setBlocks(prev => prev.filter(b => b.id !== id))}
                  />
                ))}
              </SortableContext>
            </DndContext>
          )}
        </div>
      </div>
    </div>
  );
}
