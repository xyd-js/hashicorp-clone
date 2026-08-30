---
title: Manage 3rd-party secrets
description: Generate and revoke on-demand credentials for database systems and cloud providers, and control access to encryption keys and cloud credentials.
---

# Manage 3rd-party secrets

## Manage DB credentials

Use available database plugins to manage static and dynamic database credentials
with Vault.

Plugins for static credentials map internal Vault roles 1-to-1 to usernames in a
database. With static roles, Vault stores and automatically rotates passwords
for the associated database user based on a configurable period of time or
rotation schedule.

Plugins for dynamic database credentials generate database credentials on-demand
for clients based on pre-configured roles in Vault. Vault also uses leases to
automatically revoke and rotate credentials over time. Every client accesses the
database with unique credentials so tracing and auditing data access is easier.

#### Guides

- [Database secrets engine overview](/vault/docs/about-vault/how-vault-works)
- [PostgreSQL plugin overview](/vault/docs/about-vault/how-vault-works)
- [MySQL/MariaDB plugin overview](/vault/docs/about-vault/how-vault-works)
- [Use a custom database secret engine](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Database root credential rotation](/vault/api/libraries)
- [Dynamic secrets for database credential management](/vault/api/libraries)
- [Configure dedicated connections to external database accounts](/vault/api/libraries)

#### References

- [Database telemetry metric reference](/vault/docs/about-vault/how-vault-works)
- [Database plugin APIs](/vault/api/libraries)

## Manage cloud credentials

Third-party secret engines dynamically generate service principals with the
applicable role and group assignments mapped to internal Vault roles. Vault
then associates each service principle with a lease and automatically rotates
or revokes the service principal when the lease expires.

#### Guides

- [AWS secrets plugin overview](/vault/docs/about-vault/how-vault-works)
- [Azure secrets plugin overview](/vault/docs/about-vault/how-vault-works)
- [GCP secrets plugin overview](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Synchronize cloud native secrets](/vault/api/libraries)
- [Retrieve secrets for AWS applications with Vault Agent](/vault/api/libraries)
- [Retrieve secrets with Vault AWS Lambda extension](/vault/api/libraries)
- [Generate Azure cloud provider credentials with Vault](/vault/api/libraries)

#### References

- [AWS secrets plugin API](/vault/api/libraries)
- [Azure secrets plugin API](/vault/api/libraries)
- [GCP secrets plugin API](/vault/api/libraries)

## Manage encryption keys

To work with cloud providers, you often need to use encryption keys issued and
stored by the provider in their own key management system (KMS). You also need
to maintain root of trust both in and out of the cloud for the security
of your applications.

Vault provides centralized management for the distribution and lifecycle of
cloud provider keys while letting you leveraging the cryptographic capabilities
native to your KMS providers.

#### Guides

- [AWS plugin overview](/vault/docs/about-vault/how-vault-works)
- [Azure plugin overview](/vault/docs/about-vault/how-vault-works)
- [GCP plugin overview](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Key Management Secrets Engine with Azure Key Vault](/vault/api/libraries)
- [Key Management Secrets Engine with GCP Cloud KMS](/vault/api/libraries)

#### References

- [Verified external key partners](/vault/docs/partners/external-keys)
- [AWS KMS plugin API](/vault/api/libraries)
- [Azure KMS plugin API](/vault/api/libraries)
- [GCP KMS plugin API](/vault/api/libraries)
