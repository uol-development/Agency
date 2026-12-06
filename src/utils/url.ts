/** Prefix a public path with the configured `base`, e.g. url('/images/x.png') → '/Agency/images/x.png' when base is '/Agency/'. */
export const url = (path = '/') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
