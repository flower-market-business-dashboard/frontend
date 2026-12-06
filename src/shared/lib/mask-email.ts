/** forexample@gmail.com -> f*********@g****.com */
export const maskEmail = (email: string) => {
  const [local = "", domain = ""] = email.trim().split("@");
  const dot = domain.lastIndexOf(".");
  const host = dot > 0 ? domain.slice(0, dot) : domain;
  const tld = dot > 0 ? domain.slice(dot) : "";
  const mask = (part: string) => (part ? part[0] + "*".repeat(Math.max(part.length - 1, 1)) : "");
  return `${mask(local)}@${mask(host)}${tld}`;
};
