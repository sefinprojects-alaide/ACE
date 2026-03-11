import { create } from 'zustand';

const todayISO = new Date().toISOString().split('T')[0];

const initialState = {
  sessionId: null,
  currentStep: 0,
  status: 'draft',
  savedAt: null,
  client: {
    name: '',
    industry: '',
    size: '',
    contactName: '',
    contactEmail: '',
    sessionDate: todayISO,
  },
  departments: [],
  techStack: [],
  globalPainPoints: [],
};

const useDiscoveryStore = create((set, get) => ({
  ...initialState,

  setClient: (fields) =>
    set((state) => ({ client: { ...state.client, ...fields } })),

  addDepartment: () =>
    set((state) => ({
      departments: [
        ...state.departments,
        {
          id: crypto.randomUUID(),
          name: '',
          description: '',
          headCount: '',
          processes: [],
        },
      ],
    })),

  updateDepartment: (id, fields) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === id ? { ...d, ...fields } : d
      ),
    })),

  removeDepartment: (id) =>
    set((state) => ({
      departments: state.departments.filter((d) => d.id !== id),
    })),

  addProcess: (departmentId) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: [
                ...d.processes,
                {
                  id: crypto.randomUUID(),
                  name: '',
                  description: '',
                  owner: '',
                  frequency: '',
                  volumePerMonth: '',
                  systems: [],
                  steps: [],
                  painPoints: [],
                  automationScore: 0,
                },
              ],
            }
          : d
      ),
    })),

  updateProcess: (departmentId, processId, fields) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: d.processes.map((p) =>
                p.id === processId ? { ...p, ...fields } : p
              ),
            }
          : d
      ),
    })),

  removeProcess: (departmentId, processId) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: d.processes.filter((p) => p.id !== processId),
            }
          : d
      ),
    })),

  addStep: (departmentId, processId) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: d.processes.map((p) =>
                p.id === processId
                  ? {
                      ...p,
                      steps: [
                        ...p.steps,
                        {
                          id: crypto.randomUUID(),
                          label: '',
                          description: '',
                          systemUsed: '',
                          isManual: true,
                        },
                      ],
                    }
                  : p
              ),
            }
          : d
      ),
    })),

  updateStep: (departmentId, processId, stepId, fields) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: d.processes.map((p) =>
                p.id === processId
                  ? {
                      ...p,
                      steps: p.steps.map((s) =>
                        s.id === stepId ? { ...s, ...fields } : s
                      ),
                    }
                  : p
              ),
            }
          : d
      ),
    })),

  removeStep: (departmentId, processId, stepId) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: d.processes.map((p) =>
                p.id === processId
                  ? {
                      ...p,
                      steps: p.steps.filter((s) => s.id !== stepId),
                    }
                  : p
              ),
            }
          : d
      ),
    })),

  reorderSteps: (departmentId, processId, newStepsArray) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: d.processes.map((p) =>
                p.id === processId ? { ...p, steps: newStepsArray } : p
              ),
            }
          : d
      ),
    })),

  addProcessPainPoint: (departmentId, processId) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: d.processes.map((p) =>
                p.id === processId
                  ? {
                      ...p,
                      painPoints: [
                        ...p.painPoints,
                        { id: crypto.randomUUID(), description: '' },
                      ],
                    }
                  : p
              ),
            }
          : d
      ),
    })),

  removeProcessPainPoint: (departmentId, processId, painPointId) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: d.processes.map((p) =>
                p.id === processId
                  ? {
                      ...p,
                      painPoints: p.painPoints.filter(
                        (pp) => pp.id !== painPointId
                      ),
                    }
                  : p
              ),
            }
          : d
      ),
    })),

  updateProcessPainPoint: (departmentId, processId, painPointId, description) =>
    set((state) => ({
      departments: state.departments.map((d) =>
        d.id === departmentId
          ? {
              ...d,
              processes: d.processes.map((p) =>
                p.id === processId
                  ? {
                      ...p,
                      painPoints: p.painPoints.map((pp) =>
                        pp.id === painPointId
                          ? { ...pp, description }
                          : pp
                      ),
                    }
                  : p
              ),
            }
          : d
      ),
    })),

  addGlobalPainPoint: () =>
    set((state) => ({
      globalPainPoints: [
        ...state.globalPainPoints,
        { id: crypto.randomUUID(), description: '', severity: 3 },
      ],
    })),

  updateGlobalPainPoint: (id, fields) =>
    set((state) => ({
      globalPainPoints: state.globalPainPoints.map((pp) =>
        pp.id === id ? { ...pp, ...fields } : pp
      ),
    })),

  removeGlobalPainPoint: (id) =>
    set((state) => ({
      globalPainPoints: state.globalPainPoints.filter((pp) => pp.id !== id),
    })),

  addTechStack: () =>
    set((state) => ({
      techStack: [
        ...state.techStack,
        { id: crypto.randomUUID(), name: '', category: '', notes: '' },
      ],
    })),

  updateTechStack: (id, fields) =>
    set((state) => ({
      techStack: state.techStack.map((t) =>
        t.id === id ? { ...t, ...fields } : t
      ),
    })),

  removeTechStack: (id) =>
    set((state) => ({
      techStack: state.techStack.filter((t) => t.id !== id),
    })),

  setStep: (stepIndex) => set({ currentStep: stepIndex }),
  setSessionId: (id) => set({ sessionId: id }),
  setStatus: (status) => set({ status }),
  setSavedAt: (datetime) => set({ savedAt: datetime }),

  resetStore: () => set({ ...initialState, client: { ...initialState.client, sessionDate: new Date().toISOString().split('T')[0] } }),

  getFullState: () => {
    const state = get();
    return {
      sessionId: state.sessionId,
      currentStep: state.currentStep,
      status: state.status,
      savedAt: state.savedAt,
      client: state.client,
      departments: state.departments,
      techStack: state.techStack,
      globalPainPoints: state.globalPainPoints,
    };
  },
}));

export default useDiscoveryStore;
