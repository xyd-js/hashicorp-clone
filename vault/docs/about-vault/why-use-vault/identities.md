---
title: Manage identities and authentication
description: Control client access to sensitive information with managed entities, identity tokens, OIDC workflows, and WIF
---

# Manage identities and authentication

## Manage identities and entities

Vault provides centralized identity management through the identity plugin so
clients can use accounts with different identity providers to authenticate to
Vault. The identity plugin ties authentication instances to a single,
consolidated representation called an **entity**. Entities map to aliases for
corresponding accounts with authentication providers and policies that authorize
those entities to take action within Vault.

#### Key concepts + Overviews

- [Identities overview](/vault/docs/concepts/identity)
- [Policies overview](/vault/docs/concepts)
- [Authentication overview](/vault/docs/concepts/auth)
- [Clients and entities overview](/vault/docs/concepts)

#### Guides

- [Find and resolve duplicate Vault identities](/vault/docs/about-vault/how-vault-works)
- [Use identity tokens](/vault/docs/about-vault/how-vault-works)
- [Identity plugin overview](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Introduction to tokens](/vault/api/libraries)
- [Introduction to roles](/vault/api/libraries)
- [Introduction to policies](/vault/api/libraries)
- [Implement identity entities and groups](/vault/api/libraries)
- [Generate tokens for machine authentication with AppRole](/vault/api/libraries)

#### References

- [Identity tokens API](/vault/api/libraries)
- [`vault policy` CLI commands](/vault/docs/about-vault/how-vault-works)
- [`vault token` CLI commands](/vault/docs/about-vault/how-vault-works)
- [Authentication telemetry metrics](/vault/docs/about-vault/how-vault-works)

## Use OIDC

Use Vault as an OpenID Connect (OIDC) identity provider to let client
applications that speak the OIDC protocol to leverage Vault as a source of
identity.

Vault generates OIDC-compliant ID tokens against internal roles that can
configure authentication token claims with a templating system, token TTLs, and
explicit mapping to specify signing keys.

#### Key concepts + Overviews

- [Using Vault as an OIDC provider](/vault/docs/concepts/oidc-provider)

#### Guides

- [Setup an OIDC identity provider](/vault/docs/about-vault/how-vault-works)
- [Use JWT/OIDC authentication](/vault/docs/about-vault/how-vault-works)
- [Supported OIDC providers](/vault/docs/about-vault/how-vault-works)
- [Use Kubernetes for OIDC authentication](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Confirm client identity with an OIDC identity provider](/vault/api/libraries)
- [OIDC authentication with Okta](/vault/api/libraries)
- [Secure workflows with OIDC authentication](/vault/api/libraries)
- [Use Vault as an OIDC provider for single sign-on](/nomad/api/acl)

#### References

- [JWT/OIDC authentication API](/vault/api/libraries)
- [OIDC provider API](/vault/api/libraries)

## Use WIF

Use Vault with workload identity federation (WIF) to let your applications
authenticate to cloud services securely with short-lived tokens obtained from a
trusted identity provider (IdP).

When you configure a WIF-enabled plugin and establish a trusted relationship
between Vault and the associated  provider like AWS, Azure, and Google Cloud
Platform, Vault can exchange internal identity tokens for short-lived STS
credentials so the associated plugin can operate without configuring explicit
access to sensitive IAM security credentials.

#### Guides

- [Workload Identity Federation with AWS](/vault/docs/about-vault/how-vault-works)
- [Workload Identity Federation with Azure](/vault/docs/about-vault/how-vault-works)
- [Workload Identity Federation with GCP](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Manage federated workload identities with AWS IAM and Vault Enterprise](/vault/api/libraries)
