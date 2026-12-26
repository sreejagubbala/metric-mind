// Serves the static MetricMind demo through the Freebuff Sites assets binding.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
