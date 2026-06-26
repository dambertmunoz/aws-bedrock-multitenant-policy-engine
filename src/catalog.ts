import type { Control } from './types.js';

export const PROJECT_NAME = 'aws-bedrock-multitenant-policy-engine';
export const AWS_SERVICE_FOCUS = 'Amazon Bedrock';
export const DOMAIN = 'multi-tenant-ai';

export const DEFAULT_CONTROLS: Control[] = [
  { name: 'tenant-isolation', weight: 40, requiredTags: ["tenant","isolation"] },
  { name: 'quota-enforcement', weight: 25, requiredTags: ["quota","budget"] },
  { name: 'data-boundary', weight: 25, requiredTags: ["data","boundary"] },
  { name: 'auditability', weight: 10, requiredTags: ["audit"] }
];

export const RECOMMENDATIONS = [
  'Make the deterministic gate run in CI before deployment.',
  'Keep AWS and Bedrock calls behind adapters so tests remain fast and credential-free.',
  'Emit structured audit events for every blocked or manually reviewed workload.',
  'Review control weights during architecture reviews instead of burying them in prompts.'
];
