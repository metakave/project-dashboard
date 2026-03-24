"use client";

import { useState, useTransition } from "react";
import { createPersonnel, updatePersonnel, deletePersonnel } from "@/actions/personnel";

export function PersonnelCard({ personnel }: { personnel: any }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (isEditing) {
    return (
      <form action={(formData) => {
        startTransition(() => {
          updatePersonnel(personnel.id, formData).then(() => setIsEditing(false));
        });
      }} className="group flex items-center justify-between p-5 bg-surface-container-lowest rounded-[0.75rem_0.75rem_0_0.75rem] shadow-sm border border-primary/20">
        <div className="flex items-center gap-5 w-full">
           <div className="flex-1 flex gap-2">
             <input name="name" defaultValue={personnel.name} className="flex-1 p-2 bg-surface-variant rounded border-none outline-none font-bold" required />
             <input name="role" defaultValue={personnel.role} className="flex-1 p-2 bg-surface-variant rounded border-none outline-none font-medium" required />
           </div>
           <div className="flex gap-2">
             <button type="submit" disabled={isPending} className="p-2 bg-primary text-white rounded-lg hover:scale-105 transition-transform"><span className="material-symbols-outlined text-sm">save</span></button>
             <button type="button" onClick={() => setIsEditing(false)} className="p-2 bg-surface-container-high rounded-lg text-slate-600 hover:text-error"><span className="material-symbols-outlined text-sm">close</span></button>
           </div>
        </div>
      </form>
    );
  }

  return (
    <div className="group flex items-center justify-between p-5 bg-surface-container-lowest rounded-[0.75rem_0.75rem_0_0.75rem] hover:bg-surface-container transition-all duration-300 shadow-sm opacity-100">
      <div className="flex items-center gap-5">
        <div className="relative">
          <div className="w-14 h-14 rounded-xl bg-slate-200 flex items-center justify-center text-slate-400">
            <span className="material-symbols-outlined text-3xl">person</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
        </div>
        <div>
          <h5 className="font-bold text-on-surface text-lg">{personnel.name}</h5>
          <p className="text-primary text-xs font-black uppercase tracking-widest">{personnel.role}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2 bg-surface-container-high px-3 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">{personnel.capacity}% Capacity</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setIsEditing(true)} className="p-2 text-slate-400 hover:text-primary transition-colors hover:bg-primary/10 rounded-lg"><span className="material-symbols-outlined text-lg">edit_note</span></button>
          <button 
            onClick={() => {
              if (window.confirm("Are you sure you want to remove this resource from the matrix?")) {
                startTransition(() => { deletePersonnel(personnel.id); });
              }
            }} 
            disabled={isPending} 
            className={`p-2 transition-all rounded-lg ${isPending ? "text-slate-200 animate-pulse" : "text-slate-400 hover:text-red-500 hover:bg-red-500/10"}`}
          >
            <span className="material-symbols-outlined text-lg">{isPending ? "sync" : "delete"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function AddPersonnelForm({ department, onClose }: { department: string, onClose: () => void }) {
  const [isPending, startTransition] = useTransition();

  const handleAction = (formData: FormData) => {
    startTransition(() => {
      createPersonnel(formData).then(() => onClose());
    });
  };

  return (
    <form action={handleAction} className="p-5 bg-surface-container-lowest shadow-sm mb-4 border-l-4 border-l-primary rounded-xl animate-in fade-in slide-in-from-top-4">
      <input type="hidden" name="department" value={department} />
      <div className="flex gap-4">
        <input name="name" placeholder="Full Name" className="flex-1 p-3 bg-surface-variant rounded-lg border-none outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" required />
        <input name="role" placeholder="Role (e.g. Senior Dev)" className="flex-1 p-3 bg-surface-variant rounded-lg border-none outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" required />
        <button type="submit" disabled={isPending} className="px-6 py-2 bg-primary text-white rounded-lg font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">Save</button>
        <button type="button" onClick={onClose} className="px-6 py-2 bg-surface-container-high text-on-surface rounded-lg font-bold hover:bg-surface-variant transition-colors">Cancel</button>
      </div>
    </form>
  );
}

export function DepartmentSection({ title, colorClass, data, defaultOpenAdd = false }: { title: string, colorClass: string, data: any[], defaultOpenAdd?: boolean }) {
  const [isAdding, setIsAdding] = useState(defaultOpenAdd);
  
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <div className={`w-1.5 h-6 ${colorClass} rounded-full`}></div>
          <h4 className="font-headline font-extrabold text-xl tracking-tight">{title}</h4>
          <span className="text-slate-400 text-sm font-medium ml-2">{data.length} Active</span>
        </div>
        <button onClick={() => setIsAdding(!isAdding)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-surface-container-low text-primary hover:bg-primary-container hover:text-white transition-colors">
          <span className="material-symbols-outlined text-sm">{isAdding ? 'close' : 'add'}</span>
        </button>
      </div>
      
      {isAdding && <AddPersonnelForm department={title} onClose={() => setIsAdding(false)} />}
      
      {data.length === 0 && !isAdding ? (
        <div className="p-8 text-center bg-surface-container-low/50 rounded-[0.75rem_0.75rem_0_0.75rem] border border-dashed border-outline-variant/30">
           <p className="text-slate-400 font-bold text-sm tracking-widest uppercase">No Personnel Assigned</p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.map(p => <PersonnelCard key={p.id} personnel={p} />)}
        </div>
      )}
    </section>
  );
}
