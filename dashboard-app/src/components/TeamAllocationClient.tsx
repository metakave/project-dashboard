"use client";

import { useState } from "react";

type TeamMember = {
  id: string;
  name: string;
  role: string;
};

export function TeamAllocation() {
  const [members, setMembers] = useState<TeamMember[]>([
    { id: "1", name: "Marcus Vane", role: "Lead Developer" }
  ]);
  const [isAdding, setIsAdding] = useState(false);

  const handleDelete = (id: string) => {
    setMembers(members.filter(m => m.id !== id));
  };

  const handleUpdate = (id: string, field: keyof TeamMember, value: string) => {
    setMembers(members.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const role = formData.get("role") as string;
    if (name && role) {
      setMembers([...members, { id: Date.now().toString(), name, role }]);
      setIsAdding(false);
    }
  };

  return (
    <div className="col-span-12 md:col-span-8 bg-white p-8 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-tertiary">Team Allocation</label>
        <button onClick={() => setIsAdding(!isAdding)} className="w-8 h-8 rounded-full kinetic-gradient flex items-center justify-center hover:scale-110 transition-transform text-white" type="button">
          <span className="material-symbols-outlined text-sm">{isAdding ? "close" : "add"}</span>
        </button>
      </div>
      
      <div className="space-y-4">
        {members.map(member => (
          <div key={member.id} className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl group transition-all hover:shadow-md border border-transparent focus-within:border-primary/30">
            <div className="flex-1">
              <input 
                value={member.name}
                onChange={(e) => handleUpdate(member.id, "name", e.target.value)}
                className="bg-transparent border-none p-0 font-bold text-on-surface focus:ring-0 w-full outline-none" 
                type="text" 
                placeholder="Name"
              />
            </div>
            <div className="w-40 hidden sm:block">
              <select 
                value={member.role}
                onChange={(e) => handleUpdate(member.id, "role", e.target.value)}
                className="bg-transparent border-none p-0 text-xs font-bold text-tertiary uppercase tracking-widest focus:ring-0 w-full cursor-pointer outline-none"
              >
                <option value="Lead Developer">Lead Developer</option>
                <option value="Supporting Dev">Supporting Dev</option>
                <option value="Junior Dev">Junior Dev</option>
                <option value="Lead Architect">Lead Architect</option>
                <option value="Lead Analyst">Lead Analyst</option>
                <option value="Senior PM">Senior PM</option>
              </select>
            </div>
            <button onClick={() => handleDelete(member.id)} className="text-error/40 hover:text-error transition-colors" type="button">
              <span className="material-symbols-outlined text-lg">delete</span>
            </button>
          </div>
        ))}

        {isAdding && (
          <form onSubmit={handleAdd} className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl border border-primary/40 shadow-inner animate-in fade-in">
            <div className="flex-1">
              <input name="name" autoFocus className="bg-transparent border-none p-0 font-bold text-primary focus:ring-0 w-full outline-none placeholder-primary/50" placeholder="New member name..." type="text" required />
            </div>
            <div className="w-40 hidden sm:block">
              <select name="role" className="bg-transparent border-none p-0 text-xs font-bold text-primary uppercase tracking-widest focus:ring-0 w-full cursor-pointer outline-none">
                <option value="Lead Developer">Lead Developer</option>
                <option value="Supporting Dev">Supporting Dev</option>
                <option value="Junior Dev">Junior Dev</option>
              </select>
            </div>
            <button type="submit" className="text-primary hover:text-primary-container transition-colors">
              <span className="material-symbols-outlined text-lg">check_circle</span>
            </button>
          </form>
        )}

        {members.length === 0 && !isAdding && (
          <div className="p-6 text-center border-2 border-dashed border-outline-variant/30 rounded-xl">
            <p className="text-tertiary text-xs font-bold uppercase tracking-widest mb-2">No team members allocated</p>
            <button type="button" onClick={() => setIsAdding(true)} className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline">Assign First Member</button>
          </div>
        )}
      </div>
    </div>
  );
}
