/** Pass-through Worker so preview builds are not assets-only. */
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
