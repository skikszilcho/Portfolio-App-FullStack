const { Axiom } = require('@axiomhq/js');
const { AXIOM_API_KEY, AXIOM_DATASET, AXIOM_EDGE } = require('./env');

// Returns an Axiom client if configured, null otherwise.
// Callers must handle null (fall back to console.log).
let axiomClient = null;

if (AXIOM_API_KEY) {
  // AXIOM_EDGE is required when the dataset lives in a regional deployment,
  // e.g. "eu-central-1.aws.edge.axiom.co". Omit it to use the default endpoint.
  axiomClient = new Axiom({ token: AXIOM_API_KEY, ...(AXIOM_EDGE && { edge: AXIOM_EDGE }) });
}

module.exports = { axiomClient, AXIOM_DATASET };