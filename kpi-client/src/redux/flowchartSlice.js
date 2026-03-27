import { createSlice } from "@reduxjs/toolkit";

const genId = () => "node_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
const connId = () => "conn_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);

const STORAGE_KEY = "kpi_flowchart_data";

// Load from localStorage on init
function loadFromStorage() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return null;
}

function saveToStorage(state) {
  if (typeof window === "undefined") return;
  try {
    const data = {
      plans: state.plans,
      activePlanId: state.activePlanId,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {}
}

// Auto-sync current nodes/connections back into the active plan
function syncActivePlan(state) {
  if (!state.activePlanId) return;
  const planIdx = state.plans.findIndex((p) => p.id === state.activePlanId);
  if (planIdx !== -1) {
    state.plans[planIdx].nodes = JSON.parse(JSON.stringify(state.nodes));
    state.plans[planIdx].connections = JSON.parse(JSON.stringify(state.connections));
    state.plans[planIdx].updatedAt = new Date().toISOString();
  }
  saveToStorage(state);
}

const saved = loadFromStorage();

const initialState = {
  plans: saved?.plans || [],
  activePlanId: saved?.activePlanId || null,
  nodes: [],
  connections: [],
  selectedNodeId: null,
  connectingFrom: null, // port-based connecting
};

// If we have a saved active plan, load its nodes
if (saved?.activePlanId && saved?.plans) {
  const plan = saved.plans.find((p) => p.id === saved.activePlanId);
  if (plan) {
    initialState.nodes = plan.nodes || [];
    initialState.connections = plan.connections || [];
  }
}

const flowchartSlice = createSlice({
  name: "flowchart",
  initialState,
  reducers: {
    // ===== PLAN MANAGEMENT =====
    createPlan(state, action) {
      // Save current plan first
      syncActivePlan(state);

      const plan = {
        id: "plan_" + Date.now(),
        title: action.payload.title || "নতুন প্ল্যান",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        nodes: action.payload.nodes || [],
        connections: action.payload.connections || [],
      };
      state.plans.push(plan);
      state.activePlanId = plan.id;
      state.nodes = JSON.parse(JSON.stringify(plan.nodes));
      state.connections = JSON.parse(JSON.stringify(plan.connections));
      state.selectedNodeId = null;
      state.connectingFrom = null;
      saveToStorage(state);
    },

    setActivePlan(state, action) {
      // Save current plan before switching
      syncActivePlan(state);

      const plan = state.plans.find((p) => p.id === action.payload);
      if (plan) {
        state.activePlanId = plan.id;
        state.nodes = JSON.parse(JSON.stringify(plan.nodes || []));
        state.connections = JSON.parse(JSON.stringify(plan.connections || []));
        state.selectedNodeId = null;
        state.connectingFrom = null;
        saveToStorage(state);
      }
    },

    deletePlan(state, action) {
      state.plans = state.plans.filter((p) => p.id !== action.payload);
      if (state.activePlanId === action.payload) {
        if (state.plans.length > 0) {
          const first = state.plans[0];
          state.activePlanId = first.id;
          state.nodes = JSON.parse(JSON.stringify(first.nodes || []));
          state.connections = JSON.parse(JSON.stringify(first.connections || []));
        } else {
          state.activePlanId = null;
          state.nodes = [];
          state.connections = [];
        }
        state.selectedNodeId = null;
      }
      saveToStorage(state);
    },

    renamePlan(state, action) {
      const plan = state.plans.find((p) => p.id === action.payload.id);
      if (plan) plan.title = action.payload.title;
      saveToStorage(state);
    },

    // ===== NODE MANAGEMENT =====
    addNode(state, action) {
      const node = {
        id: genId(),
        type: action.payload.type || "data",
        label: action.payload.label || "নতুন নোড",
        value: action.payload.value || "",
        unit: action.payload.unit || "৳",
        color: action.payload.color || "#41bfb8",
        icon: action.payload.icon || "",
        x: action.payload.x || 100,
        y: action.payload.y || 100,
        width: action.payload.width || 220,
        height: action.payload.height || 90,
        fields: action.payload.fields || [],
        locked: false,
      };
      state.nodes.push(node);
      state.selectedNodeId = node.id;
      syncActivePlan(state);
    },

    updateNode(state, action) {
      const idx = state.nodes.findIndex((n) => n.id === action.payload.id);
      if (idx !== -1) {
        // Allow only lock toggle on locked nodes
        if (state.nodes[idx].locked && !('locked' in action.payload)) return;
        state.nodes[idx] = { ...state.nodes[idx], ...action.payload };
        syncActivePlan(state);
      }
    },

    moveNode(state, action) {
      const node = state.nodes.find((n) => n.id === action.payload.id);
      if (node && !node.locked) {
        node.x = action.payload.x;
        node.y = action.payload.y;
      }
    },

    // Save after drag ends
    finishMoveNode(state) {
      syncActivePlan(state);
    },

    deleteNode(state, action) {
      const node = state.nodes.find((n) => n.id === action.payload);
      if (node?.locked) return; // can't delete locked node
      state.nodes = state.nodes.filter((n) => n.id !== action.payload);
      state.connections = state.connections.filter(
        (c) => c.from !== action.payload && c.to !== action.payload
      );
      if (state.selectedNodeId === action.payload) state.selectedNodeId = null;
      syncActivePlan(state);
    },

    toggleLockNode(state, action) {
      const node = state.nodes.find((n) => n.id === action.payload);
      if (node) {
        node.locked = !node.locked;
        syncActivePlan(state);
      }
    },

    selectNode(state, action) {
      state.selectedNodeId = action.payload;
    },

    deselectNode(state) {
      state.selectedNodeId = null;
      state.connectingFrom = null;
    },

    // ===== CONNECTION =====
    startConnecting(state, action) {
      state.connectingFrom = action.payload; // nodeId
    },

    cancelConnecting(state) {
      state.connectingFrom = null;
    },

    completeConnection(state, action) {
      const toId = action.payload;
      const fromId = state.connectingFrom;
      if (fromId && toId && fromId !== toId) {
        const exists = state.connections.some(
          (c) => c.from === fromId && c.to === toId
        );
        if (!exists) {
          state.connections.push({
            id: connId(),
            from: fromId,
            to: toId,
          });
          syncActivePlan(state);
        }
      }
      state.connectingFrom = null;
    },

    deleteConnection(state, action) {
      state.connections = state.connections.filter((c) => c.id !== action.payload);
      syncActivePlan(state);
    },

    // Manual save trigger
    savePlanManual(state) {
      syncActivePlan(state);
    },
  },
});

export const {
  createPlan,
  setActivePlan,
  deletePlan,
  renamePlan,
  addNode,
  updateNode,
  moveNode,
  finishMoveNode,
  deleteNode,
  toggleLockNode,
  selectNode,
  deselectNode,
  startConnecting,
  cancelConnecting,
  completeConnection,
  deleteConnection,
  savePlanManual,
} = flowchartSlice.actions;

export default flowchartSlice.reducer;
