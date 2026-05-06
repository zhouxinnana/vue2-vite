import {
  batchPhysicsInspectionPendingAcceptApi,
  batchPhysicsInspectionPendingReturnApi,
  getPhysicsInspectionPendingListApi,
  getPhysicsInspectionPendingProjectCountApi,
} from "./inspectionPending";

// Pending samples facade for the physics inspection page.
// The backend endpoints still use the inspectionPending naming.
const getPendingSamplesListApi = getPhysicsInspectionPendingListApi;
const getPendingSamplesProjectCountApi = getPhysicsInspectionPendingProjectCountApi;
const batchPendingSamplesAcceptApi = batchPhysicsInspectionPendingAcceptApi;
const batchPendingSamplesReturnApi = batchPhysicsInspectionPendingReturnApi;

export {
  getPendingSamplesListApi,
  getPendingSamplesProjectCountApi,
  batchPendingSamplesAcceptApi,
  batchPendingSamplesReturnApi,
  getPhysicsInspectionPendingListApi,
  getPhysicsInspectionPendingProjectCountApi,
  batchPhysicsInspectionPendingAcceptApi,
  batchPhysicsInspectionPendingReturnApi,
};

export default {
  getPendingSamplesListApi,
  getPendingSamplesProjectCountApi,
  batchPendingSamplesAcceptApi,
  batchPendingSamplesReturnApi,
};
