---
title: Secure sensitive data
description: Encrypt or tokenize sensitive data in transit and at rest without storing the data in Vault.
---

# Secure sensitive data

## Encrypt data

Use Vault to deploy **encryption as a service** and move the burden of data
encryption/decryption from your applications to Vault.

With the transit plugin, Vault can encrypt and decrypt external data,
essentially allowing applications to encrypt their data while storing it in the
primary data store, which simplifies encrypting data in transit and at rest
across clouds and datacenters.

#### Key concepts + Overviews

- [Well architected framework: Best practices to protect sensitive data](/well-architected-framework/security/security-sensitive-data)

#### Guides

- [Wrap seals with encryption](/vault/docs/about-vault/how-vault-works)
- [Transit plugin overview](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Encrypt data in transit with Vault](/vault/api/libraries)
- [Re-wrapping data after encryption key rotatio](/vault/api/libraries)
- [Key wrapping for transit key import](/vault/docs/about-vault/how-vault-works)

#### References

- [Transit plugin API](/vault/api/libraries)
- [`vault transit` CLI commands](/vault/docs/about-vault/how-vault-works)

## Tokenize data

Use Vault to securely transform and tokenize input data with NIST vetted
cryptographic standards such as format-preserving encryption (FPE) via FF3-1 and
pseudonymous transformations like data masking.

With the transform plugin, Vault can perform one-way transformations that
exchange sensitive values for unrelated, stateful tokenized values. Tokenization
makes the original value unrecoverable from the token alone. Authorized clients
must submit the token to Vault to retrieve the original value from a
cryptographic mapping in storage.

#### Key concepts + Overviews

- [Tokenization transform overview](/vault/docs/about-vault/how-vault-works)
- [Well architected framework: Best practices to protect sensitive data](/well-architected-framework/security/security-sensitive-data)

#### Guides

- [Transform plugin overview](/vault/docs/about-vault/how-vault-works)
- [Tokenization transform](/vault/docs/about-vault/how-vault-works)

#### Tutorials

- [Transform sensitive data with Vault](/vault/api/libraries)
- [Data tokenization with transform secrets engine](/vault/api/libraries)

#### References

- [Transform plugin API](/vault/api/libraries)
- [`vault transform` CLI command](/vault/docs/about-vault/how-vault-works)
