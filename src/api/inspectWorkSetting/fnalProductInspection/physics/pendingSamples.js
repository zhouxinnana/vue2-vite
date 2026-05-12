import {
  batchPhysicsInspectionPendingAcceptApi,
  batchPhysicsInspectionPendingReturnApi,
  getPhysicsInspectionPendingListApi,
  getPhysicsInspectionPendingProjectCountApi,
  scanPhysicsInspectionPendingAcceptApi,
} from "./inspectionPending";

// Pending samples facade for the physics inspection page.
// The backend endpoints still use the inspectionPending naming.
const getPendingSamplesListApi = getPhysicsInspectionPendingListApi;
const getPendingSamplesProjectCountApi = getPhysicsInspectionPendingProjectCountApi;
const batchPendingSamplesAcceptApi = batchPhysicsInspectionPendingAcceptApi;
const batchPendingSamplesReturnApi = batchPhysicsInspectionPendingReturnApi;
const scanPendingSamplesAcceptApi = scanPhysicsInspectionPendingAcceptApi;

export {
  getPendingSamplesListApi,
  getPendingSamplesProjectCountApi,
  batchPendingSamplesAcceptApi,
  batchPendingSamplesReturnApi,
  scanPendingSamplesAcceptApi,
  getPhysicsInspectionPendingListApi,
  getPhysicsInspectionPendingProjectCountApi,
  batchPhysicsInspectionPendingAcceptApi,
  batchPhysicsInspectionPendingReturnApi,
  scanPhysicsInspectionPendingAcceptApi,
};

export default {
  getPendingSamplesListApi,
  getPendingSamplesProjectCountApi,
  batchPendingSamplesAcceptApi,
  batchPendingSamplesReturnApi,
  scanPendingSamplesAcceptApi,
};
