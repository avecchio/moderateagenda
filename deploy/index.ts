import * as pulumi from "@pulumi/pulumi";
import {
  createGhStaticApp,
  createCustomDomain,
} from "@adversetechnology/hosting";

const config = new pulumi.Config();
//const projectId = config.require("projectId");
const domainName = "moderateagenda.net";
const { app, liveUrl, defaultIngress } = createGhStaticApp({
    name: "adverse-tech-website",
    region: "nyc",
    domains: [domainName, `www.${domainName}`],
    github: { repo: "avecchio/moderateagenda" },
    sourceDir: "web",
    buildCommand: "npm run build",
    outputDir: "dist",
});
export const ingress = defaultIngress;

const domain = createCustomDomain({
    resourceName: "modagenda",
    domainName: domainName,
    defaultIngress: defaultIngress,
});
/*
new digitalocean.ProjectResources("project-resources", {
    project: projectId,
    resources: [
        pulumi.interpolate`do:app/${app.id}`,
        pulumi.interpolate`do:domain:${domain.name}`,
    ],
});
*/
export const appUrl = liveUrl;
